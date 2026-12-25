/* 손님 화면과 원장 화면이 같이 쓰는 조각 */
export const API='https://ucrsvvoxnohyuapvffjo.supabase.co/functions/v1/ask';
/* 카톡 1:1 오픈채팅 주소. 비우면 이 페이지 안에서 질문을 받음 */
export const KAKAO='https://open.kakao.com/o/syaac02i';
export const $=i=>document.getElementById(i);
export const h=(t,p={},...k)=>{const e=document.createElement(t);for(const[a,v]of Object.entries(p)){if(v==null||v===false)continue;if(a.startsWith('on'))e.addEventListener(a.slice(2),v);else if(a==='class')e.className=v;else if(a in e&&a!=='list')e[a]=v;else e.setAttribute(a,v)}e.append(...k.flat(9).filter(x=>x!=null&&x!==false&&x!==''));return e};
export const S=(t,p={},...k)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const a in p)e.setAttribute(a,p[a]);e.append(...k);return e};
export const say=t=>{const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>e.hidden=true,4000)};
export const when=t=>new Date(t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit'});
export const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
export async function call(op,b={},token){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);
  try{const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json',...(token?{'x-desk':token}:{})},body:JSON.stringify({op,...b}),signal:c.signal});
    const j=await r.json().catch(()=>({error:'server'}));if(!r.ok)throw Object.assign(new Error(j.error),{code:j.error||'server'});return j
  }catch(e){if(!e.code||typeof e.code!=='string')e=Object.assign(new Error('net'),{code:'net'});throw e}finally{clearTimeout(t)}}

/* 무엇을 물어보나: [고민, 더 적어 달라는 말] */
export const CAT={
  art:{n:'제 그림 어때요?',q:'그림을 올려주시기 전 어떤 고민이 있나요?',s:'모나 원장의 코멘트를 듣고 싶을 때',d:['M24 6 41 15v18L24 42 7 33V15Z','M7 15l17 9 17-9M24 24v18'],
    o:['형태가 이상해요','색깔이 이상해요','명암이 어색해요','사람 그리기가 어려워요','전체적으로 봐 주세요'].map(t=>[t,'무엇을 그렸는지 적고, + 를 눌러 그림을 올려 주세요.'])},
  kid:{n:'우리 아이 그림 어때요?',q:'무엇이 궁금하세요?',s:'원장님 생각과 앞으로의 방향이 궁금할 때',who:'아이 그림을 어떻게 보는지 제 생각이 궁금할 때, 앞으로 어떤 방향으로 나가면 좋을지 궁금할 때 물어보세요.',d:['M9 39l3-10L32 9l7 7-20 20Z','M27 14l7 7M12 29l7 7'],o:[
    ...['원장님 생각이 궁금해요','앞으로 어떤 방향이 좋을까요?','소질이 있어 보이나요?'].map(t=>[t,'아이가 몇 살인지 적고, + 를 눌러 그림을 올려 주세요.']),
    ['그리기를 싫어해요','몇 살인지, 언제부터 그런지 적어 주세요.'],['공부할 시간이 줄까 걱정돼요','지금 몇 학년인지 적어 주세요.'],['재료는 뭘 사면 좋아요?','몇 살인지, 무엇을 그리고 싶은지 적어 주세요.']]},
  run:{n:'학원 운영이 고민이에요',q:'어떤 고민이에요?',s:'만 23살부터 두 아이 엄마가 되기까지 꾸준하게 80~100명 운영',who:'만 23살부터 두 아이 엄마가 되기까지, 경력 단절 없이 13평 교습소에서 원생 80~100명을 꾸준하게 운영해 왔어요.',d:['M7 20 24 7l17 13','M11 18v23h26V18','M20 41V28h8v13'],o:[
    ['원생이 잘 안 늘어요','언제부터 그런지, 지금 몇 명인지 적어 주세요.'],['그만두는 아이가 많아요','언제, 어떤 이유로 그만두는지 적어 주세요.'],
    ['학부모 상담이 어려워요','어떤 말이 제일 어려운지 적어 주세요.'],['원비를 못 정하겠어요','지금 원비와 수업 횟수를 적어 주세요.'],
    ['결석과 보강이 힘들어요','지금은 어떻게 하는지 적어 주세요.'],['인스타 홍보가 막막해요','지금 무엇을 올리는지 적어 주세요.'],['대학 졸업 후 진로가 막막해요','몇 살인지, 무엇을 전공했는지 적어 주세요.']]},
  path:{n:'미술 진학이 고민이에요',q:'어떤 고민이에요?',s:'선화예중·예고, 이화여대 서양화과 졸업',who:`선화예중, 선화예고, 이화여대 서양화과를 졸업했어요. 2014년부터 ${new Date().getFullYear()-2014}년 동안 미술 교습소를 꾸준히 운영하고 있어요.`,d:['M6 41h9v-9h9v-9h9v-9h9','M33 14V5l8 3.5-8 3.5'],o:[
    ['전공해도 될지 모르겠어요','몇 학년인지, 왜 고민되는지 적어 주세요.'],['언제 시작할지 모르겠어요','지금 몇 학년인지 적어 주세요.'],
    ['예중·예고가 고민이에요','몇 학년인지, 왜 고민되는지 적어 주세요.'],['비용이 걱정돼요','몇 학년인지, 어디를 생각하는지 적어 주세요.']]},
  ai:{n:'AI 활용법이 궁금해요',q:'무엇이 궁금하세요?',s:'AI를 활용한 업무 방식과 사용법',who:'교습소 업무에 AI를 활용하고 있어요. 제가 일하는 방식과 사용법이 궁금할 때 물어보세요.',d:['M24 6l4.5 13.5L42 24l-13.5 4.5L24 42l-4.5-13.5L6 24l13.5-4.5Z','M39 6v8M35 10h8'],o:[
    ['뭐부터 써 봐야 해요?','지금 어떤 일을 하시는지 적어 주세요.'],['학원 일 중에 뭘 맡겨요?','제일 시간이 많이 드는 일을 적어 주세요.'],
    ['출석과 원비는 어떻게 정리해요?','지금은 어떻게 정리하는지 적어 주세요.'],['학부모 안내 글도 AI로 써요?','어떤 글이 어려운지 적어 주세요.'],
    ['앱이나 페이지도 만들 수 있어요?','무엇을 만들고 싶은지 적어 주세요.']]},
  etc:{n:'그냥 물어볼래요',q:'아래에 편하게 적어 주세요.',d:['M8 9h32v23H23l-9 8v-8H8Z','M17 18h14M17 24h9'],o:[]}};
