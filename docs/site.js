/* TapTada · standalone interaction for the public product page */
(() => {
'use strict';
const el=id=>document.getElementById(id);
const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const panel=el('panel'), stack=el('stack'),body=el('body'),screen=el('screen');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let zh = new URLSearchParams(location.search).get('lang')==='zh' || location.hash==='#zh';
const t=(en,cn)=>zh?cn:en;
const cards=[
 {key:'photo',tint:'#ffce6b',title:['turn a photo into a PDF?', '把照片变成一页 PDF？'],tag:['Photos · PDF','照片转文件'],name:['Photo to PDF','照片转 PDF'],intro:['Need to send a document? Turn one image into a single-page PDF with a white margin.','交材料时只有一张照片？把它放在留有白边的一页 PDF 里，直接下载。'],choices:[['Single page','单页']]},
 {key:'words',tint:'#f5afc6',title:['check your word count?', '看看这段话有多长？'],tag:['Writing · Count','写作 · 统计'],name:['Text counter','统计文字长度'],intro:['Check the length of a caption or a short bio. Edit this sample to see the count change.','正在写一段不能超字数的简介？试着改一改这段文字，看看写了多少字。'],choices:[['Characters','字符数'],['Words','单词数']]},
 {key:'mirror',tint:'#bba1ef',title:['flip a selfie back around?', '把镜像自拍翻回来？'],tag:['Photos · Flip','照片 · 翻转'],name:['Flip a photo','翻转照片'],intro:['Reverse a mirror image or turn a reflection upside down. Your original stays as it is.','自拍里的字怎么反了？左右翻一次就能读，原图会保留。也可以试试上下翻转。'],choices:[['Left to right','左右翻转'],['Top to bottom','上下翻转']]},
 {key:'format',tint:'#91d1f7',title:['make a JPEG from a PNG?', '把 PNG 换成 JPEG？'],tag:['Photos · Convert','照片 · 换格式'],name:['Change image format','切换图片格式'],intro:['Pick a file type for your photo. Transparent areas turn white in JPEG. PNG keeps them clear.','上传时被卡在格式要求？选一种格式保存副本。JPEG 会把透明区域填成白色，PNG 可保留透明背景。'],choices:[['JPEG','JPEG'],['PNG','PNG']]},
 {key:'size',tint:'#9edbbf',title:['size a photo for an avatar?', '把照片改成头像尺寸？'],tag:['Photos · Resize','照片 · 调尺寸'],name:['Resize to a square','调整为正方形'],intro:['Choose a square size. The photo stretches to fit, so a square source looks best.','选择边长，得到一张正方形图片。长方形图片会被拉伸，用正方形原图效果最好。'],choices:[['512 × 512','512 × 512'],['1024 × 1024','1024 × 1024']]}
];
const tour=[
 ['discover',['Find an idea','从一张卡片开始'],['Pick a topic and swipe through ideas. A card shows what you could do differently next time.','挑个感兴趣的方向，左右滑卡片。看见熟悉的麻烦，点开就能了解做法。']],
 ['community',['Search Community','在 Community 找经验'],['Need to share a link in class? Search the collection for a way to turn text into a QR code.','上课前想把网址发给在场的人？在精选用法里搜「文字转二维码」。']],
 ['ask',['Or ask Tada','也可以直接问 Tada'],['Describe the problem in your own words. Tada matches a card and asks where the content comes from.','用自己的话说出麻烦，Tada 从现有卡片里找做法，再问你是自己填链接，还是从照片里认字。']],
 ['trial',['Try it first','先看看效果'],['Here, a room number becomes a QR code. On supported cards, try the result before adding a shortcut.','用房间号试一试，马上能看到二维码。标有「可试用」的卡片可以先用一次。']],
 ['options',['Make it yours','换成你喜欢的做法'],['Check what the shortcut will do. Save the method for next time, without saving the text you just entered.','看看捷径会做什么，有多种做法还可以换。留在个人库的是所选做法，不含刚才输入的文字。']],
 ['library',['Come back to it','下次接着用'],['Find saved choices in your Library. For installable cards, complete the final step in Apple Shortcuts.','从个人库找回选好的做法。对于可添加的卡片，最后由你在苹果「快捷指令」中完成添加。']]
];
const faq=[
 [['Can I download the iPhone app?','在哪里下载 App？'],['TapTada 1.0 is in private testing. You can try the five web examples above and watch a recording of the iOS build here. There is no public download yet.','TapTada 1.0 正在内部体验阶段，尚未提供公开下载。可以先试试上面的五张网页卡片，或观看 iOS 版操作录像。']],
 [['What can I try in the app?','App 里有哪些用法？'],['The 1.0 catalog covers 170 use cases. For 26 of them, at least one option can be tried inside the app. You’ll also find shortcuts to add and guides to settings you control.','1.0 里有 170 种可查用法，其中 26 种至少有一种做法能在 App 里直接试。另有可添加的快捷指令和需要自己操作的设置指南。']],
 [['Does the website install a shortcut?','在网页上能直接安装快捷指令吗？'],['The web examples run in this tab. Downloading gives you the image or PDF you just made. The iPhone app handles shortcuts and guides you through any steps you need to complete yourself.','网页示例在当前标签页运行。下载的是刚刚制作的图片或 PDF。安装捷径和需要手动设置的步骤由 iPhone 版引导完成。']],
 [['What happens when I save a card?','收藏之后会存在哪里？'],['In the browser, saving keeps the card and its selected option until you reload or close this page. Photos and text are never added to the saved list. The iPhone app has its own local Library.','网页只在本次浏览中记住卡片和选项，刷新或关闭就会清空。收藏不会留存试用的图片和文字。iPhone 版有单独的本地个人库。']],
 [['Can I ask for any automation?','我可以让它做任意自动化吗？'],['The current app matches everyday requests to a curated collection. Options depend on the card. Some ideas are setup guides, and some need permissions or another app.','当前版本会从精选用法里匹配你的需求。每个用法可选的做法有所不同，部分需要手动设置、授权或安装相应 App。']],
 [['Where are the photos processed?','照片会传到哪里？'],['These examples run locally in your browser. The page does not upload your input or contact an AI service. Use non-sensitive sample files when trying out a demo.','这五种体验都在你的浏览器里处理。网页不上传输入，也不调用外部 AI。建议使用非敏感的示例文件。']]
];
const saved=new Map(),historyQueue=[];
let front=0,step=0,drag=null,dispose=()=>{},toastTimer;
function toast(s){
  const n=el('snack');n.textContent=s;n.classList.add('shown');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.remove('shown'),1650);
}
function status(){
  el('count').textContent=saved.size;
  el('undo').disabled=!historyQueue.length;
  const top=stack.querySelector('.p0:not(.leave)');
  if(top)top.classList.toggle('starred',saved.has(front));
  el('collection').setAttribute('aria-label',t('Saved cards, ','本次收藏 ')+saved.size);
}
function card(i,pos){
  const c=cards[i],b=document.createElement('button');
  b.style.setProperty('--tint',c.tint);
  b.className='paper p'+pos;b.type='button';b.dataset.index=i;
  b.setAttribute('aria-label',t('Try ','试用')+t(...c.name));
  if(pos){b.setAttribute('aria-hidden','true');b.tabIndex=-1;b.inert=true}
  b.innerHTML='<span class="cardMeta"><span>'+t('What if your iPhone could…','如果你的手机能……')+'</span><span>0'+(i+1)+' / 05</span></span>'+
   '<span class="cardTitle">'+t(...c.title)+'</span><img src="assets/'+c.key+'.png" alt="" draggable="false">'+
   '<span class="cardFoot"><span>'+t(...c.tag)+'</span><span class="openDot">'+icon('up')+'</span></span>'+
   '<span class="flag">'+icon('check')+'</span><span class="cardRip"></span>';
  b.onclick=()=>{if(b.classList.contains('p0')&&!b.classList.contains('leave')&&!b.block)trial(front)};
  b.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight',true)}};
  b.onpointerdown=e=>{
    if(drag||!b.classList.contains('p0')||!e.isPrimary||e.button!==0||b.classList.contains('leave'))return;
    if(b.getAnimations)b.getAnimations().filter(a=>a.transitionProperty==='transform').forEach(a=>a.finish());
    b.block=false;drag={b,id:e.pointerId,x:e.clientX,y:e.clientY,held:false};
    b.setPointerCapture(e.pointerId);
  };
  b.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id||drag.b!==b)return;
    const x=e.clientX-drag.x,y=e.clientY-drag.y;
    if(!drag.held&&(Math.abs(x)<8||Math.abs(x)<Math.abs(y)))return;
    drag.held=true;b.block=true;b.classList.add('drag');
    b.style.transform='translate('+x+'px,'+Math.min(Math.max(y*.32,-55),55)+'px) rotate('+(3+Math.max(-17,Math.min(17,x/10)))+'deg)';
    b.classList.toggle('starred',x>18||x>=0&&saved.has(front));
    b.style.setProperty('--rip',Math.min(100,Math.max(0,-x/b.clientWidth*330))+'%');
  };
  b.onpointerup=e=>end(e,true);b.onpointercancel=b.onlostpointercapture=e=>end(e,false);
  function end(e,allow){
    if(!drag||drag.b!==b||drag.id!==e.pointerId)return;
    const d=drag;drag=null;
    const x=e.clientX-d.x;
    b.classList.remove('drag');
    if(allow&&d.held&&Math.abs(x)>Math.min(91,b.clientWidth*.21)){move(x>0);return}
    b.style.removeProperty('transform');b.style.removeProperty('--rip');status();
    if(b.block)setTimeout(()=>{b.block=false},60);
  }
  return b;
}

