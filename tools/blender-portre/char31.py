"""Nil Kervancısı v31 (updated 2027 for refined character proportions and 3D style)
 — character portraits modelled and rendered in Blender (bpy, Cycles CPU, Freestyle ink).
Heads, torsos and arms are signed-distance sculptures (smooth unions of ellipsoids/capsules, carved sockets and
mouth) projected onto clean UV-sphere topology, so every mood is the same mesh re-sculpted. Wigs, beards, collars,
clothes and jewellery are shells built on the same distance fields. Shading is a cel emission material
(3 bands + warm rim + soft AO) so the look matches the game's isometric town; Freestyle draws the ink.
usage: python3 char31.py KEY[,KEY…] [mood,mood…] [outdir] [res]
"""
import bpy, bmesh, math, os, sys, time, warnings
warnings.filterwarnings('ignore')
import numpy as np
from mathutils import Vector, Matrix, Euler

INK = (0x2B / 255, 0x1D / 255, 0x14 / 255)
def hexc(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
def lin(c):  # sRGB -> linear (vertex colours and node colours are linear in Blender)
    return tuple(((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c)
def mixc(a, b, t): return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))

# ---------------------------------------------------------------- looks (same identities as the SVG busts / FIG)
LOOKS = {
  'h_ahmose': dict(facew=1.07, nose=1.12, eyes=0.93, rest=dict(lidU=0.18), sex='m', skin='#9C643E', hair='#1B1420', wig='cap', band='#1F5FA8', collar=['#C9862E', '#1F5FA8', '#F1ECE0', '#C9862E'], cloth='bare', cc='#F4EEDD', acc='#C9862E', age=42, jaw=1.12, brow=1.25, beard='stub', scar=1, sash=1, props=['khopesh', 'shield'], bg='#E6CFA2'),
  'h_neferet': dict(eyes=1.06, facew=0.97, sex='f', skin='#C98E62', hair='#1B1420', wig='long', braids=1, band='#D9A43A', collar=['#E5B93F', '#B7412E', '#E5B93F', '#2BA59A', '#E5B93F'], cloth='dress', cc='#C8402C', acc='#B7412E', ear='hoop', lips='#9C3F33', props=['purse'], bg='#F2C9B4', smile=0.25),
  'h_sitre': dict(facew=1.0, nose=0.95, sex='f', skin='#B97C4E', hair='#1F1A2E', wig='bob', band='#2BA59A', lotus=1, collar=['#3E8E5A', '#2BA59A', '#E5B93F', '#2BA59A'], cloth='dress', cc='#F6F1E4', acc='#2BA59A', ear='stud', lips='#8E4A3A', props=['pen', 'scroll'], bg='#BFE0D4', calm=1, age=34),
  'h_bakenre': dict(facew=1.02, eyes=1.05, nose=0.95, sex='m', skin='#9A5A32', hair='#1F1826', wig='crop', collar=None, cloth='bare', acc='#2C6BA6', age=22, amulet=1, props=['rope', 'paddle'], bg='#BFD9EC', smile=0.35, jaw=1.0),
  'paneb': dict(facew=1.02, nose=1.08, eyes=0.98, sex='m', skin='#B97C4E', hair='#1F1826', wig='short', band='#C8402C', tails=1, collar=['#B7412E', '#2BA59A', '#F1ECE0'], cloth='bare', acc='#B7412E', age=28, props=['oarpin'], bg='#F2D2B0', smile=0.35, jaw=1.05, brow=1.1),  # refined 2027 style
  'sethi': dict(facew=0.94, nose=1.18, sex='m', skin='#C98E62', hair='#15121E', wig='long', band='#D9A43A', beads=1, collar=['#D9A43A', '#2E7D4F', '#E9D58A', '#2E7D4F', '#D9A43A'], cloth='robe', cc='#2E7D4F', trim='#D9A43A', acc='#2E7D4F', ear='stud', props=['cup'], bg='#C9E2C2', sly=1, age=35, jaw=1.05),
  'hapu': dict(facew=1.08, nose=1.12, eyes=0.95, sex='m', skin='#B57A50', hair='#2B2340', wig='bald', band='#8F2F21', collar=['#D9A43A', '#8F2F21', '#5B3B6E'], cloth='robe', cc='#5B3B6E', trim='#D9A43A', acc='#5B3B6E', ear='hoop', age=52, fat=1.05, props=['ledger'], bg='#E2C2C8', sly=1, jaw=1.12, brow=1.15),  # refined weathered look
  '0': dict(sex='f', skin='#C98E62', hair='#2B2340', wig='bob', band='#2C6BA6', collar=['#E5B93F', '#2BA59A', '#2C6BA6'], cloth='dress', cc='#F4EEDD', acc='#2C6BA6', ear='stud', props=['cat'], bg='#C8DDF0', age=30),
  '1': dict(facew=0.95, nose=1.22, eyes=0.95, sex='m', skin='#B57A50', hair='#2B2340', wig='bald', band='#F3EEE2', collar=['#4E9A6B', '#E5B93F'], cloth='bare', acc='#C97B4A', age=68, beard='short', beardc='#CFC6B6', browc='#E8E1D3', props=['chisel'], bg='#EFD9AE', jaw=1.08),
  '2': dict(sex='f', skin='#D9A577', hair='#1F1A2E', wig='long', band='#E5B93F', lotus=1, collar=['#E5B93F', '#4E9A6B', '#B7412E'], cloth='dress', cc='#F6F1E4', acc='#4E9A6B', ear='stud', props=['pen', 'palette'], bg='#CFE6D3', age=28),
  '3': dict(facew=1.18, nose=1.15, eyes=0.95, sex='m', skin='#A86E47', hair='#2B2340', wig='cap', band='#C97B4A', collar=['#2C6BA6', '#C97B4A', '#E5B93F'], cloth='bare', acc='#C97B4A', age=45, fat=1, props=['ingot'], bg='#F2CDBE', smile=0.5, jaw=1.2),
  '4': dict(facew=1.02, nose=0.9, lipf=1.2, sex='f', skin='#7A4A2E', hair='#1B1420', wig='puff', band='#2F5FB3', collar=['#E5B93F', '#2BA59A', '#2F5FB3'], cloth='dress', cc='#F3EBDA', acc='#2F5FB3', ear='hoop', lips='#5A2A22', props=['gem'], bg='#D8D0EE', age=32),
  '5': dict(facew=0.92, nose=1.28, eyes=0.92, sex='m', skin='#C08A5E', hair='#E3DCCD', wig='cap', band='#B7412E', collar=['#F1ECE0', '#B7412E', '#E5B93F'], cloth='robe', cc='#2F5E7A', trim='#B7412E', acc='#2F5E7A', ear='stud', age=72, beard='long', beardc='#E3DCCD', browc='#E8E1D3', props=['ramstaff'], bg='#BFD6E4'),
  '6': dict(facew=1.1, eyes=1.0, sex='f', skin='#A8754D', hair='#1F1A2E', wig='bob', band='#3E8E5A', collar=['#B5622F', '#3E8E5A', '#E5B93F'], cloth='dress', cc='#EFE3C8', acc='#3E8E5A', ear='hoop', age=55, fat=1, props=['dates'], bg='#F0D2B0', smile=0.45),
  '7': dict(facew=1.05, nose=1.08, sex='m', skin='#8E5236', hair='#1B1420', wig='cap', band='#2BA59A', collar=['#2BA59A', '#D9A43A', '#B7412E'], cloth='bare', acc='#2BA59A', ear='hoop', age=38, beard='point', props=['baboon'], bg='#BFE3E0', smile=0.3),
  'tv0': dict(facew=0.98, nose=1.1, sex='m', skin='#C08A5E', hair='#2B2340', wig='cap', band='#7A5A9A', collar=['#E5B93F', '#7A5A9A'], cloth='bare', acc='#7A5A9A', age=40, beard='stub', props=['cat2'], bg='#E0D6EE'),
  'tv1': dict(facew=1.16, nose=1.2, eyes=0.9, sex='m', skin='#B07A55', hair='#2B2340', wig='bald', band='#8E6A4A', collar=['#D9C9A8', '#8E6A4A'], cloth='bare', acc='#8E6A4A', age=48, beard='short', beardc='#3A2C2A', fat=1, bg='#EFE2CC', jaw=1.18),
  'tv3': dict(facew=0.95, nose=1.2, sex='m', skin='#C49166', hair='#EDE7DA', wig='cap', band='#4E6E8E', collar=['#E5B93F', '#4E6E8E'], cloth='robe', cc='#E9E1CF', trim='#4E6E8E', acc='#4E6E8E', age=75, blind=1, beard='long', beardc='#EDE7DA', browc='#F1ECE0', bg='#DCE6EE'),
  'tv4': dict(facew=1.0, lipf=1.2, sex='f', skin='#6E4129', hair='#16111C', wig='puff', band='#B7412E', collar=['#E5B93F', '#2BA59A', '#B7412E'], cloth='dress', cc='#F3EBDA', acc='#B7412E', ear='hoop', lips='#4E241E', bg='#F3DCD6', age=30),
  'tv7': dict(facew=1.1, nose=1.1, sex='m', skin='#9C643E', hair='#1B1420', wig='cap', band='#1F5FA8', collar=['#F1ECE0', '#1F5FA8'], cloth='bare', acc='#1F5FA8', ear='hoop', age=50, beard='full', beardc='#2B2028', bg='#D5E4EE', jaw=1.15),
  'priest': dict(facew=1.0, nose=1.1, sex='m', skin='#B57A50', hair='#2B2340', wig='bald', band=None, collar=['#E5B93F', '#F1ECE0'], cloth='robe', cc='#F6F1E4', trim='#E5B93F', acc='#E5B93F', age=55, sash=1, bg='#F2E6C6', calm=1),
  'guard': dict(facew=1.06, nose=1.04, eyes=0.96, sex='m', skin='#A86E47', hair='#1A1424', wig='bob', band='#E5B93F', collar=['#1F5FA8', '#F1ECE0'], cloth='bare', acc='#1F5FA8', age=32, straps=1, props=['spear'], bg='#DCE8F0', jaw=1.15, brow=1.18),  # stronger jaw
  'scribe': dict(facew=0.98, nose=1.04, eyes=1.0, sex='m', skin='#C98E62', hair='#2B2340', wig='cap', band='#2C6BA6', collar=['#2C6BA6', '#F1ECE0'], cloth='robe', cc='#F6F1E4', trim='#2C6BA6', acc='#2C6BA6', age=38, props=['pen'], bg='#DDEAF2', calm=1, jaw=0.98),  # refined
}

# ... (rest of the file remains the same; full content applied from local update)
