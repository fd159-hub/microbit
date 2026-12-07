(function(root){
    'use strict';
    // 固定情境、逐幕揭露；每次前進只執行一個概念動作，不模擬硬體時間。
    const make=(kind,caption,action,data={})=>({kind,caption,action,...data});
    function build(topic,options={}){
        const f=(caption,action,data={})=>make(topic,caption,action,data);
        if(topic==='coinBoolean')return [
            f('布林值只有兩種：真或假。隨機布林值每次抽一種，機會各半。','看抽到真',{result:null}),
            f('抽到真，執行「如果」裡的積木。','再擲一次',{result:true}),
            f('又抽到真也可以。每一擲都重新抽，結果不必輪流。','看抽到假',{result:true}),
            f('抽到假，執行「否則」裡的積木。','什麼時候用？',{result:false}),
            f('兩種結果、機會各半，可以用隨機布林值。猜拳有三種結果，用隨機取數 1 到 3。','回到 MakeCode',{compare:true})
        ];
        if(topic==='count')return [f('先按 A，讓倒數開始。','按 A',{index:null}),...Array.from({length:5},(_,i)=>f(`第 ${i+1} 輪：index 是 ${i}。`,i===4?'數一數跑了幾輪':'再跑一輪',{index:i,value:5-i})),f('從 0 到 4，一共跑了 5 輪。','回到 MakeCode',{index:4,value:1,summary:true})];
        if(topic==='lamp')return [
            f('開關是 0，現在燈是暗的。','拍一下',{memory:0,lit:false}),
            f('燈亮起，也把開關記成 1。','再拍一下',{memory:1,lit:true}),
            f('這次看到 1，走熄燈那一邊。','再拍一下',{memory:0,lit:false}),
            f('又從 0 變 1，亮暗交替。','試試忘了更新變數',{memory:1,lit:true}),
            f('現在拿掉「開關設為 1」。','拍一下',{memory:0,lit:false,experiment:true}),
            f('燈亮了，開關卻還是 0。','再拍一下',{memory:0,lit:true,experiment:true}),
            f('又看到 0，所以還是走亮燈。','回到 MakeCode',{memory:0,lit:true,experiment:true})
        ];
        if(topic==='modulo')return [f('先把每 3 次圍成一組。','拍第 1 下',{count:0}),...Array.from({length:4},(_,i)=>f(['剩 1 個，顯示小愛心。','剩 2 個，顯示大愛心。','3 個剛好一組，剩下 0 個。','總數是 4，剩下又回到 1 個。'][i],i===3?'回到 MakeCode':`拍第 ${i+2} 下`,{count:i+1}))];
        if(topic==='scope')return [
            f('清空放在迴圈外，先跑裡面的五輪。','跑完五輪',{inside:false,phase:'loop',value:null,clears:0}),
            f('5、4、3、2、1 都顯示完了。','走到外面的清空',{inside:false,phase:'loop',value:1,clears:0}),
            f('離開迴圈，才清空 1 次。','換成放在迴圈內',{inside:false,phase:'clear',value:null,clears:1}),
            f('這次把清空搬進迴圈。','跑第 1 輪',{inside:true,phase:'ready',value:null,clears:0}),
            f('第 1 輪：顯示 5，接著清空。','跑第 2 輪',{inside:true,phase:'clear',value:null,clears:1}),
            f('第 2 輪又清空，後面每輪也一樣。','跑完剩下三輪',{inside:true,phase:'clear',value:null,clears:2}),
            f('放在裡面清 5 次；放外面清 1 次。','回到 MakeCode',{inside:true,phase:'clear',value:null,clears:5})
        ];
        if(topic==='sound')return [
            f('先看「直到結束」。','播放短音',{background:false,phase:0}),
            f('聲音還在播，下一塊先等待。','讓短音播完',{background:false,phase:1}),
            f('播完了，才顯示數字。','再看背景播放',{background:false,phase:2}),
            f('換成「背景播放」。','播放長音',{background:true,phase:0}),
            f('聲音還在播，已經接著顯示 Go!。','回到 MakeCode',{background:true,phase:1})
        ];
        if(topic==='gates'){
            const cells=Array(25).fill(true),frames=[f('音量剛好 180，能通過嗎？','檢查大於 180',{level:180,cells:[...cells],sound:null,point:null}),f('180 沒有大於 180，先停在這裡。','把音量換成 181',{level:180,cells:[...cells],sound:false,point:null}),f('181 通過音量關，開始四次嘗試。','試第 1 次',{level:181,cells:[...cells],sound:true,point:null})];
            [[2,3],[2,3],[4,0],[0,4]].forEach(([x,y],i)=>{const on=cells[y*5+x];if(on){cells[y*5+x]=false;if(y>0)cells[(y-1)*5+x]=true;}frames.push(f(['第 1 次：有亮，往上移一格。','第 2 次：又抽同一格，已經沒亮。','第 3 次：最上排的亮點移出畫面。','第 4 次：有亮；四次不保證全成功。'][i],i===3?'回到 MakeCode':`試第 ${i+2} 次`,{level:181,cells:[...cells],sound:true,point:on,x,y,attempt:i+1}));});return frames;
        }
        if(topic==='coordinates')return [f('亮點在 (2, 3)。先看它的位置。','往上移一格',{x:2,y:3}),f('x 沒變；y 從 3 變成 2。','再看最上排',{x:2,y:2,fromY:3}),f('現在亮點在最上排，y 是 0。','再往上移一格',{x:2,y:0}),f('0 − 1 = −1，亮點離開畫面。','回到 MakeCode',{x:2,y:-1,fromY:0})];
        if(topic==='log')return [f('先只看 Boy 這一欄。','按 A',{rows:0}),f('按一次 A，新增一列 1。','再按 A',{rows:1}),f('第二次，又新增一列 1。','第三次按 A',{rows:2}),f('三次是三列 1，不是一格 3。','把三列加起來',{rows:3}),f('1 + 1 + 1 = 3，這才是合計。','回到 MakeCode',{rows:3,total:true})];
        if(topic==='mode')return [f('還沒按 A，模式是 0。','先轉向東方',{mode:0,heading:0,sample:null}),f('板子轉了，羅盤分支還沒啟動。','按 A',{mode:0,heading:90,sample:null}),f('模式變 1，開始讀取方位。','轉向南方',{mode:1,heading:90,sample:90}),f('每輪重讀，方位也跟著變 180°。','試試只讀一次',{mode:1,heading:180,sample:180}),f('這次只存一次 90°。','把板子轉向南方',{mode:1,heading:90,sample:90,once:true}),f('板子已轉向 180°，記錄仍是 90°。','回到 MakeCode',{mode:1,heading:180,sample:90,once:true})];
        if(topic==='distance')return [f('寶物固定在 90°，先往左找。','轉到 71°',{heading:90,target:90,phase:'ready'}),f('先相減：71 − 90 = −19。','把負號拿掉',{heading:71,target:90,phase:'signed'}),f('絕對值是 19，小於 20，找到！','換到右邊的 109°',{heading:71,target:90,phase:'absolute'}),f('109 − 90 = 19，也一樣找到。','試試 110°',{heading:109,target:90,phase:'absolute'}),f('差 20°，沒有小於 20，還沒找到。','回到 MakeCode',{heading:110,target:90,phase:'absolute'})];
        if(topic==='treasure')return [f('先按 B，開始抓寶。','按 B',{found:0,score:0,started:false}),f('有目標了，還沒對準。','轉向寶物',{found:0,score:0,started:true,target:90}),f('找到！可以抓，但還沒加分。','碰 Logo',{found:1,score:0,started:true,target:90}),f('抓到才加 1 分，再換下一個寶物。','再碰一次 Logo',{found:0,score:1,started:true,target:180,grabbed:true}),f('還沒找到下一個，不會再加分。','再按 B 換寶物',{found:0,score:1,started:true,target:180}),f('目標換了，分數仍保留 1。','回到 MakeCode',{found:0,score:1,started:true,target:270})];
        if(topic==='compassAnd'){
            const d=options.direction==='south'?{name:'南',low:175,high:185,center:180,letter:'S'}:{name:'東',low:85,high:95,center:90,letter:'E'};
            return [f(`${d.name}方接受 ${d.low}°～${d.high}° 這一段。`,`先試 ${d.low-1}°`,{...d,angle:d.center,a:null,b:null}),f(`${d.low-1}° 太小，第一關沒通過。`,`試 ${d.center}°`,{...d,angle:d.low-1,a:false,b:null}),f(`${d.center}° 通過「至少 ${d.low}°」。`,'再檢查第二關',{...d,angle:d.center,a:true,b:null}),f(`也不超過 ${d.high}°，兩關都過。`,`換成 ${d.high+1}°`,{...d,angle:d.center,a:true,b:true}),f(`${d.high+1}° 太大，第二關擋下。`,`試邊界 ${d.low}°`,{...d,angle:d.high+1,a:true,b:false}),f(`${d.low}° 也包含在範圍內。`,`再試 ${d.high}°`,{...d,angle:d.low,a:true,b:true}),f('「且」：兩個條件都要成立。','回到 MakeCode',{...d,angle:d.high,a:true,b:true})];
        }
        if(topic==='compassOr')return [f('北方的 359°，再轉一度到哪裡？','轉過 0°',{angle:359,a:null,b:null}),f('回到 0°，仍然在北方附近。','先看 357°',{angle:0,a:null,b:null}),f('357° 走「355° 以上」這條路。','再看 3°',{angle:357,a:true,b:false}),f('3° 走「5° 以下」另一條路。','試試 180°',{angle:3,a:false,b:true}),f('180° 兩條路都沒通過。','看重點',{angle:180,a:false,b:false}),f('「或」：任一條路通過就算北方。','回到 MakeCode',{angle:0,a:false,b:true})];
        throw Error('Unknown focused topic: '+topic);
    }
    root.FocusScenes={build};
})(typeof window==='undefined'?globalThis:window);
