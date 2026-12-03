const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),ctx={};vm.createContext(ctx);
for(const file of ['learning-aids.js','focus-scenes.js','concept-aids.js','sim09.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx);
const build=ctx.FocusScenes.build,topics=new Set(Object.values(ctx.LearningAidPlan).flatMap(steps=>Object.values(steps).flat()));
for(const topic of [...topics,'compassAnd','compassOr']){
 const scenes=build(topic);assert(scenes.length>=3&&scenes.length<=8,topic);
 for(const scene of scenes){assert(scene.caption.length<=42,topic+' caption too long');assert(scene.action);}
 assert.equal(scenes.at(-1).action,'回到 MakeCode');
}
assert.equal(build('count').slice(1,6).map(x=>x.value).join(','),'5,4,3,2,1');
const lamp=build('lamp');assert.equal(lamp.slice(0,4).map(x=>Number(x.lit)).join(','),'0,1,0,1');assert.equal(lamp.slice(4).map(x=>x.memory).join(','),'0,0,0');
for(const s of build('modulo'))assert.equal(ctx.LearningModels.remainder(s.count).remainder,s.count%3);
const gates=build('gates'),model=ctx.createBlowModel();model.fill();for(const scene of gates.filter(x=>x.attempt)){model.attempt(181,scene.x,scene.y);assert.equal(JSON.stringify(scene.cells),JSON.stringify(model.pixels));}
assert.equal(build('coordinates').at(-1).y,-1);assert.equal(build('log').at(-1).rows,3);assert(build('log').at(-1).total);
const mode=build('mode');assert.equal(mode[3].heading,mode[3].sample);assert.notEqual(mode.at(-1).heading,mode.at(-1).sample);
const distance=build('distance');assert(ctx.LearningModels.distance(distance[2].heading,90).found);assert(!ctx.LearningModels.distance(distance.at(-1).heading,90).found);
const treasure=build('treasure');assert.equal(treasure[2].score,0);assert.equal(treasure[2].found,1);assert.equal(treasure.at(-1).score,1);
for(const direction of ['east','south'])for(const s of build('compassAnd',{direction})){const expected=ctx.CompassConcept.evaluate(direction,s.angle,'and');if(s.a!==null)assert.equal(s.a,expected.first);if(s.b!==null)assert.equal(s.b,expected.second);}
for(const s of build('compassOr')){const expected=ctx.CompassConcept.evaluate('north',s.angle,'or');if(s.a!==null)assert.equal(s.a,expected.first);if(s.b!==null)assert.equal(s.b,expected.second);}
console.log('PASS 13 focused demonstrations: staged sequence, short prompts, boundary outcomes, original models and L11 route logic.');
