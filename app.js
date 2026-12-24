const $ = q => document.querySelector(q);
const feed = $('#feed');
const ids = [0,1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18];
const channels = ['推荐','每日新游','PC游戏','233派对','即将上线','预约榜','其他'];
const groups = [ids,[14,15,16,17,12],[8,9,13,17],[2,0,6,10],[14,17],[17,14,16],[4,7,11,18]];
const badgeFiles=['follow','follow','editor','stream','benefit'];
const labels = ['关注有更新','关注有更新','编辑推荐','主播热玩','福利可领'];
$('#tabs').innerHTML=channels.map((name,i)=>'<button data-tab="'+i+'">'+name+'</button>').join('');
const ranks = {0:2,1:6,12:1};
const plain = [1,4,6,9,10,11];
// Both marks share a 12-unit line. The star occupies 30/36 of its PNG.
function ratingMark(value){
 return `<svg class="rating-mark" viewBox="0 0 30 12" role="img" aria-label="评分 ${value}">
  <image href="assets/star.png" x="0.5" y="1" width="10" height="10"/>
  <text x="12" y="9.4">${value}</text>
 </svg>`;
}
function card(i){
 const [title,rating,tag,type,desc]=games[i], wide=i>=12;
 const cover=i===6?'roblox.webp':i+'.jpg';
 const icon=i===6?'roblox-icon.webp':i+'i.jpg';
 const rank=ranks[i]?'<b>#'+ranks[i]+'</b>':'';
 const stars=!wide&&rating&&![0,2,4].includes(i)?ratingMark(rating):'';
 let meta=stars+'<span>'+tag+rank+([7,13,14,15,16,17,18].includes(i)?'<span class="category">'+type+'</span>':'')+'</span>';
 if(wide)meta+='<span>手游</span>';
 if(i===3)meta=stars;
 if(i===2)meta='<img src="assets/2i.jpg" alt="">蛋仔派对';
 if(i===4)meta='<img class="gift reward" src="assets/reward.png" alt="领 登录领取游戏礼包">';
 if(i===6)meta='<span class="friends"><svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><circle cx="6" cy="5" r="3"/><circle cx="12" cy="6" r="2.2"/><path d="M.5 13a5.5 4.3 0 0 1 11 0v1H.5zm12.4 1v-1a5.3 5.3 0 0 0-1.8-4c2.6-.3 4.5 1.5 4.5 4v1z"/></svg>好友也在玩</span>';
 const tags='<div class="meta">'+meta+'</div>';
 const score=wide&&rating?'<em class="score"><img src="assets/rating.png" alt="233乐园">'+rating+'</em>':'';
 const label=labels[i]||(i===12?'关注有更新':'');
 const caption=i===2?'有25人觉得赞':desc;
 return `<div class="card ${wide?'wide':''}" data-id="${i}">
 <img class="cover" src="assets/${cover}" alt="">
 ${label?'<img class="badge" src="assets/'+(badgeFiles[i]||'follow')+'.png" alt="'+label+'">':''}
 ${wide?'<span class="play"></span><span class="mute"></span>':''}
 <div class="row">${i===2?'':'<img src="assets/'+icon+'" alt="">'}<div><strong>${title}</strong>${wide?tags:''}</div>${score}</div>
 ${wide?'':tags}<div class="caption ${plain.includes(i)?'plain':''}">${caption}</div></div>`;
}
function previewCard([title,rating,tags,desc,badge],i){
 const post=i===4, x=i%2?206:13, y=[64,256,449][Math.floor(i/2)];
 const iconX=i===1?208:x,iconY=[172,365,557][Math.floor(i/2)];
 const icon=post?'<i class="sample-avatar"></i>':`<i class="sample-icon" style="background-position:${100*iconX/374}% ${100*iconY/618}%"></i>`;
 const meta=post?icon+tags[0]:(rating?ratingMark(rating):'')+tags.map(tag=>`<span>${tag.replace(/ #(\d+)/,'<b>#$1</b>')}</span>`).join('');
 return `<div class="card sample ${post?'post':''}">
 <div class="cover" role="img" aria-label="${badge||title}" style="background-position:${100*x/212}% ${100*y/536}%"></div>
 <div class="row">${post?'':icon}<strong title="${title}">${title}</strong></div>
 <div class="meta">${meta}</div>
 <div class="caption ${post||i===3?'':'plain'}">${desc}</div></div>`;
}
function channel(i){
 [...$('#tabs').children].forEach((b,j)=>b.classList.toggle('active',i===j));
 feed.innerHTML=i===0?previewCards.map(previewCard).join('')+ids.slice(5).map(card).join(''):groups[i].map(card).join('');
 if(document.readyState!=='loading')alignRatings();
 window.scrollTo(0,0);
}
channel(0);
const slides=[['我的勇者2','全新像素 RPG 动作游戏预约开启！','hero'],...[17,15,16].map(i=>[games[i][0],games[i][4],i])];
let index=0,start=0;
function slide(next){
 index=(next+slides.length)%slides.length;
 const [name,desc,id]=slides[index],src='assets/'+id+'.jpg';
 $('#feature').style.setProperty('--cover','url('+src+')');
 $('#feature').innerHTML=`<img draggable="false" src="${src}" alt=""><div><strong>${name}</strong><small>${desc}</small></div>`;
 $('#dots').innerHTML=slides.map((_,i)=>'<i class="'+(i===index?'on':'')+'"></i>').join('');
}
slide(0);
const banner=$('#banner');
banner.onpointerdown=e=>{
 start=e.clientX;
 banner.setPointerCapture(e.pointerId);
};
banner.onpointerup=e=>{
 const dx=e.clientX-start;
 if(Math.abs(dx)>30)slide(index+(dx<0?1:-1));
};
$('#tabs').onclick=e=>{
 const tab=e.target.closest('button');
 if(tab)channel(Number(tab.dataset.tab));
};
$('nav button').onclick=()=>channel(0);
function sticky(){
 const distance=60*document.body.offsetWidth/375;
 document.body.classList.toggle('stuck',scrollY>=distance-1);
 const y=Math.max(0,Math.min(scrollY,distance));
 $('header').style.background='rgba('+(document.documentElement.dataset.theme==='light'?'255,255,255':'16,16,23')+','+y/distance+')';
 $('.recent').style.opacity=1-y/distance;
 $('.bar').style.transform='translateY('+y+'px)';
 $('.status').style.transform='translateY('+y+'px)';
}
addEventListener('scroll',sticky,{passive:true});sticky();