function deck(){
  drag=null;stack.replaceChildren(...[0,1,2,3].map(p=>card((front+p)%cards.length,p)));status();
}
function move(keep,focus=false){
  if(drag||panel.open)return;
  const b=stack.querySelector('.p0:not(.leave)');if(!b)return;
  const existed=saved.has(front);
  historyQueue.push([front,keep&&!existed]);if(historyQueue.length>30)historyQueue.shift();
  if(keep&&!existed)saved.set(front,0);
  b.classList.add('leave');b.inert=true;b.tabIndex=-1;b.setAttribute('aria-hidden','true');
  b.classList.toggle('starred',keep);b.style.setProperty('--rip',keep?'0%':'100%');
  b.style.transform='translate('+(keep?1:-1)*Math.min(b.clientWidth*1.65,670)+'px,40px) rotate('+(keep?26:-24)+'deg)';b.style.opacity='0';
  setTimeout(()=>b.remove(),reduced.matches?1:420);
  front=(front+1)%cards.length;
  for(let p=1;p<=3;p++){
    const n=stack.querySelector('.p'+p);n.classList.replace('p'+p,'p'+(p-1));
    if(p===1){n.inert=false;n.tabIndex=0;n.removeAttribute('aria-hidden');if(focus)n.focus({preventScroll:true})}
  }
  stack.append(card((front+3)%cards.length,3));status();
  el('announce').textContent=t('Next card. ','下一张，')+t(...cards[front].name);
  if(keep)toast(t('Saved for this visit','已加入本次收藏'));
}
el('skip').onclick=()=>move(false);el('save').onclick=()=>move(true);
el('undo').onclick=()=>{
  if(!historyQueue.length||drag)return;
  const [i,added]=historyQueue.pop();if(added)saved.delete(i);front=i;deck();
  el('announce').textContent=t('Restored ','已撤销，当前为')+t(...cards[i].name);
};
el('try').onclick=()=>trial(front);
function openPanel(eyebrow,title,html,cls=''){
  dispose();dispose=()=>{};el('snack').classList.remove('shown');
  panel.className=cls;el('eyebrow').textContent=eyebrow;
  body.innerHTML=cls==='film'?html:'<h2 id="panelTitle">'+title+'</h2>'+html;
  if(!panel.open){document.body.classList.add('locked');panel.showModal()}
  el('exit').focus({preventScroll:true});panel.querySelector('.sheet').scrollTop=0;
}
function close(){if(panel.open)panel.close()}
el('exit').onclick=close;panel.onclick=e=>{if(e.target===panel)close()};
panel.addEventListener('close',()=>{if(panel.open)return;dispose();dispose=()=>{};body.replaceChildren();document.body.classList.remove('locked')});
function trial(i,fromLibrary=false){
  const c=cards[i];let choice=saved.get(i)??0;
  openPanel(t('Web example','网页体验')+'   /   '+t(...c.tag),t(...c.name),'<p>'+t(...c.intro)+'</p><div id="example"></div><div class="tools">'+
    (c.key==='words'?'':'<button class="pill" id="getFile" disabled>'+t('Preparing…','正在处理…')+'</button>')+
    '<button class="pill '+(c.key==='words'?'':'bordered')+'" id="keep"></button></div>'+
    (fromLibrary?'<button class="textButton" id="backToList">'+icon('back')+t('Back to saved','返回收藏')+'</button>':'')+
    '<p class="fine">'+t('Saves your choice in this tab until reload. Your input stays out of the saved list.','收藏仅在本次浏览有效，只记住做法，不保留图片或文字。')+'</p>');
  const example=window.pocketExamples.showTool(c,()=>choice,t);
  dispose=example.stop;
  function update(){
    const selected=saved.get(i)===choice;
    el('keep').innerHTML=icon('heart')+(selected?t('Saved','已收藏'):saved.has(i)?t('Update choice','更新选择'):t('Save','收藏'));
    el('keep').setAttribute('aria-pressed',selected);status();
  }
  all('[data-choice]',body).forEach(b=>b.onclick=()=>{choice=Number(b.dataset.choice);example.draw();update()});
  el('keep').onclick=()=>{
    if(saved.get(i)===choice)saved.delete(i);else saved.set(i,choice);
    historyQueue.length=0;update();
  };
  if(fromLibrary)el('backToList').onclick=collection;
  update();
}
function collection(){
  const rows=Array.from(saved,([i,v])=>{
    const c=cards[i];
    return '<div class="itemRow"><button data-open="'+i+'"><img src="assets/'+c.key+'.png" style="background:'+c.tint+'" alt=""><span>'+t(...c.name)+'<br><small class="fine">'+t(...c.choices[v])+'</small></span></button>'+
        '<button data-remove="'+i+'" aria-label="'+t('Remove ','移除')+t(...c.name)+'">'+icon('close')+'</button></div>';
  }).join('');
  openPanel(t('This visit only','仅本次浏览'),t('Saved tricks','我的收藏'),rows?'<p>'+t('Tap a card to try it again. Reloading the page clears this list.','点卡片就能再试一次。刷新页面会清空这里的收藏。')+'</p>'+rows:
    '<div class="empty">'+t('Swipe right on any card you want to keep, or save a choice after trying it.','右滑收藏你喜欢的卡片，也可以在试用后保存喜欢的做法。')+'</div><button class="pill" id="browse">'+t('Explore cards','去看卡片')+icon('go')+'</button>');
  all('[data-open]',body).forEach(b=>b.onclick=()=>trial(Number(b.dataset.open),true));
  all('[data-remove]',body).forEach(b=>b.onclick=()=>{historyQueue.length=0;saved.delete(Number(b.dataset.remove));status();collection()});
  if(el('browse'))el('browse').onclick=()=>{close();el('discover').scrollIntoView({block:'center'})};
}
el('collection').onclick=collection;
function film(){
  const beats=[
    [0,['Search for “text to QR”','搜索「文字转二维码」'],['A use case is enough. You don’t need an action name.','从用途开始，不用先知道动作名称。']],
    [9.1,['Try it with a room number','输入一段示例文字'],['Try a simple sign for a shared studio.','试着给工作室做一张指路牌。']],
    [16.42,['Check the QR code','查看生成的二维码'],['Scan the example to read “TapTada Studio · Room 203”.','扫描示例可读到 TapTada Studio · Room 203。']],
    [20.75,['Review and save','核对并确认保存'],['Save the method, without keeping your message.','留下做法，刚才的文字不会保存。']],
    [26.4,['Reopen your Library','从个人库找回'],['The method is in TapTada. Adding it to Shortcuts is a separate choice.','做法已留在 TapTada。添加到系统快捷指令还需单独确认。']]
  ];
  openPanel(t('iOS Simulator · MVP 1.0 (1280)','iOS 模拟器 · 1.0（1280）'),'',
    '<main><video controls muted autoplay playsinline aria-label="'+t('Silent recording of the iPhone app','iPhone 应用无声录屏')+'" src="media/walkthrough.mp4" poster="media/discover.webp"></video>'+
    '<div class="subtitles"><h2 id="panelTitle">'+t('A room number you can scan','给工作室做一张二维码')+'</h2><p>'+t('28 seconds in the iOS app. Try scanning the code when it appears.','28 秒操作实录。看到二维码时，试试拿手机扫一扫。')+'</p>'+
    beats.map(([time,title],i)=>'<button class="step" data-time="'+time+'"><i>'+(i+1)+'</i><span><strong>'+t(...title)+'</strong></span>'+icon('play')+'</button>').join('')+
    '<p class="note" id="cue" role="status"></p></div></main>','film');
  const v=body.querySelector('video'),markers=all('[data-time]',body);
  markers.forEach(b=>b.onclick=()=>{v.currentTime=Number(b.dataset.time);v.play().catch(()=>{})});
  const sync=()=>{
    const k=beats.filter(([s])=>s<=v.currentTime).length-1;
    markers.forEach((b,i)=>b.setAttribute('aria-pressed',k===i));
    el('cue').textContent=t(...beats[Math.max(0,k)][2]);
  };
  sync();v.ontimeupdate=sync;v.onseeked=sync;v.onloadeddata=sync;
  dispose=()=>{v.pause();v.ontimeupdate=v.onseeked=v.onloadeddata=null;v.removeAttribute('src');v.load()};
}
function story(){
  openPanel(t('Project notes','项目简介'),t('How an idea becomes a shortcut','把一个想法变成顺手的用法'),
    '<p>'+t('We started with ShortCraft, a conversational prototype. It explored whether an agent could turn the steps people described into reusable iPhone shortcuts.','我们最初做了一个叫 ShortCraft 的对话原型，探索如何让智能体把用户描述的步骤变成可复用的 iPhone 快捷指令。')+'</p>'+
    '<h3>'+t('The hard part came earlier.','难点其实更早就出现了。')+'</h3><p>'+
    t('It’s hard to ask for a shortcut when you don’t know what your phone can do. In TapTada, you can browse ideas or describe a problem in your own words.','如果连手机能做什么都不知道，就很难说清想要哪条捷径。所以在 TapTada 里，你可以先看别人的用法，也可以直接说出麻烦。')+'</p>'+
    '<div class="program">'+t('Find','发现')+icon('go')+t('Choose','选择')+icon('go')+t('Keep','留作下次')+'</div>'+
    '<h3>'+t('You get the final say.','最后一步，交给你。')+'</h3><p>'+
    t('The 1.0 app looks for relevant cards locally. You can explore the available versions, check what will happen, and decide whether to add a shortcut in Apple’s app.','1.0 版在设备上查找有关的卡片。你可以看清会发生什么，选择已有做法，再决定是否前往苹果「快捷指令」完成添加。')+'</p>'+
    '<button class="pill" id="storyFilm">'+icon('play')+t('See the app','观看实际操作')+'</button>');
  el('storyFilm').onclick=film;
}
function privacy(){
  openPanel(t('Website only','适用于本网页'),t('What stays on your device','当你试用这些卡片时'),
    '<p>'+t('The five web examples process selected images and text inside this tab. They do not send your inputs to a server. Downloads are files you choose to keep on your device.','五个网页示例都在本标签页处理选中的图片和文字，不会把输入发送到服务器。主动下载的文件由你的设备保存。')+'</p>'+
    '<p>'+t('Favorites here are held in memory. Reloading or closing this page clears them. They do not sync with the iPhone app.','收藏只在本页内存里保留，刷新或关闭网页后清空，不会与 iPhone 版同步。')+'</p>'+
    '<p>'+t('This page does not use tracking cookies, third-party fonts loaded over the web, or analytics scripts. If the site is hosted online, the host may receive ordinary web requests.','页面没有跟踪 Cookie、远程字体或分析脚本。若站点通过网络访问，托管服务仍可能收到常规访问请求。')+'</p>');
}
all('[data-show]').forEach(b=>b.onclick=()=>({film,story,privacy})[b.dataset.show]());
function selectStep(i){
  step=i;
  el('digest').innerHTML='<strong>'+t(...tour[i][1])+'</strong><p>'+t(...tour[i][2])+'</p>';
  screen.src='media/'+tour[i][0]+'.webp';screen.alt=t('iOS Simulator. ','iOS 模拟器画面。')+t(...tour[i][1]);
  all('#stages button').forEach((b,index)=>{b.setAttribute('aria-pressed',i===index);b.querySelector('span>span').hidden=i!==index});
}
document.querySelector('.walkArrow.next').onclick=()=>selectStep((step+1)%tour.length);
document.querySelector('.walkArrow.prev').onclick=()=>selectStep((step+tour.length-1)%tour.length);
function menu(open){
  el('navigation').classList.toggle('open',open);el('hamburger').setAttribute('aria-expanded',open);
}
el('hamburger').onclick=()=>menu(el('hamburger').getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!e.target.closest('#hamburger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&el('navigation').classList.contains('open')){menu(false);el('hamburger').focus()}});
const local=all('[data-zh]').map(n=>[n,n.textContent,n.dataset.zh]);
const labels=all('[data-label]').map(n=>[n,n.getAttribute('aria-label'),n.dataset.label]);
function render(){
  document.documentElement.lang=t('en','zh-CN');
  document.title=t('TapTada · Same phone. New tricks.','TapTada · 还是这台手机，多了新本事。');
  local.forEach(([n,en,cn])=>n.textContent=t(en,cn));
  labels.forEach(([n,en,cn])=>n.setAttribute('aria-label',t(en,cn)));
  el('language').setAttribute('aria-label',t('切换到中文','Switch to English'));
  el('navigation').setAttribute('aria-label',t('Sections','导航'));
  const invitationId='habits-study';
  const note=document.querySelector('.hero .note');
  el(invitationId)?.remove();
  if(note && Date.now()<Date.parse('2026-12-30T08:30:00Z')){
    const link=document.createElement('a');
    link.id=invitationId;
    link.href='https://iphone-habits.fair-tern-3540.chatgpt.site/?src=site&lang='+t('en','zh');
    link.rel='noopener noreferrer';
    link.target='_blank';
    link.style.cssText='display:block;color:var(--plum);text-decoration:underline;text-underline-offset:3px;padding:11px 0 7px;font-weight:600;font-size:14px;line-height:1.45';
    link.textContent=t('1-minute iPhone habits survey · Ages 18+','iPhone 日常小调查 · 约 1 分钟 · 限 18 岁以上');
    note.append(link);
  }
  el('stages').innerHTML=tour.map(([,title,desc],i)=>'<button class="step"><i>'+(i+1)+'</i><span><strong>'+t(...title)+'</strong><span>'+t(...desc)+'</span></span>'+icon('fold')+'</button>').join('');
  all('#stages button').forEach((b,i)=>b.onclick=()=>selectStep(i));selectStep(step);
  const opened=all('#answers details').map(e=>e.open);
  el('answers').innerHTML=faq.map(([q,a],i)=>'<details'+(opened[i]?' open':'')+'><summary>'+t(...q)+'</summary><p>'+t(...a)+'</p></details>').join('');
  deck();
}
el('language').onclick=()=>{zh=!zh;render()};
render();
})();
