(function(root){
    'use strict';
    const query=new URLSearchParams(location.search),active=!!root.TEACHER_CONFIG?.hosted&&root.TEACHER_CONFIG.page==='lesson';
    if(!active){root.TeacherLesson={active:false};return;}
    // Apps Script 舊頁可能仍含上一版內嵌 CSS；與本版工具一起載入相符的外觀。
    const teacherStyle=document.createElement('link');teacherStyle.rel='stylesheet';teacherStyle.href='https://fd159-hub.github.io/microbit/teacher-mode.css?v=header-20261204-3';document.head.append(teacherStyle);
    const term=root.TEACHER_CONFIG.term||'上',year=Number(root.TEACHER_CONFIG.year),classId=root.TEACHER_CONFIG.classId,valid=TeacherCatalog.validScope(year,classId,term)&&TeacherCatalog.courses.some(c=>c.id===root.TEACHER_CONFIG.courseId&&c.year===year&&c.term===term);
    let bridge=null,record=null,ready=false,applying=false,generation=0,savedGeneration=0,timer=null,writing=null,failed=false;
    let status,saveButton,reloadButton,workspace,demoStatus,demoButton,demoStarted=false,tools,scopeBadge;
    function updateToolState(){
        const error=!!status?.classList.contains('error')||!!demoStatus?.classList.contains('error');
        if(tools)tools.classList.toggle('has-error',error);
        if(scopeBadge){scopeBadge.classList.toggle('error',error);scopeBadge.title=status.textContent;scopeBadge.setAttribute('aria-label',`${year}${term} ${classId}班：${status.textContent}${error?'；請開啟課堂工具查看':''}`);}
        // 異常以浮動選單提示，不重新插入占高的橫列。
        if(error&&tools)tools.open=true;
    }
    async function prepareDemo(force=false){
        if(!ready||!record||!bridge?.isEditorReady()||(!force&&demoStarted))return;
        demoStarted=true;demoButton.disabled=true;demoStatus.classList.remove('error');demoStatus.textContent='正在建立已完成步驟的積木…';updateToolState();
        try{const count=record.checked.length,project=TeacherSnapshots.project(bridge.courseId,count,{year,term,classId});await bridge.importProject(project);demoStatus.textContent=`已載入完成第 ${count} 步的示範積木；原有專案保留。`;}
        catch(error){demoStatus.textContent=error.message;demoStatus.classList.add('error');}
        finally{demoButton.disabled=false;updateToolState();}
    }
    function say(text,error=false){if(status){status.textContent=text;status.classList.toggle('error',error);updateToolState();}}
    function lock(value){if(workspace)workspace.inert=value;const select=document.getElementById('courseSelect');if(select)select.disabled=value;}
    function onChange(snapshot){
        if(!ready||applying||!record)return;
        if(record.current===snapshot.current&&JSON.stringify(record.checked)===JSON.stringify(snapshot.checked))return;
        record={...record,current:snapshot.current,checked:[...snapshot.checked]};generation++;failed=false;say('有新進度，正在準備同步…');clearTimeout(timer);timer=setTimeout(()=>flush(),900);
    }
    async function flush(){
        clearTimeout(timer);
        if(!ready)return false;if(writing)return writing;
        writing=(async()=>{
            while(savedGeneration<generation){
                const target=generation,snapshot={...record,checked:[...record.checked]};say('正在儲存教師進度…');saveButton.disabled=true;
                try{const saved=await TeacherClient.save(snapshot);record={...record,revision:saved.revision,updatedAt:saved.updatedAt};savedGeneration=target;failed=false;say(`已同步 ${new Date(saved.updatedAt).toLocaleTimeString('zh-TW',{timeZone:'Asia/Taipei',hour12:false})}`);}
                catch(error){failed=true;say(error.message,true);reloadButton.hidden=error.code!=='CONFLICT';if(error.code==='SESSION'){ready=false;lock(true);}return false;}
                finally{saveButton.disabled=false;}
            }
            return !failed;
        })();try{return await writing;}finally{writing=null;}
    }
    async function load(){
        if(!valid){say('學年度或班級不正確，請返回教師專區重新選擇。',true);return;}
        if(!TeacherClient.loggedIn()){say('請先登入教師專區，再接續這一班的課程。',true);return;}
        ready=false;lock(true);say('正在讀取本班雲端進度…');
        try{const records=await TeacherClient.read(year,classId,term);record=TeacherCatalog.normalize(records.find(r=>r.courseId===bridge.courseId)||TeacherCatalog.empty(year,classId,bridge.courseId,term));applying=true;bridge.restore(record);applying=false;generation=0;savedGeneration=0;failed=false;ready=true;reloadButton.hidden=true;lock(false);say(record.updatedAt?'已載入本班雲端進度':'本班尚未開始這一課');prepareDemo();}
        catch(error){applying=false;say(error.message,true);}
    }
    async function navigate(url){if(await flush())location.href=urlForCourse(url);}
    function urlForCourse(file){const url=new URL(file,location.href);url.search=new URLSearchParams({teacher:'1',year:String(year),term,class:classId||''});return url.href;}
    function attach(api){
        const startup=document.getElementById('teacherStartup');if(startup)startup.remove();
        bridge=api;workspace=document.querySelector('.workspace');document.body.classList.add('teacher-mode');
        tools=document.createElement('details');tools.className='teacher-tools';
        const summary=document.createElement('summary');summary.className='button';summary.textContent='課堂工具';
        const panel=document.createElement('div');panel.className='teacher-tools-panel';panel.hidden=true;
        tools.addEventListener('toggle',()=>{panel.hidden=!tools.open;summary.setAttribute('aria-expanded',String(tools.open));});
        summary.setAttribute('aria-expanded','false');
        const scope=document.createElement('strong');scope.textContent=valid?`${year}${term} · ${classId} 班`:'教師模式';
        scopeBadge=document.createElement('button');scopeBadge.type='button';scopeBadge.className='teacher-scope-badge';scopeBadge.textContent=scope.textContent;scopeBadge.addEventListener('click',()=>{tools.open=!tools.open;});
        const identity=document.createElement('div');identity.className='teacher-header-identity';
        const brand=document.querySelector('header .brand');brand.querySelector('span').textContent='互動教室';brand.before(identity);identity.append(brand,scopeBadge);
        status=document.createElement('span');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
        const manage=document.createElement('a');manage.className='button';manage.textContent='班級進度';manage.target='_top';manage.href=TeacherClient.route('dashboard',{year:String(valid?year:115),term:valid?term:'上',class:valid?classId:'601'});
        manage.addEventListener('click',event=>{if(ready&&savedGeneration<generation){event.preventDefault();flush().then(ok=>{if(ok)say('已同步，請再按一次「班級進度」返回。');});}});
        const headerTeacher=document.querySelector('header a[href="teacher.html"]');if(headerTeacher){headerTeacher.href=manage.href;headerTeacher.target='_top';headerTeacher.textContent='教師進度';headerTeacher.addEventListener('click',event=>{if(ready&&savedGeneration<generation){event.preventDefault();flush().then(ok=>{if(ok)say('已同步，請再按一次「教師進度」返回。');});}});}
        saveButton=document.createElement('button');saveButton.className='button';saveButton.textContent='立即同步';saveButton.addEventListener('click',()=>{if(!ready)load();else flush();});
        reloadButton=document.createElement('button');reloadButton.className='button';reloadButton.textContent='重新載入雲端';reloadButton.hidden=true;reloadButton.title='捨棄本視窗尚未同步的修改，改用雲端最新進度';reloadButton.addEventListener('click',()=>load());
        const actions=document.createElement('div');actions.className='teacher-tool-actions';actions.append(saveButton,reloadButton,manage);
        demoStatus=document.createElement('span');demoStatus.setAttribute('role','status');demoStatus.textContent='等待 MakeCode 載入已完成步驟的積木…';
        demoButton=document.createElement('button');demoButton.className='button';demoButton.textContent='重建已完成積木';demoButton.addEventListener('click',()=>prepareDemo(true));
        const editorSaveStatus=document.getElementById('editorSaveStatus');
        const external=document.querySelector('header nav a[href^="https://makecode.microbit.org/"]');if(external)actions.append(external);
        const help=document.createElement('p');help.className='teacher-tool-help';help.textContent='若內嵌編輯器未顯示，可另開 MakeCode，再用 Windows「Win＋←／→」並排兩個視窗。';
        panel.append(scope,status,actions,demoStatus,demoButton,editorSaveStatus,help);tools.append(summary,panel);document.querySelector('header nav').append(tools);
        document.querySelector('.editor-toolbar').remove();document.querySelector('.editor-note')?.remove();
        document.addEventListener('click',event=>{if(tools.open&&!tools.contains(event.target)&&!scopeBadge.contains(event.target))tools.open=false;});
        tools.addEventListener('keydown',event=>{if(event.key==='Escape'){tools.open=false;summary.focus();}});
        // 實際量測頁首，將釋放的高度回到編輯器；視窗縮放或頁首換行也會重算。
        const fitWorkspace=()=>document.body.style.setProperty('--teacher-workspace-top',`${Math.ceil(workspace.getBoundingClientRect().top+root.scrollY)}px`);
        fitWorkspace();root.addEventListener('resize',fitWorkspace);
        if(root.ResizeObserver){const observer=new ResizeObserver(fitWorkspace);observer.observe(document.querySelector('body > header'));observer.observe(document.querySelector('.topline'));}
        document.getElementById('clearUsage').hidden=true;document.getElementById('resetGuide').hidden=true;
        document.getElementById('courseSelect').closest('label').hidden=true;
        const storageStatus=document.getElementById('storageStatus');storageStatus.textContent='教師教學進度保存在雲端；MakeCode 作品依本機班級分開保存。';
        const studentFooter=document.querySelector('footer');studentFooter.textContent='教師模式 · 教學進度跨電腦同步 · MakeCode 作品保存在目前瀏覽器';
        lock(true);load();
    }
    root.TeacherLesson={active,year,classId,onChange,attach,navigate,urlForCourse,editorReady:()=>prepareDemo(),projectKey:course=>`microbit-teacher-projects-${root.TEACHER_CONFIG.userId}-${year}-${classId}-${course}${term==='下'?'-lower':''}-v1`};
    root.addEventListener('beforeunload',event=>{if(savedGeneration<generation){event.preventDefault();event.returnValue='';}});
})(window);
