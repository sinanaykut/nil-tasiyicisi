const assert=require('node:assert/strict');
const {gait,stride,limb,hipHeight,ankleHeight}=require('./gait.js');
for(const side of [-1,1]){
  let previous;
  for(let n=0;n<=1000;n++){
    const cycle=n/1000;
    const {hip,knee,ankle,bob}=gait(cycle,side);
    const pitch=hip+knee+ankle;
    const height=hipHeight+bob-limb*(Math.cos(hip)+Math.cos(hip+knee));
    const z=-limb*(Math.sin(hip)+Math.sin(hip+knee));
    const phase=(cycle+(side===1?.5:0))%1;
    const contact=phase<=.58;
    const bottom=height+(.032-ankleHeight)*Math.cos(pitch)-.045*Math.sin(pitch)
      -Math.hypot(.032*Math.cos(pitch),.13*Math.sin(pitch));
    assert.ok(bottom>=-1e-8,'Sandalet zemini geçti');
    if(contact){
      assert.ok(Math.abs(bottom)<1e-8,'Taban yere basmıyor');
      if(previous?.contact)assert.ok(Math.abs(z-previous.z+stride/1000)<1e-8,'Ayak kaydı');
    }else assert.ok(bottom>0,'Adımda ayak kalkmadı');
    previous={z,contact};
  }
}
console.log('İki ayağın 2.002 örneğinde zemin teması ve kayma kontrolü geçti.');
