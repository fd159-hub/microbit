(function(root){
    'use strict';
    const $=id=>document.getElementById(id),M=root.LearningModels;
    const stableTopics=new Set(["tugRounding","catchCenter","catchSpeed","bombTransfer","redMotion"]);
    const titles={redMotion:"「停止」時，動多少才會出局？",bombTransfer:"倒數是怎麼交接的？",catchCenter:"哪一欄才是正中央？",catchSpeed:"為什麼得分越多跑越快？",tugRounding:"按了，亮點為什麼沒動？",potatoLoop:"歸零後，哪一刻才停？",elapsedTime:"為什麼要把兩個時間相減？",timeError:"早按、晚按，分數一樣嗎？",coinBoolean:"真、假是什麼？什麼時候用？",count:'按一下，跑一輪',scope:'清空放在哪裡？',sound:'下一塊，要等嗎？',lamp:'拍一下，記住亮暗',modulo:'每 3 次，重新輪一圈',gates:'這一次，能移動嗎？',coordinates:'往上，y 要怎麼變？',log:'按一次，多一筆',mode:'板子轉了，記錄有更新嗎？',distance:'差幾度，才算找到？',treasure:'找到之後，還要做什麼？',compassAnd:'兩關都通過，才算「且」',compassOr:'走任一條路，就是「或」'};
    const blockNames={potatoLoop:"重複判斷 次數 > 0",elapsedTime:"運行時間（ms）− 開始",timeError:"（結束 − 7000）的絕對值",coinBoolean:"隨機布林值 → 如果／否則",count:'index 從 0 到 4',scope:'迴圈外的清空畫面',sound:'直到結束／背景播放',lamp:'開關設為 1／0',modulo:'觸發總次數除以 3 的餘數',gates:'音量 > 180 → LED 亮著？',coordinates:'點亮 x、y − 1',log:'log data：Boy = 1',mode:'重複無限次裡讀取方位',distance:'絕對值 < 20',treasure:'如果出現 = 1 → 分數改變 1',compassAnd:'方位 ≥ 下界 且 方位 ≤ 上界',compassOr:'方位 ≥ 355 或 方位 ≤ 5'};
    const fonts={
        '1':['00100','01100','00100','00100','01110'],'2':['01110','10001','00110','01000','11111'],'3':['11110','00001','01110','00001','11110'],'4':['10010','10010','11111','00010','00010'],'5':['11111','10000','11110','00001','11110'],
        'E':['11111','10000','11110','10000','11111'],'S':['01111','10000','01110','00001','11110'],'♡':['00000','01010','01110','00100','00000'],'♥':['01010','11111','11111','01110','00100'],'☺':['00000','01010','00000','10001','01110'],'✓':['00001','00010','10100','01000','00000'],'◇':['00100','01010','10001','01010','00100']
    };
    function board(value,cells,selected){
        const bits=cells||((fonts[String(value)]||[]).join('').padEnd(25,'0').split('').map(x=>x==='1'));
        // 共用封面圖示底板；LED 位置、尺寸與封面 SVG 相同。
        return `<svg class="fp-board" viewBox="-8 -8 216 170" role="img" aria-label="micro:bit 示意：${value==null?'空白':value}"><image href="assets/microbit-board.svg?v=cover-20261204-1" x="-8" y="-8" width="216" height="170"/>${bits.map((on,i)=>on?`<rect x="${67+i%5*14}" y="${35+Math.floor(i/5)*14}" width="9" height="9" rx="2" fill="#fa846f" class="fp-led-on"/>`:'').join('')}${selected?`<rect x="${64+selected.x*14}" y="${32+selected.y*14}" width="15" height="15" rx="3" fill="none" stroke="#ffe6a3" stroke-width="2"/>`:''}${value==='Go!'?'<rect x="64" y="32" width="71" height="71" fill="#274b42"/><text x="100" y="78" text-anchor="middle" font-size="25" fill="#fa846f">Go!</text>':''}</svg>`;

    }
    const chip=(name,value,extra='')=>`<div class="fp-memory ${extra}"><small>${name}</small><strong>${value}</strong></div>`;
    const gate=(label,yes)=>`<div class="fp-gate ${yes===true?'passed':yes===false?'blocked':'waiting'}"><b>${yes===true?'✓':yes===false?'✕':'·'}</b><span>${label}</span></div>`;
    function compass(angle,low,high){const p=a=>[120+78*Math.sin(a*Math.PI/180),120-78*Math.cos(a*Math.PI/180)],a=p(low),b=p(high);return `<svg class="fp-compass" viewBox="0 0 240 240" role="img" aria-label="朝向 ${angle} 度"><circle cx="120" cy="120" r="78" fill="none" stroke="#d9e6de" stroke-width="19"/><path d="M${a[0]} ${a[1]} A78 78 0 0 1 ${b[0]} ${b[1]}" fill="none" stroke="#62a681" stroke-width="19"/><g fill="#466654" font-size="14" text-anchor="middle"><text x="120" y="18">北 0°</text><text x="217" y="125">東</text><text x="120" y="237">南</text><text x="23" y="125">西</text></g><g transform="rotate(${angle} 120 120)"><path d="M120 49 L112 120 L128 120 Z" fill="#cc6544"/><path d="M120 190 L112 120 L128 120 Z" fill="#b5c9bd"/></g><circle cx="120" cy="120" r="6" fill="#264d40"/></svg>`;}
    function visual(s){
        if(s.kind==='redMotion'){
            return '<div class="fp-pair fp-number-pair">'+chip(s.state+' · 強度（mg）',s.strength)+
                chip('與 1000 的差（mg）',s.change??'—')+'</div>';
        }
        if(s.kind==='bombTransfer'){
            return '<div class="fp-pair fp-number-pair">'+chip('左邊 · 剩餘次數',s.left)+
                chip('右邊 · 剩餘次數',s.right)+'</div>';
        }
        if(s.kind==='catchCenter'){
            const cells=Array.from({length:25},(_,i)=>i===10+s.x);
            return '<div class="fp-pair fp-catch-center">'+board('亮點 x＝'+s.x,cells,{x:2,y:2})+
                '<div class="fp-reading">'+chip('亮點位置','x＝'+s.x)+chip('結果',s.result)+'</div></div>';
        }
        if(s.kind==='catchSpeed'){
            const reduction=s.score*10;
            return '<div class="fp-pair fp-number-pair">'+chip('縮短時間（毫秒）',reduction)+
                chip('等待（500 − '+reduction+' 毫秒）',500-reduction)+'</div>';
        }
        if(s.kind==='tugRounding'){
            const cells=Array.from({length:25},(_,i)=>i===10+s.x);
            return '<div class="fp-pair">'+board('亮點 x＝'+s.x,cells)+
                '<div class="fp-reading">'+chip('繩索',s.rope)+chip('亮點位置','x＝'+s.x)+'</div></div>';
        }
        if(s.kind==="potatoLoop")return '<div class="fp-pair">'+chip("次數",s.count)+chip("這一幕",s.phase)+'</div>';
        if(s.kind==="elapsedTime"||s.kind==="timeError")return '<div class="fp-calculation">'+chip(s.label,s.value)+'</div>';
        if(s.kind==='coinBoolean'){
            if(s.compare)return '<div class="fp-pair">'+chip('擲硬幣 · 兩種','真／假')+chip('猜拳 · 三種','1～3')+'</div>';
            const trueLabel=s.result===true?'fp-attention':'',falseLabel=s.result===false?'fp-attention':'';
            return '<div class="fp-pair">'+chip('真（true）','人頭',trueLabel)+chip('假（false）','背面',falseLabel)+'</div>';
        }
        if(s.kind==='count')return `<div class="fp-pair">${board(s.value)}${s.index==null?'<div class="fp-start-key">A</div>':`<div class="fp-calculation"><small>index</small><b>${s.index}</b><div>5 − ${s.index} = <strong>${s.value}</strong></div></div>`}</div>${s.summary?'<div class="fp-count-line">'+[0,1,2,3,4].map(x=>`<span>${x}</span>`).join('')+'<b>5 輪</b></div>':''}`;
        if(s.kind==='lamp')return `${s.experiment?'<div class="fp-experiment">試試：拿掉更新變數</div>':''}<div class="fp-pair">${board(s.lit?'全亮':null,Array(25).fill(s.lit))}${chip('開關',s.memory,s.experiment&&s.lit?'fp-attention':'')}</div>`;
        if(s.kind==='modulo'){
            const r=M.remainder(s.count),icon=s.count===0?null:r.remainder===1?'♡':r.remainder===2?'♥':null;
            return `<div class="fp-pair">${board(icon)}<div class="fp-bundle-side"><div class="fp-bundles">${Array.from({length:Math.max(1,Math.ceil(s.count/3))},(_,g)=>`<div class="fp-bundle ${g<r.groups?'complete':'remaining'}">${Array.from({length:3},(_,i)=>`<span class="${g*3+i<s.count?'filled':''}">●</span>`).join('')}</div>`).join('')}</div><div class="fp-remainder">剩 <b>${r.remainder}</b> 個</div><small>總共 ${s.count} 次</small></div></div>`;
        }
        if(s.kind==='scope')return `<div class="fp-pair"><div class="fp-loop-scope"><small>A 事件</small><div class="fp-loop-box ${s.phase==='loop'?'active':''}"><b>重複 5 輪</b><span>顯示數字</span>${s.inside?`<em class="${s.phase==='clear'?'active':''}">清空畫面</em>`:''}</div>${s.inside?'':`<em class="${s.phase==='clear'?'active':''}">清空畫面</em>`}</div><div class="fp-scope-result">${board(s.value)}<span>清空 <b>${s.clears}</b> 次</span></div></div>`;
        if(s.kind==='sound')return `<div class="fp-sound-mode">${s.background?'背景播放':'直到結束'}</div><div class="fp-sound-track"><span>聲音</span><div class="fp-track"><i style="width:${s.phase===0?0:s.phase===2?100:60}%" class="${s.phase===1?'playing':''}"></i></div><b>${s.phase===0?'準備':s.phase===2?'播完':'播放中'}</b></div><div class="fp-next-block ${s.phase===0?'waiting':''}">${s.phase===0?'下一塊':s.phase===1&&!s.background?'⏸ 先等聲音播完':s.background?'Go!':'顯示 5'}</div>`;
        if(s.kind==='gates')return `<div class="fp-pair">${board('亮點',s.cells,s.attempt?{x:s.x,y:s.y}:null)}<div class="fp-gate-column">${chip(s.attempt?'第幾次嘗試':'音量',s.attempt||s.level)}${gate('音量 > 180',s.sound)}${s.sound===true?gate('抽到的位置有亮',s.point):''}${s.attempt?`<small>這次抽到 (${s.x}, ${s.y})</small>`:''}</div></div><div class="fp-attempt-dots">${Array.from({length:4},(_,i)=>`<span class="${i<(s.attempt||0)?'done':''}">${i+1}</span>`).join('')}</div>`;
        if(s.kind==='coordinates')return `<div class="fp-coordinate-scene"><svg viewBox="0 0 300 280" role="img" aria-label="亮點位於 (${s.x}, ${s.y})"><rect x="49" y="56" width="215" height="215" rx="15" fill="#23483e"/>${[0,1,2,3,4].map(i=>`<text x="${71+i*42}" y="43" text-anchor="middle">${i}</text><text x="32" y="${85+i*42}" text-anchor="middle">${i}</text>`).join('')}${Array.from({length:25},(_,i)=>`<circle cx="${71+i%5*42}" cy="${78+Math.floor(i/5)*42}" r="12" fill="${i%5===s.x&&Math.floor(i/5)===s.y?'#ffae78':'#46685c'}"/>`).join('')}${s.fromY!==undefined?`<path d="M${71+s.x*42} ${78+s.fromY*42}v-32l-6 8m6-8l6 8" stroke="#ffe4a5" fill="none" stroke-width="4"/>`:''}${s.y<0?`<circle cx="${71+s.x*42}" cy="20" r="10" fill="#d96e48"/>`:''}</svg><div class="fp-calculation"><small>位置</small><b>(${s.x}, ${s.y})</b>${s.fromY!==undefined?`<div>y：${s.fromY} − 1 = <strong>${s.y}</strong></div>`:'<div>x →　y ↓</div>'}</div></div>`;
        if(s.kind==='log')return `<div class="fp-record-scene"><div class="fp-press-icon">A</div><span class="fp-arrow">→</span><table class="fp-record-table"><thead><tr><th>筆數</th><th>Boy</th></tr></thead><tbody>${s.rows?Array.from({length:s.rows},(_,i)=>`<tr class="${i===s.rows-1&&!s.total?'new-row':''}"><th>${i+1}</th><td>1</td></tr>`).join(''):'<tr><td colspan="2">還沒有紀錄</td></tr>'}</tbody></table></div>${s.total?'<div class="fp-total">1 + 1 + 1 = <b>3</b></div>':''}`;
        if(s.kind==='mode')return `${s.once?'<div class="fp-experiment">試試：只讀一次</div>':''}<div class="fp-pair"><div class="fp-turning-board">${compass(s.heading,85,95)}<small>實際朝向 ${s.heading}°</small></div><div class="fp-reading">${chip('模式',s.mode)}<div class="fp-value-arrow">${s.mode===0?'⏸':s.once?'🔒':'↓ 每輪重讀'}</div>${chip('方位變數',s.sample===null?'尚未讀取':s.sample+'°',s.once&&s.heading!==s.sample?'fp-attention':'')}</div></div>`;
        if(s.kind==='distance'){
            const d=M.distance(s.heading,s.target),left=(s.heading-65)/50*100;
            return `<div class="fp-distance-line"><div class="fp-treasure-target" style="left:50%">◆<small>寶物 90°</small></div><div class="fp-range-line"></div><div class="fp-finder" style="left:${left}%">▲<small>朝向 ${s.heading}°</small></div><div class="fp-line-ticks"><span>65°</span><span>90°</span><span>115°</span></div></div><div class="fp-distance-result">${s.phase==='ready'?'◆ 寶物在 90°':s.phase==='signed'?`${s.heading} − 90 = <b>${d.signed}</b>`:`差 <b>${d.absolute}°</b><span class="${d.found?'found':'not-found'}">${d.found?'✓ 小於 20，找到':'✕ 等於 20，沒找到'}</span>`}</div>`;
        }
        if(s.kind==='treasure')return `<div class="fp-pair">${board(!s.started?null:s.grabbed?'✓':s.found?'☺':'◇')}<div class="fp-hunt-score">${chip('分數',s.score,s.grabbed?'fp-attention':'')}<div class="fp-ready ${s.found?'yes':''}">${s.found?'✓ 可以抓':'還不能抓'}<small>出現 = ${s.found}</small></div>${s.started?`<small>這次寶物 ${s.target}°</small>`:''}</div></div>`;
        if(s.kind==='compassAnd'||s.kind==='compassOr'){
            const both=s.kind==='compassAnd',ready=s.a!==null,pass=both?s.a===true&&s.b===true:s.a===true||s.b===true;
            return `<div class="fp-pair">${compass(s.angle,both?s.low:355,both?s.high:365)}<div class="fp-compass-route"><strong class="fp-angle">${s.angle}°</strong>${ready?`<div class="${both?'fp-two-gates':'fp-two-paths'}">${gate(both?'至少 '+s.low+'°':'355° 以上',s.a)}<b class="fp-connector">${both?'↓ 且':'或'}</b>${gate(both?'最多 '+s.high+'°':'5° 以下',s.b)}</div>${s.b!==null?`<div class="fp-direction-result ${pass?'yes':''}">${pass?(both?s.letter:'N'):'不通過'}</div>`:''}`:`<div class="fp-range-chip">${both?s.low+'°～'+s.high+'°':'355°～359°<br>0°～5°'}</div>`}</div></div>`;
        }
        return '';
    }
    let entry,dialog,topic='',scenes=[],position=0,trigger=null;
    function init(){
        entry=document.createElement('aside');entry.className='learning-entry';entry.hidden=true;$('categoryPath').before(entry);entry.addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b)open(b.dataset.topic,b);});
        dialog=document.createElement('dialog');dialog.className='learning-dialog focus-dialog';dialog.setAttribute('aria-labelledby','focusTitle');dialog.innerHTML='<header class="fp-header"><div><span class="fp-kicker">看一幕 · 動一下</span><h2 id="focusTitle"></h2></div><button type="button" class="button" id="focusClose">回到積木</button></header><div class="fp-progress" id="focusProgress" aria-label="演示進度"></div><div class="fp-stage"><div id="focusVisual" class="fp-visual"></div><p id="focusCaption" class="fp-caption" role="status" aria-live="polite"></p></div><div id="focusConnection" class="fp-connection" hidden></div><details id="focusNotes" class="fp-notes" hidden><summary>教師說明</summary><p id="focusNoteText"></p><small>固定情境的邏輯示意；不模擬硬體時間，也不改動作品或課程進度。</small></details><footer class="fp-controls"><button type="button" class="button" id="focusPrev" aria-label="上一幕">←</button><span id="focusCounter"></span><button type="button" class="button" id="focusReplay" hidden>再看一次</button><button type="button" class="button fp-primary" id="focusNext"></button></footer>';
        document.body.append(dialog);$('focusClose').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>trigger?.focus());$('focusPrev').addEventListener('click',()=>{if(position){position--;render();}});$('focusReplay').addEventListener('click',()=>{position=0;render();});$('focusNext').addEventListener('click',()=>{if(position===scenes.length-1)dialog.close();else{position++;render();}});
    }
    function open(id,button,options={}){
        if(!entry)init();
        topic=id;trigger=button;position=0;scenes=root.FocusScenes.build(id,options);
        $('focusTitle').textContent=titles[id];$('focusNotes').open=false;
        const caption=$('focusCaption');
        caption.replaceChildren();
        const reserveLayout=stableTopics.has(id);
        dialog.classList.toggle('fp-stable-scenes',reserveLayout);
        caption.classList.toggle('fp-caption-stack',reserveLayout);
        if(reserveLayout){
            // 依目前寬度容納最長的字幕，換幕時沿用同一塊顯示空間。
            for(const scene of scenes){
                const sizingText=document.createElement('span');
                sizingText.className='fp-caption-size';
                sizingText.setAttribute('aria-hidden','true');
                sizingText.textContent=scene.caption;
                caption.append(sizingText);
            }
        }
        const current=document.createElement('span');
        current.id='focusCaptionText';
        caption.append(current);
        render();dialog.showModal();
    }
    function render(){
        const s=scenes[position],last=position===scenes.length-1;
        $('focusClose').style.visibility=last?'hidden':'';
        $('focusVisual').innerHTML=visual(s);$('focusCaptionText').textContent=s.caption;$('focusNext').textContent=s.action;$('focusPrev').disabled=position===0;$('focusCounter').textContent=`${position+1} / ${scenes.length}`;$('focusReplay').hidden=!last;
        $('focusProgress').innerHTML=scenes.map((_,i)=>`<span class="${i===position?'current':i<position?'done':''}"></span>`).join('');
        const blockName=blockNames[topic];
        $('focusConnection').hidden=!last||!blockName;
        $('focusConnection').textContent=blockName?'回 MakeCode 找這一塊：'+blockName:'';
        const notes=$('focusNotes'),reserveNotes=stableTopics.has(topic);
        notes.hidden=!last&&!reserveNotes;
        notes.style.visibility=reserveNotes&&!last?'hidden':'';
        if(reserveNotes&&!last)notes.open=false;
        $('focusNoteText').textContent=root.LearningAidTopics[topic]?.answer||(topic==='compassAnd'?'「且」保留兩個比較共同成立的範圍，上下界都包含。南、西方也用相同方法。':'北方跨過 0°，兩段範圍用「或」連起來；不是同時大於等於355又小於等於5。');
        // 只切換演示畫面，主按鈕保持同一節點，讓滑鼠與鍵盤都能連續操作。
    }
    root.LearningAids={
        show(courseId,step){const ids=root.LearningAidPlan[courseId]?.[step]||[];if(!entry)init();entry.hidden=!ids.length;if(dialog.open)dialog.close();entry.innerHTML='<span class="fp-kicker">看圖操作</span>'+ids.map(id=>`<button type="button" class="button" data-topic="${id}">${titles[id]}</button>`).join('');},
        openConcept(direction,button){open(direction==='north'?'compassOr':'compassAnd',button,{direction});}
    };
})(window);