export const icon=k=>{const s=S('svg',{viewBox:'0 0 48 48','aria-hidden':'true'});for(const d of CAT[k].d)s.append(S('path',{d}));return s};

/* 사진·동영상 준비 (위치정보가 지워진 새 이미지로 바꿔서 씀) */
const MAXSEC=600,SCENES=8;
const toBlob=c=>new Promise((y,n)=>c.toBlob(b=>b?y(b):n(new Error('blob')),'image/jpeg',.86));
function shrink(src,w,hh,max){const k=Math.min(1,max/Math.max(w,hh)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(hh*k);c.getContext('2d').drawImage(src,0,0,c.width,c.height);return toBlob(c)}
export async function fromPhoto(f){const b=await createImageBitmap(f,{imageOrientation:'from-image'});return{kind:'photo',blobs:[await shrink(b,b.width,b.height,1600)],dur:0}}
const once=(e,ev,ms)=>new Promise((y,n)=>{const t=setTimeout(()=>n(new Error('slow')),ms);e.addEventListener(ev,()=>{clearTimeout(t);y()},{once:true});e.addEventListener('error',()=>{clearTimeout(t);n(new Error('video'))},{once:true})});
export async function fromVideo(f,note){
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(f);
  try{
    const got=once(v,'loadeddata',20000);v.load();await got;
    const d=v.duration;if(!isFinite(d)||!v.videoWidth)throw new Error('video');
    if(d>MAXSEC+1)throw Object.assign(new Error('long'),{d});
    const n=Math.max(1,Math.min(SCENES,Math.ceil(d))),blobs=[];
    for(let i=0;i<n;i++){const t=n===1?d/2:.05+i/(n-1)*Math.max(0,d-.35);note?.(i+1,n);const s=once(v,'seeked',10000);v.currentTime=t;await s;blobs.push(await shrink(v,v.videoWidth,v.videoHeight,1100))}
    return{kind:'video',blobs,dur:Math.round(d)}
  }finally{URL.revokeObjectURL(v.src);v.removeAttribute('src')}}
export const b64=b=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(String(r.result).split(',')[1]);r.onerror=n;r.readAsDataURL(b)});

/* 주소는 두 시간마다 바뀌지만 그림은 그대로: 같은 그림은 처음 받은 주소를 계속 씀 */
const seen=new Map();
export const pin=x=>{const s=seen.get(x.id);if(s&&Date.now()-s.at<5400000)return s.url;if(x.url)seen.set(x.id,{url:x.url,at:Date.now()});return x.url||s?.url||''};

/* 채팅 조각 */
export const by=n=>h('p',{class:'by'},n);
export const guide=(...t)=>h('div',{class:'m'},t.filter(Boolean).map(x=>h('p',{},x)));
export const me=t=>h('div',{class:'m me'},t);
export const chips=(...b)=>h('div',{class:'chips'},b.filter(Boolean).map(([t,fn,c])=>h('button',{class:c,onclick:fn},t)));
export const pics=(srcs,kind,dur,cls='me')=>h('div',{class:'m pic '+cls},kind==='video'?[h('div',{class:'scenes'},srcs.map(s=>h('img',{src:s,alt:''}))),h('small',{},`동영상 ${mmss(dur)}`)]:h('img',{src:srcs[0],alt:'올린 사진'}));
export const sent=(m,cls='')=>m.t==='text'?h('div',{class:'m '+cls},h('p',{class:m.text.length>60?'':'word'},m.text)):h('div',{class:'m pic big '+cls},m.t==='video'?h('video',{src:pin(m)+'#t=0.1',controls:true,playsInline:true,preload:'metadata'}):h('img',{src:pin(m),alt:'원장님이 보낸 사진'}));
