(function(root){
    'use strict';
    const directions={east:{name:'東方',letter:'E',low:85,high:95,center:90},south:{name:'南方',letter:'S',low:175,high:185,center:180},west:{name:'西方',letter:'W',low:265,high:275,center:270},north:{name:'北方',letter:'N',low:355,high:5,center:0}};
    // 與 L11 上課原碼相同；北方跨過 0 度，因此兩個比較以「或」連接。
    function evaluate(direction,angle,operator){
        const d=directions[direction],first=angle>=d.low,second=angle<=d.high;
        return {first,second,result:operator==='and'?first&&second:first||second};
    }
    root.CompassConcept={evaluate};
    if(typeof document==='undefined')return;
    let entry;
    root.ConceptAids={show(courseId,step){
        if(!entry){entry=document.createElement('aside');entry.className='learning-entry';document.getElementById('categoryPath').before(entry);}
        entry.hidden=courseId!=='11'||![4,5,6].includes(step);if(entry.hidden)return;
        const direction=step===6?'north':step===5?'south':'east';entry.innerHTML='<span class="fp-kicker">看圖操作</span><button type="button" class="button">'+(direction==='north'?'北方：走任一條路':'範圍：兩關都要過')+'</button>';
        const button=entry.querySelector('button');button.addEventListener('click',()=>root.LearningAids.openConcept(direction,button));
    }};
})(typeof window==='undefined'?globalThis:window);
