// One cycle spans two steps. Distances use the same units as the studio floor.
const stride=.64, limb=.4, hipHeight=.85, ankleHeight=.08;
function gait(cycle,side){
 const phase=(cycle+(side===1?.5:0))%1;
 const support=.58, swing=Math.max(0,(phase-support)/(1-support));
 // Smoothstep cancels the floor velocity only during the swing.
 const z=stride*(support/2-phase+swing*swing*(3-2*swing));
 const lift=.094*Math.sin(Math.PI*swing)**2;
 const bob=-.017*Math.cos(4*Math.PI*cycle);
 const drop=hipHeight+bob-ankleHeight-lift;
 const bend=Math.acos(Math.min(1,Math.hypot(drop,z)/(2*limb)));
 const hip=-Math.atan2(z,drop)-bend;
 return {hip,knee:2*bend,ankle:-hip-2*bend+lift*2,bob};
}
if(typeof module!=='undefined')module.exports={gait,stride,limb,hipHeight,ankleHeight};
