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
        redMotion:{answer:'靜止時的強度約是 1000 mg。絕對值把偏高和偏低都換成差距。只有「狀態」等於「停止」時才比較，而且差距必須大於 100 才出局。'},
        bombTransfer:{answer:'傳送端送出剩餘次數後改成 −1。接收端把收到的數字存進自己的剩餘次數，再繼續倒數。'},
        catchCenter:{answer:'五欄的中間是第 3 欄，x 座標從 0 起算，所以中央是 x＝2。'},
        catchSpeed:{answer:'「縮短時間」記的是少等多久。這個數值越大，500 減掉它後就越小。'},
        tugRounding:{answer:'繩索保存小數位置，四捨五入用來選最接近的 LED 欄位。'},
        potatoLoop:{answer:"每輪先判斷次數是否大於 0。成立才執行減 1 和暫停。最後一輪會照常暫停一秒，下一次檢查到 0 就離開迴圈。"},
        elapsedTime:{answer:"A 記下起點，B 記下當下。相減後才是這一局經過的時間。"},
        timeError:{answer:"分數只看離 7000 毫秒多遠。取絕對值後，早按和晚按相同時間會同分。"},
        coinBoolean:{answer:"用在需要隨機做二選一，而且兩邊機會相同的情境，例如決定人頭或背面、隨機選先手。若要判斷是否按下按鈕，要讀取按鈕狀態。若有三種結果，改用隨機取數。"},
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
        '14potato':{2:['potatoLoop'],3:['potatoLoop']},
        '15tug':{3:['tugRounding']},
        '16catch':{3:['catchCenter'],5:['catchSpeed']},
        '17bomb':{4:['bombTransfer'],5:['bombTransfer']},
        '20lights':{7:['redMotion'],8:['redMotion']},
        '13time':{2:['elapsedTime'],3:['timeError']},
        '12coin':{2:['coinBoolean'],3:['coinBoolean']},
        '11':{1:['mode'],2:['mode'],3:['mode'],7:['mode']},
        '12':{1:['treasure'],2:['treasure'],3:['treasure'],4:['distance'],5:['distance','treasure'],6:['treasure'],7:['treasure'],8:['treasure'],9:['distance','treasure']}
    };
    root.LearningModels=Models;root.LearningAidPlan=plan;root.LearningAidTopics=topics;
})(typeof window==='undefined'?globalThis:window);
