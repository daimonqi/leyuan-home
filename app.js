const $ = q => document.querySelector(q);
const feed = $('#feed');
const ids = games.map((_,i)=>i);
const channels = ['推荐','每日新游','PC游戏','233派对','即将上线','预约榜','其他'];
const groups = [ids,[14,15,16,17,12],[8,9,13,17],[2,0,6,10],[14,17],[17,14,16],[4,7,11,18]];
const badgeFiles=['follow','follow','editor','stream','benefit','instant'];
const labels = ['关注有更新','关注有更新','编辑推荐','主播热玩','福利可领','即点即玩'];
$('#tabs').innerHTML=channels.map((name,i)=>'<button data-tab="'+i+'">'+name+'</button>').join('');
const ranks = {0:2,1:6,12:1};
const plain = [1,4,6,9,10,11];
function card(i){
 const [title,rating,tag,type,desc]=games[i], wide=i===5||i>=12;
 const rank=ranks[i]?'<b>#'+ranks[i]+'</b>':'';
 const stars=!wide&&rating&&![0,2,4].includes(i)?'<em>'+rating+'</em>':'';
 let meta=stars+'<span>'+tag+rank+([5,7,13,14,15,16,17,18].includes(i)?'<b>'+type+'</b>':'')+'</span>';
 if(wide)meta+='<span>手游</span>';
 if(i===3)meta=stars;
 if(i===5)meta='<img class="mini" src="assets/5i.jpg" alt=""><strong class="byline">'+title+'</strong><em class="unrated"></em>'+meta;
 if(i===2)meta='<img src="assets/2i.jpg" alt="">蛋仔派对';
 if(i===4||i===6){
  const key=i===4?'reward':'friends';
  const text=i===4?'领 登录领取游戏礼包':'好友也在玩';
  meta=`<img class="gift ${key}" src="assets/${key}.png" alt="${text}">`;
 }
 const tags='<div class="meta">'+meta+'</div>';
 const score=wide&&rating?'<em class="score"><img src="assets/rating.png" alt="233乐园">'+rating+'</em>':'';
 const label=labels[i]||(i===12?'关注有更新':'');
 const caption=i===2?'有25人觉得赞':desc;
 return `<div class="card ${wide?'wide':''}" data-id="${i}">
 ${i===6?'<div class="cover-window">':''}<img class="cover" src="assets/${i}.jpg" alt="">${i===6?'</div>':''}
 ${label?'<img class="badge" src="assets/'+(badgeFiles[i]||'follow')+'.png" alt="'+label+'">':''}
 ${wide?'<span class="play"></span><span class="mute"></span>':''}
 <div class="row">${i===2||i===5?'':'<img src="assets/'+i+'i.jpg" alt="">'}<div><strong>${i===5?'竞拍仓库，谁能淘到隐藏珍品？':title}</strong>${wide?tags:''}</div>${score}</div>
 ${wide?'':tags}<div class="caption ${plain.includes(i)?'plain':''}">${caption}</div></div>`;
}
function channel(i){
 [...$('#tabs').children].forEach((b,j)=>b.classList.toggle('active',i===j));
 feed.innerHTML=groups[i].map(j=>card(j)+(i===0&&j===4?'<div style="align-self:start"><img alt="经典冒险之旅" src="assets/collection.png"></div>':'')).join('');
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
    ['Ping', 'pingfang-semibold', '600'],
    ['TBMCYXT', 'taobao-maicai', '400']
  ]) {
    document.fonts.add(new FontFace(family, `url(assets/${file}.woff2)`, { weight }));
  }
}
