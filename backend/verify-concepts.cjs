// 邊界、錯誤連接方式與完整角度範圍驗證；不修改教師進度。
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(__dirname,'../concept-aids.js'),'utf8'),context);
const evaluate=context.CompassConcept.evaluate;
vm.runInContext(fs.readFileSync(path.join(__dirname,'../sim-compass.js'),'utf8'),context);
for(const [direction,letter,operator] of [['east','E','and'],['south','S','and'],['west','W','and'],['north','N','or']])for(let angle=0;angle<360;angle++)assert.equal(evaluate(direction,angle,operator).result,context.compassLetter(angle)===letter);
for(const [direction,low,high] of [['east',85,95],['south',175,185],['west',265,275]]){
    for(let angle=0;angle<360;angle++){
        assert.equal(evaluate(direction,angle,'and').result,angle>=low&&angle<=high);
        assert.equal(evaluate(direction,angle,'or').result,true);
    }
    assert(!evaluate(direction,low-1,'and').result);assert(evaluate(direction,low,'and').result);
    assert(evaluate(direction,high,'and').result);assert(!evaluate(direction,high+1,'and').result);
}
for(let angle=0;angle<360;angle++){
    assert.equal(evaluate('north',angle,'or').result,angle>=355||angle<=5);
    assert.equal(evaluate('north',angle,'and').result,false);
}
console.log('PASS L11: 360 angles, four directions, AND/OR and inclusive boundaries.');
