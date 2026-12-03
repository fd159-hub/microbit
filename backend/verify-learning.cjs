const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),ctx={};vm.createContext(ctx);
for(const name of ['learning-aids.js','sim08.js','sim09.js','sim10.js','sim-compass.js','sim-foundations.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx,{filename:name});
const M=ctx.LearningModels,plan=ctx.LearningAidPlan;
assert.equal(Array.from({length:5},(_,i)=>M.countdown(i)).join(','),'5,4,3,2,1');
assert.equal(M.scope(false).filter(x=>x==='清空').length,1);assert.equal(M.scope(true).filter(x=>x==='清空').length,5);
const lamp=ctx.createClapModel();let state=0;
for(let i=0;i<8;i++){const next=M.lamp(state);lamp.loudEvent();assert.equal(next.after,lamp.state);assert.equal(next.lit,lamp.pixels[0]);state=next.after;}
assert.equal(M.lamp(0,false).after,0);assert(M.lamp(0,false).lit);
const advanced=ctx.createFoundationModel('08advanced');
for(let count=1;count<=12;count++){advanced.run('loud');const r=M.remainder(count);assert.equal(r.remainder,advanced.remainder);assert.equal(r.groups*3+r.remainder,count);}
for(let y=0;y<5;y++)for(let x=0;x<5;x++){const m=ctx.createBlowModel(),move=M.move(x,y);m.pixels[y*5+x]=true;const result=m.attempt(181,x,y);assert.equal(result.kind,move.out?'out':'move');assert.equal(m.pixels.filter(Boolean).length,move.out?0:1);if(!move.out)assert(m.pixels[move.nextY*5+x]);}
const blow=ctx.createBlowModel();blow.fill();assert.equal(blow.attempt(180,2,3).kind,'quiet');assert.equal(blow.pixels.filter(Boolean).length,25);
const attempts=[[2,3],[2,3],[4,0],[0,4]].map(([x,y])=>blow.attempt(181,x,y).kind);assert.equal(attempts.join(','),'move,empty,out,move');assert.equal(blow.pixels.filter(Boolean).length,22);
const log=ctx.createRecordModel();for(const e of ['A','A','A','B','Logo'])log.record(e);assert.equal(log.rows.length,5);assert.equal(log.rows.filter(x=>x.Boy===1).length,3);assert(log.rows.filter(x=>x.Boy===1).every(x=>x.Girl===''));log.deleteLog();assert.equal(log.rows.length,0);
for(const h of [0,71,89,90,109,110,359])for(const t of [0,90,180,360]){const game=ctx.createCompassModel();game.mode=2;game.heading=h;game.target=t;game.tick();assert.equal(M.distance(h,t).found,game.found===1);}
const game=ctx.createCompassModel(()=>0.25);game.b();game.heading=game.target;game.tick();assert.equal(game.score,0);game.logo();assert.equal(game.score,1);assert(!game.logo());game.b();assert.equal(game.score,1);game.heading=game.target;game.tick();game.a();assert(game.logo(),'original Logo event only checks found flag');assert.equal(game.score,2);
for(const id of ['07','08','08advanced','09','10','11','12']){
 const lesson={};vm.createContext(lesson);const suffix=id==='09'?'':id;
 vm.runInContext(fs.readFileSync(path.join(root,'lessons'+suffix+'.js'),'utf8')+fs.readFileSync(path.join(root,'guide-steps'+suffix+'.js'),'utf8')+';this.steps=GUIDE_STEPS;',lesson);
 for(const step of Object.keys(plan[id]))assert(Number(step)<lesson.steps.length,id+' mapped outside existing steps');
 const html=fs.readFileSync(path.join(root,'lesson'+id+'.html'),'utf8');assert.equal((html.match(/src="learning-aids.js/g)||[]).length,1);assert(html.indexOf('learning-aids.js')<html.indexOf('guided.js'));
}
console.log('PASS L07-L12 learning aids: step mapping, state transitions, inclusive loops, remainder cycles, LED bounds, data rows, absolute distance and original scoring behavior.');