const themeButton=$('#theme');
function applyTheme(theme){
 document.documentElement.dataset.theme=theme;
 themeButton.setAttribute('aria-pressed',String(theme==='light'));
 themeButton.textContent=theme==='light'?'深色':'浅色';
 sticky();
}
applyTheme(localStorage.getItem('leyuan-theme')==='light'?'light':'dark');
themeButton.onclick=()=>{
 const theme=document.documentElement.dataset.theme==='light'?'dark':'light';
 applyTheme(theme);
 localStorage.setItem('leyuan-theme',theme);
};

// Optional fonts for local design review only.
if (['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname) || location.protocol === 'file:') {
  for (const [family, file, weight] of [
    ['Ping', 'pingfang-regular', '400'],
    ['Ping', 'pingfang-medium', '500'],
    ['Ping', 'pingfang-semibold', '600']
  ]) {
    document.fonts.add(new FontFace(family, `url(assets/${file}.woff2)`, { weight }));
  }
}

// Align the score with the star after the web font loads.
async function alignRatings(){
 const canvas=document.createElement('canvas');
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const font='400 100px TBMCYXT, "PingFang SC", "Microsoft YaHei", sans-serif';
 try{await document.fonts.load(font,'0123456789.')}catch{}
 ctx.font=font;
 document.querySelectorAll('.rating-mark text').forEach(node=>{
  const m=ctx.measureText(node.textContent);
  const centre=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/20;
  if(Number.isFinite(centre))node.setAttribute('y',6+centre);
 });
}
alignRatings();
