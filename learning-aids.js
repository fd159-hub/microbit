(function(root){
    'use strict';
    // 只依教材重現單步邏輯；不讀寫學生作品或教師進度。
    const Models={
        countdown:index=>5-index,
        remainder(count){return {groups:Math.floor(count/3),remainder:count%3};},
        distance(heading,target){const signed=heading-target,absolute=Math.abs(signed);return {signed,absolute,found:absolute<20};},
        move(x,y){return {x,y,nextY:y-1,out:y===0};},
        lamp(state,remember=true){const lit=state===0;return {before:state,lit,after:remember?(lit?1:0):state};},
        scope(inside){const trace=[];for(let i=0;i<5;i++){trace.push('顯示 '+(5-i));if(inside)trace.push('清空');}if(!inside)trace.push('清空');return trace;}
    };
    const topics={
        count:{title:'0 到 4，為什麼做五次？',intro:'index 是這一輪的編號；畫面顯示的數字是 5 − index。它們不是同一件事。',question:'最後一輪為什麼顯示 1，而不是 0？',answer:'index 只走到 4，5 − 4 = 1。若走到 5，才會多出第六輪的 0。'},
        scope:{title:'放在迴圈裡、外，差在哪？',intro:'同一塊「清空畫面」，放的位置不同，執行次數就不同。',question:'想倒數全部結束後才清空，應該放哪裡？',answer:'放在索引迴圈外面、A 事件裡面，五輪結束後只清空一次。'},
        sound:{title:'「直到結束」和「背景播放」差在哪？',intro:'先看程式會不會等聲音播完，再決定下一個動作何時開始。',question:'本課為什麼短音用「直到結束」，最後的長音用「背景播放」？',answer:'每輪先等短音結束才顯示數字；最後長音開始後，程式能接著顯示 Go!。拍長和顯示本身都花時間，這不是精準每秒倒數。'},
        lamp:{title:'燈怎麼記住上一次是亮還是暗？',intro:'「開關」是程式的記憶：0 代表關，1 代表開。大聲事件來一次，只選如果／否則其中一條路。',question:'如果只亮燈，忘了把「開關」改成 1，下一次會怎樣？',answer:'變數還是 0，下一次仍走亮燈那一條路。畫面亮了，不代表記錄變數會自動改變。'},
        modulo:{title:'總次數一直增加，畫面為何只輪三種？',intro:'總次數記錄拍了幾次；除以 3 的餘數，負責選擇小愛心、大愛心或空白。',question:'第 3 次的餘數是 0，總次數也變回 0 了嗎？',answer:'沒有。總次數是 3，只是 3 個一組剛好分完，餘數是 0。下一次總次數是 4，餘數回到 1。'},
        gates:{title:'重複四次，為什麼不一定移動四顆？',intro:'每次嘗試都要先通過「音量 > 180」，再通過「抽到的位置有亮」。隨機位置也可能重複。',question:'音量剛好 180，或抽到已經熄滅的位置，會移動嗎？',answer:'都不會。180 沒有大於 180；沒有亮點的位置，也不會通過第二層如果。四次是嘗試次數，不保證四個不同亮點。'},
        coordinates:{title:'往上移，為什麼是 y − 1？',intro:'LED 左上角是 (0, 0)。x 往右增加，y 往下增加，所以往上要減少 y。',question:'如果亮點已經在最上排 y = 0，再往上會到哪裡？',answer:'算出 y = −1，已超出 0～4。原點先熄滅，新位置不會亮起，所以這顆亮點離開畫面。'},
        log:{title:'記錄 1，和總數加 1，是同一件事嗎？',intro:'每按一次，是新增一列「這次發生什麼」。總數要把各列的 1 再加起來。',question:'連按三次 A，Boy 欄會出現一個 3，還是三列 1？',answer:'三列 1。Boy 的總數是 3，但原程式保存的是三筆事件，不是把同一格改成 3。A+B 會清除整份紀錄，清空 LED 則只改畫面。'},
        mode:{title:'「模式」和「方位」分別記什麼？',intro:'模式是工作開關，方位是這次讀到的角度。按 A 把模式設為 1；無限迴圈才會持續讀取方位。',question:'只在啟動時讀一次方位，轉動板子後顯示會自動跟著變嗎？',answer:'不會。變數只保存當時讀到的值；必須在迴圈內重新讀取，才會有新的角度。模式為 0 時，本課羅盤分支不工作。'},
        distance:{title:'為什麼先相減，再取絕對值？',intro:'寶物在 90° 時，朝向 71° 和 109° 都差 19°。負號只表示在另一側，不應讓它影響距離比較。',question:'差 20° 算找到嗎？359° 和 0°，這份程式怎麼算？',answer:'本課用 < 20，剛好 20° 不成立。原程式直接取相減的絕對值，359° 和 0° 算差 359°；沒有計算繞過北方的最短角距。'},
        treasure:{title:'找到、可以抓、加分，分別是哪一步？',intro:'「出現」是能不能抓的記號；「分數」是已抓到幾個。朝向對準後，還要觸碰 Logo 才加分。',question:'按 B 換寶物會歸零分數嗎？切回羅盤後，Logo 一定不能加分嗎？',answer:'按 B 沒有把分數設為 0。原檔 Logo 只檢查「出現 = 1」，沒檢查模式；若找到後立刻切回羅盤，舊旗標可能仍讓 Logo 加分。可討論增加「模式 = 2 且 出現 = 1」，本教具保留原碼行為。'}
    };
    // 以一開始就看得到的操作步驟掛入口，不增加解鎖條件或改動原課程編號。
    const plan={
        '07':{0:['count'],1:['count'],2:['count'],3:['sound'],4:['scope'],5:['sound'],6:['count','sound']},
        '08':{1:['lamp'],2:['lamp'],3:['lamp'],4:['lamp'],5:['lamp'],6:['lamp'],7:['lamp']},
        '08advanced':{1:['modulo'],2:['modulo'],3:['modulo'],4:['modulo'],5:['modulo'],6:['modulo'],7:['modulo']},
        '09':{2:['gates'],3:['gates'],4:['coordinates'],5:['gates'],6:['coordinates'],7:['gates','coordinates']},
        '10':{1:['log'],2:['log'],3:['log'],4:['log'],5:['log'],6:['log'],7:['log']},
        '11':{1:['mode'],2:['mode'],3:['mode'],7:['mode']},
        '12':{1:['treasure'],2:['treasure'],3:['treasure'],4:['distance'],5:['distance','treasure'],6:['treasure'],7:['treasure'],8:['treasure'],9:['distance','treasure']}
    };
    root.LearningModels=Models;root.LearningAidPlan=plan;
    if(typeof document==='undefined')return;
    let entry,dialog,current='',state={},returnFocus=null;
    const $=id=>document.getElementById(id),button=(action,label,extra='')=>`<button type="button" class="button" data-la="${action}" ${extra}>${label}</button>`;
    const result=(text,yes=true)=>`<p class="la-result ${yes?'la-pass':'la-wait'}" role="status" aria-live="polite">${text}</p>`;
    function init(){
        entry=document.createElement('aside');entry.className='learning-entry';entry.hidden=true;$('categoryPath').before(entry);
        entry.addEventListener('click',ev=>{const b=ev.target.closest('[data-topic]');if(b)open(b.dataset.topic,b);});
        dialog=document.createElement('dialog');dialog.className='learning-dialog';dialog.setAttribute('aria-labelledby','laTitle');
        dialog.innerHTML='<header class="la-header"><div><span class="la-kicker">概念補給 · 先試一試，再接積木</span><h2 id="laTitle"></h2></div><button type="button" class="button" id="laClose">回到積木</button></header><div class="la-body"><p id="laIntro" class="la-intro"></p><div id="laActivity"></div><details class="la-question"><summary id="laQuestion"></summary><p id="laAnswer"></p></details><p class="la-note">這是教材邏輯練習，不會修改右側 MakeCode 或課程進度；聲音、感測器與事件時序仍需用模擬器或實體板測試。</p></div>';
        document.body.append(dialog);$('laClose').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>returnFocus?.focus());
        $('laActivity').addEventListener('click',ev=>{const b=ev.target.closest('[data-la]');if(b){act(b.dataset.la,b.dataset.value);}});
        $('laActivity').addEventListener('input',ev=>{if(ev.target.dataset.field){state[ev.target.dataset.field]=Number(ev.target.value);render(false);}});
    }
    function fresh(){
        state={index:0,inside:false,background:true,remember:true,lamp:0,lit:false,trace:'先觸發一次大聲事件。',count:0,setOne:false,level:180,x:2,y:3,moved:false,events:[],heading:90,target:90,mode:0,sampled:null,snapshot:false,found:0,score:0,targetIndex:0};
    }
    function open(topic,trigger){
        current=topic;returnFocus=trigger;fresh();if(topic==='treasure'){state.heading=0;state.trace='先按 B 進入抓寶模式。';}const t=topics[topic];$('laTitle').textContent=t.title;$('laIntro').textContent=t.intro;$('laQuestion').textContent='想一想：'+t.question;$('laAnswer').textContent=t.answer;dialog.querySelector('details').open=false;render();dialog.showModal();
    }
    function act(action,value){
        if(action==='reset'){fresh();if(current==='treasure'){state.heading=0;state.trace='先按 B 進入抓寶模式。';}render();return;}
        if(action==='index')state.index=(state.index+1)%5;
        if(action==='scope')state.inside=value==='in';
        if(action==='sound')state.background=value==='background';
        if(action==='remember'){state.remember=value==='yes';state.lamp=0;state.lit=false;state.trace='從開機狀態重新比較。';}
        if(action==='clap'){const r=Models.lamp(state.lamp,state.remember);state.lamp=r.after;state.lit=r.lit;state.trace=`事件前 ${r.before} → ${r.before===0?'如果成立：亮燈':'走否則：熄燈'} → 事件後 ${r.after}`;}
        if(action==='countMode'){state.setOne=value==='set';state.count=0;}
        if(action==='loud'&&state.count<12)state.count=state.setOne?1:state.count+1;
        if(action==='level'){state.level=Number(value);state.events=[];}
        if(action==='round'){
            const m=createBlowModel();m.fill();state.events=[[2,3],[2,3],[4,0],[0,4]].map(([x,y])=>m.attempt(state.level,x,y));state.remaining=m.pixels.filter(Boolean).length;
        }
        if(action==='point'){[state.x,state.y]=value.split(',').map(Number);state.moved=false;}
        if(action==='move')state.moved=true;
        if(action==='record'&&state.events.length<12)state.events.push(value);
        if(action==='delete')state.events=[];
        if(action==='modeA'){state.mode=1;state.sampled=state.heading;}
        if(action==='reading'){state.snapshot=value==='once';state.sampled=state.heading;}
        if(action==='distance'){[state.heading,state.target]=value.split(',').map(Number);}
        if(action==='huntB'){state.mode=2;state.target=[90,180,270][state.targetIndex++%3];state.found=Models.distance(state.heading,state.target).found?1:0;state.trace='B：切到模式 2，重新抽寶物；分數保留。';}
        if(action==='align'){state.heading=state.target;if(state.mode===2)state.found=1;state.trace=state.mode===2?'讀取方向：已對準，出現設為 1；還沒有加分。':'模式不是 2，抓寶迴圈不更新「出現」。';}
        if(action==='huntA'){state.mode=1;state.trace='A：模式改為 1；原碼沒有把「出現」清為 0。';}
        if(action==='logo'){
            if(state.found===1){state.found=0;state.target=[90,180,270][state.targetIndex++%3];state.score++;state.trace='Logo：出現是 1 → 清為 0 → 換寶物 → 分數改變 1。';}
            else state.trace='Logo：出現不是 1，不走加分分支。';
        }
        render();
    }
    function stats(items){return '<div class="la-stats">'+items.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')+'</div>';}
    function range(field,label,min,max,value){return `<label class="la-range">${label}<output id="la-${field}">${value}°</output><input type="range" min="${min}" max="${max}" value="${value}" data-field="${field}" aria-label="${label}"></label>`;}
    function render(rebuild=true){
        const s=state;let html='';
        if(current==='count')html=stats([['第幾輪',s.index+1],['index',s.index],['顯示 5 − index',Models.countdown(s.index)]])+`<div class="la-loop">${Array.from({length:5},(_,i)=>`<div class="${i===s.index?'la-active':''}"><small>第 ${i+1} 輪</small><b>index = ${i}</b><strong>5 − ${i} = ${5-i}</strong></div>`).join('')}</div><div class="la-actions">${button('index','走到下一輪')}${button('reset','回到第 1 輪')}</div>`+result('0、1、2、3、4：一共五個編號。沒有第六輪的 index = 5。');
        if(current==='scope')html=`<div class="la-actions">${button('scope','放在迴圈外（本課）',`data-value="out" aria-pressed="${!s.inside}"`)}${button('scope','換成放在迴圈內',`data-value="in" aria-pressed="${s.inside}"`)}</div><div class="la-scope"><b>當按鈕 A 被按下</b><div class="la-nest"><b>index 從 0 到 4</b><span>顯示數字 5 − index</span>${s.inside?'<em>清空畫面</em>':''}</div>${s.inside?'':'<em>清空畫面</em>'}</div><div class="la-flow">${Models.scope(s.inside).map(x=>`<span class="${x==='清空'?'la-clear':''}">${x}</span>`).join('')}</div>`+result(`「清空」共執行 ${s.inside?5:1} 次；${s.inside?'每一輪都會走到它。':'五輪都結束後才走到它。'}`);
        if(current==='sound')html=`<div class="la-actions">${button('sound','背景播放（最後長音）',`data-value="background" aria-pressed="${s.background}"`)}${button('sound','直到結束（每輪短音）',`data-value="wait" aria-pressed="${!s.background}"`)}</div><div class="la-timing"><div><b>聲音</b><span class="la-audio">開始播放 ━━━━━ 播完</span></div><div><b>下一塊</b><span class="la-next ${s.background?'':'la-delayed'}">${s.background?'聲音開始後就接著做':'等聲音播完再做'}</span></div></div>`+result(s.background?'音效播放時，程式可接著顯示 Go!。':'這一段程式先等待聲音結束，才執行下面積木。')+'<p class="la-note">圖示只比較先後與重疊，不代表實際秒數。</p>';
        if(current==='lamp')html=`<div class="la-actions">${button('remember','保留更新變數（本課）',`data-value="yes" aria-pressed="${s.remember}"`)}${button('remember','試試忘了更新變數',`data-value="no" aria-pressed="${!s.remember}"`)}</div><div class="la-lamp ${s.lit?'la-lit':''}" aria-label="${s.lit?'燈亮':'燈暗'}">${s.lit?'亮':'暗'}</div>`+stats([['開關變數',s.lamp],['目前畫面',s.lit?'全亮':'空白']])+`<div class="la-actions">${button('clap','觸發一次大聲事件')}${button('reset','回到開機')}</div>`+result(s.trace,s.lit)+'<p class="la-note">按鈕代表收到一次大聲事件，不是聲音辨識器。門檻 180 不是分貝，也不是只辨識拍手。變數在如果分支改成 1，不會因此再執行同一串的否則。</p>';
        if(current==='modulo'){
            const r=Models.remainder(s.count),icon=r.remainder===1?'♡ 小愛心':r.remainder===2?'♥ 大愛心':'空白';
            html=`<div class="la-actions">${button('countMode','總次數改變 1（本課）',`data-value="change" aria-pressed="${!s.setOne}"`)}${button('countMode','換成總次數設為 1',`data-value="set" aria-pressed="${s.setOne}"`)}</div>`+stats([['觸發總次數',s.count],['完整的三個一組',r.groups],['剩下的餘數',r.remainder]])+`<div class="la-groups">${Array.from({length:Math.max(1,Math.ceil(s.count/3))},(_,g)=>`<div class="${g<r.groups?'la-full':'la-left'}">${Array.from({length:3},(_,i)=>`<span class="${g*3+i<s.count?'la-dot-on':''}">●</span>`).join('')}</div>`).join('')}</div><div class="la-formula">${s.count} = 3 × ${r.groups} + <b>${r.remainder}</b></div><div class="la-actions">${button('loud','完成一次大聲事件',s.count>=12?'disabled':'')}${button('reset','重新演練')}</div>`+result(s.count===0?'開機先清空；還沒執行大聲事件。':`先加次數 → 算餘數 ${r.remainder} → ${icon} → 暫停 1000 毫秒。`)+`<p class="la-note">每次按鈕代表一個事件已完成。總次數不歸零；若每次設成 1，就一直是小愛心。</p>`;
        }
        if(current==='gates')html=`<div class="la-actions">${[180,181].map(v=>button('level',`音量 ${v}`,`data-value="${v}" aria-pressed="${s.level===v}"`)).join('')}${button('round','逐次看同一輪的四次嘗試')}</div><div class="la-gates"><span>無限迴圈</span> → <span>重複 4 次</span> → <span class="${s.level>180?'la-pass':'la-wait'}">${s.level} > 180：${s.level>180?'成立':'不成立'}</span> → <span>位置有亮才移動</span></div><div class="la-attempts">${s.events.length?s.events.map((e,i)=>`<div><b>第 ${i+1} 次${e.kind==='quiet'?'':` · (${[2,2,4,0][i]}, ${[3,3,0,4][i]})`}</b><span>${e.kind==='quiet'?'音量沒通過，不抽位置、不移動':e.kind==='empty'?'這格已熄滅，不移動':e.kind==='out'?'最上排熄滅，移出畫面':'熄滅原點，點亮上方（該格原本已亮）'}</span></div>`).join(''):'先按上方按鈕看一輪。'}</div>`+result(s.events.length?`原本 25 顆亮，這輪後 ${s.remaining} 顆亮；不是四次都成功，也不保證亮點數不變。`:'這裡固定示範四個抽樣位置，包含重複位置，方便逐次追蹤。');
        if(current==='coordinates'){
            const m=Models.move(s.x,s.y),displayY=s.moved?m.nextY:s.y;
            html=`<div class="la-coordinate-layout"><div><p>x → 往右增加；y ↓ 往下增加</p><div class="la-led-grid">${Array.from({length:25},(_,i)=>{const x=i%5,y=Math.floor(i/5);return button('point',`${x},${y}`,`data-value="${x},${y}" aria-label="選擇座標 (${x}, ${y})" aria-pressed="${x===s.x&&y===displayY}"`);}).join('')}</div><small>點一格，選擇原本亮點的位置。</small></div><div class="la-formula">(${s.x}, ${s.y})<br>↑ 往上：y − 1<br>(${s.x}, ${m.nextY})</div></div><div class="la-actions">${button('move','執行：先熄滅原點，再點亮上方')}</div>`+result(s.moved?(m.out?'新 y = −1，超出範圍；原點已熄滅，亮點離開畫面。':`x 還是 ${s.x}；y 從 ${s.y} 變成 ${m.nextY}。`):'先選 (2, 3)，再試最上排 (2, 0)。',!s.moved||!m.out);
        }
        if(current==='log'){
            const columns=['Boy','Girl','Teacher'],map={A:'Boy',B:'Girl',Logo:'Teacher'},totals=columns.map(c=>s.events.filter(e=>map[e]===c).length);
            html=`<div class="la-actions">${['A','B','Logo'].map(e=>button('record',`${e}：記錄 ${map[e]} = 1`,`data-value="${e}" ${s.events.length>=12?'disabled':''}`)).join('')}${button('delete','A+B：清除這份練習資料')}</div><div class="la-table-wrap"><table class="la-table"><caption>事件紀錄：每次增加一列（最多示範 12 筆）</caption><thead><tr><th>筆數</th>${columns.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${s.events.length?s.events.map((e,i)=>`<tr><th>${i+1}</th>${columns.map(c=>`<td>${map[e]===c?'1':'—'}</td>`).join('')}</tr>`).join(''):'<tr><td colspan="4">尚無紀錄</td></tr>'}</tbody></table></div>`+stats(columns.map((c,i)=>[c+' 合計',totals[i]]))+result(`已新增 ${s.events.length} 列；下方合計是教具另外加總，原程式沒有直接記錄這個總數。`);
        }
        if(current==='mode'){
            if(s.mode===1&&!s.snapshot)s.sampled=s.heading;
            html=`<div class="la-actions">${button('modeA','按 A：模式設為 1')}${button('reading','在迴圈持續讀取（本課）',`data-value="loop" aria-pressed="${!s.snapshot}"`)}${button('reading','試試只讀一次',`data-value="once" aria-pressed="${s.snapshot}"`)}${button('reset','回到開機')}</div>`+range('heading','實際朝向',0,359,s.heading)+stats([['模式',s.mode],['方位變數',s.sampled===null?'0（初值）':s.sampled+'°'],['畫面',s.mode===1?(compassLetter(s.sampled)||'空白'):'尚未啟動']])+result(s.mode===0?'先按 A。模式 0 時，就算轉動板子也不進入羅盤分支。':s.snapshot?'已保存一次讀值；繼續拖動，變數不會自動更新。':'模式是 1；每輪重新讀取，方位才會跟著朝向改變。');
        }
        if(current==='distance'){
            const d=Models.distance(s.heading,s.target);
            html=range('heading','目前朝向',0,359,s.heading)+range('target','寶物方向',0,360,s.target)+`<div class="la-actions">${[[71,90],[109,90],[110,90],[359,0]].map(([h,t])=>button('distance',`${h}° 對 ${t}°`,`data-value="${h},${t}"`)).join('')}</div>`+stats([['先相減',`${s.heading} − ${s.target} = ${d.signed}`],['取絕對值',d.absolute],['和 20 比較',`${d.absolute} < 20`]])+result(d.found?'✓ 小於 20：找到，出現設為 1。':'✕ 沒有小於 20：未找到，出現設為 0。',d.found)+'<p class="la-note">這裡忠實使用教材的線性相減。跨 0° 的最短角距，是另一個可討論的改良題。</p>';
        }
        if(current==='treasure')html=`<div class="la-actions">${button('huntB','按 B：開始／換寶物')}${button('align','轉到寶物方向，讀取一次')}${button('logo','觸碰 Logo')}${button('huntA','按 A：切回羅盤')}${button('reset','回到開機')}</div>`+stats([['模式',s.mode],['出現旗標',s.found],['累積分數',s.score],['朝向／寶物',`${s.heading}°／${s.target}°`]])+`<div class="la-gates"><span>模式 2 的迴圈：讀方向、更新出現</span><span>Logo 事件：只檢查出現 = 1 才加分</span></div>`+result(s.trace)+'<p class="la-note">依序試：B → 對準 → Logo → 再碰 Logo。再試：B → 對準 → A → Logo。此處固定依序抽 90°、180°、270°，方便追蹤；實際程式是隨機 0～360°，也可能抽到相同方向。每按一次代表一個邏輯步驟，不模擬同時事件。</p>';
        // 拖動範圍時保留原 input 節點與焦點，確保能連續拖動及使用鍵盤。
        if(!rebuild&&(current==='distance'||current==='mode')){
            const old=$('laActivity'),temp=document.createElement('div');temp.innerHTML=html;
            old.querySelectorAll('.la-range').forEach(label=>{const field=label.querySelector('input').dataset.field;label.querySelector('output').textContent=s[field]+'°';});
            for(const selector of ['.la-stats','.la-result'])old.querySelector(selector).replaceWith(temp.querySelector(selector));
        }else $('laActivity').innerHTML=html;
    }
    root.LearningAids={show(courseId,step){
        const ids=plan[courseId]?.[step]||[];if(!entry)init();entry.hidden=!ids.length;if(dialog.open)dialog.close();
        entry.innerHTML='<span class="la-kicker">概念補給 · 卡住時先試一試</span>'+ids.map(id=>`<button type="button" class="button" data-topic="${id}">${topics[id].title}</button>`).join('');
    }};
})(typeof window==='undefined'?globalThis:window);
