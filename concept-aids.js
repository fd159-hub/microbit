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
    let card,dialog,selected='east',operator='and',angle=90,activeStep=-1;
    const $=id=>document.getElementById(id);
    function init(){
        card=document.createElement('aside');card.className='concept-entry';card.hidden=true;
        card.innerHTML='<span class="concept-kicker">先看懂，再接積木</span><button type="button" id="conceptOpen" class="button concept-open"></button><p id="conceptCaption"></p>';
        $('categoryPath').before(card);
        dialog=document.createElement('dialog');dialog.className='concept-dialog';dialog.setAttribute('aria-labelledby','conceptTitle');
        dialog.innerHTML=`<header class="concept-header"><div><span class="concept-kicker">L11 · 關鍵邏輯小教具</span><h2 id="conceptTitle"></h2></div><button type="button" class="button" id="conceptClose">回到積木</button></header>
        <div class="concept-body"><p id="conceptReason" class="concept-reason"></p><div id="conceptDirections" class="concept-directions" aria-label="選擇方向"></div>
        <div class="concept-layout"><section class="concept-compass" aria-label="方向示意"><svg viewBox="0 0 240 240" role="img" aria-label="羅盤角度與目前朝向"><circle cx="120" cy="120" r="82" fill="none" stroke="#dde6dc" stroke-width="22"/><path id="conceptArc" fill="none" stroke="#67a17e" stroke-width="22"/><text x="120" y="16" text-anchor="middle">北 0°</text><text x="237" y="124" text-anchor="end">東 90°</text><text x="120" y="238" text-anchor="middle">南 180°</text><text x="3" y="124">西 270°</text><g id="conceptNeedle"><path d="M120 47 L111 120 L129 120 Z" fill="#c65a36"/><path d="M120 193 L111 120 L129 120 Z" fill="#bdc8c0"/></g><circle cx="120" cy="120" r="7" fill="#213c35"/></svg><p>指針朝向 <strong id="conceptAngleText"></strong></p><p class="concept-small">綠色弧線是教材設定的方向範圍。</p></section>
        <section class="concept-controls"><label class="concept-angle-label" for="conceptAngle">拖動角度，觀察條件</label><input id="conceptAngle" type="range" step="1"><div class="concept-presets" id="conceptPresets" aria-label="測試邊界角度"></div>
        <div class="concept-conditions"><div class="concept-condition" id="conceptFirst"><span id="conceptFirstText"></span><b></b></div><div class="concept-operator"><button type="button" class="button" data-operator="and">且 · 兩個都成立</button><button type="button" class="button" data-operator="or">或 · 至少一個成立</button></div><div class="concept-condition" id="conceptSecond"><span id="conceptSecondText"></span><b></b></div></div>
        <p class="concept-result" id="conceptResult" role="status" aria-live="polite"></p></section></div>
        <section class="concept-range" aria-label="角度範圍圖"><h3 id="conceptRangeTitle"></h3><div class="concept-track" id="conceptTrack"><div id="conceptBands"></div><span id="conceptMarker"></span></div><div class="concept-ticks" id="conceptTicks"></div><p id="conceptRangeLabel"></p></section>
        <p id="conceptTakeaway" class="concept-takeaway"></p><p class="concept-small">這是邏輯練習；切換「且／或」不會修改右側 MakeCode 程式，也不會更動課程進度。</p></div>`;
        document.body.append(dialog);
        $('conceptOpen').addEventListener('click',()=>{dialog.showModal();render();});
        $('conceptClose').addEventListener('click',()=>dialog.close());
        $('conceptAngle').addEventListener('input',ev=>{angle=Number(ev.target.value);render();});
        dialog.querySelectorAll('[data-operator]').forEach(b=>b.addEventListener('click',()=>{operator=b.dataset.operator;render();}));
        $('conceptPresets').addEventListener('click',ev=>{const b=ev.target.closest('[data-angle]');if(b){angle=Number(b.dataset.angle);render();}});
        $('conceptDirections').addEventListener('click',ev=>{const b=ev.target.closest('[data-direction]');if(b){selected=b.dataset.direction;angle=directions[selected].center;configure();}});
    }
    function arc(start,end){
        const point=a=>{const r=a*Math.PI/180;return [120+82*Math.sin(r),120-82*Math.cos(r)];},a=point(start),b=point(end);
        return `M ${a[0]} ${a[1]} A 82 82 0 0 1 ${b[0]} ${b[1]}`;
    }
    function configure(){
        const d=directions[selected],north=selected==='north',min=north?0:d.center-20,max=north?359:d.center+20;
        $('conceptTitle').textContent=north?'北方跨過 0°，為什麼用「或」？':'一段角度範圍，為什麼用「且」？';
        $('conceptReason').textContent=north?'角度轉完 359°，下一個就是 0°。北方的範圍分在數線兩端，落在其中一端就可以。':`正${d.name[0]}是 ${d.center}°，但板子偏一點也算${d.name}。這堂課把 ${d.low}°～${d.high}° 都當成${d.name}，不只接受剛好 ${d.center}°。`;
        $('conceptAngle').min=min;$('conceptAngle').max=max;
        const values=north?[354,355,359,0,5,6]:[d.low-1,d.low,d.center,d.high,d.high+1];
        $('conceptPresets').innerHTML=values.map(v=>`<button type="button" class="button" data-angle="${v}">${v}°</button>`).join('');
        $('conceptDirections').hidden=north||activeStep!==5;
        $('conceptDirections').innerHTML=['east','south','west'].map(k=>`<button type="button" class="button" data-direction="${k}" aria-pressed="${k===selected}">${directions[k].name}</button>`).join('');
        $('conceptArc').setAttribute('d',north?arc(355,365):arc(d.low,d.high));
        const ticks=north?[0,90,180,270,359]:[min,d.low,d.center,d.high,max];
        $('conceptTicks').innerHTML=ticks.map(v=>`<span style="left:${(v-min)/(max-min)*100}%">${v}°</span>`).join('');
        render();
    }
    function render(){
        const d=directions[selected],north=selected==='north',min=Number($('conceptAngle').min),max=Number($('conceptAngle').max),state=evaluate(selected,angle,operator),pct=v=>(v-min)/(max-min)*100;
        $('conceptAngle').value=angle;$('conceptAngleText').textContent=angle+'°';$('conceptNeedle').setAttribute('transform',`rotate(${angle} 120 120)`);
        $('conceptFirstText').textContent=`方位 ${angle}° ≥ ${d.low}°`;$('conceptSecondText').textContent=`方位 ${angle}° ≤ ${d.high}°`;
        [['conceptFirst',state.first],['conceptSecond',state.second]].forEach(([id,yes])=>{const el=$(id);el.classList.toggle('is-true',yes);el.querySelector('b').textContent=yes?'✓ 成立':'✕ 不成立';});
        dialog.querySelectorAll('[data-operator]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.operator===operator)));
        dialog.querySelectorAll('[data-angle]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.angle)===angle)));
        $('conceptResult').textContent=`${state.result?'✓ 條件成立':'✕ 條件不成立'} → ${state.result?'顯示 '+d.letter:'不顯示 '+d.letter}`;$('conceptResult').classList.toggle('is-true',state.result);
        let ranges=operator==='and'?(north?[]:[[d.low,d.high]]):(north?[[0,d.high],[d.low,359]]:[[min,max]]);
        $('conceptBands').innerHTML=ranges.map(([a,b])=>`<span style="left:${pct(a)}%;width:${pct(b)-pct(a)}%"></span>`).join('');
        $('conceptMarker').style.left=pct(angle)+'%';
        $('conceptRangeTitle').textContent=`用「${operator==='and'?'且':'或'}」時，哪些角度會通過？`;
        $('conceptRangeLabel').textContent=operator==='and'?(north?'沒有角度能同時 ≥355° 又 ≤5°。':`${d.low}°～${d.high}° 都通過，包含兩個端點。`):(north?'355°～359°，或 0°～5°，都通過。':'所有角度都會通過，不只這段範圍。');
        $('conceptTakeaway').textContent=north?(operator==='or'?'「或」：兩段範圍，落在任一段就成立。試試 359° 和 0°，它們其實緊挨在一起。':'如果換成「且」，就要同時大於等於 355°、又小於等於 5°，永遠不可能成立。'):(operator==='and'?`「且」像兩道門：先排除小於 ${d.low}°，再排除大於 ${d.high}°，留下中間這一段。`:`如果換成「或」，${d.low-1}° 雖然太小，卻符合「≤${d.high}°」；${d.high+1}° 雖然太大，卻符合「≥${d.low}°」，都會被放行。`);
    }
    root.ConceptAids={show(courseId,step){
        const available=courseId==='11'&&[4,5,6].includes(step);
        if(!card)init();card.hidden=!available;
        if(dialog.open)dialog.close();if(!available)return;
        activeStep=step;selected=step===6?'north':step===5?'south':'east';operator=step===6?'or':'and';angle=directions[selected].center;
        $('conceptOpen').textContent=step===6?'為什麼北方要用「或」？':'為什麼這裡要用「且」？';
        $('conceptCaption').textContent=step===6?'轉過 359°，下一個就是 0°。':'拖動角度，看兩個條件怎麼留下一段範圍。';configure();
    }};
})(typeof window==='undefined'?globalThis:window);
