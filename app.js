'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],elt=(tag,css,label)=>{const e=document.createElement(tag);if(css)e.className=css;if(label)e.textContent=label;return e};
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const pdf=(url,label)=>'<a class="txtLink" href="files/'+url+'.pdf" target="_blank" rel="noopener">'+label+'</a>';
const projects=[
{id:'unimer',kind:'research',tag:'NTU · Nanyang Research Programme',year:'2025–26',title:'UniMER & Second Chance',short:'Can a reader fix a transcription by pointing to just one wrong symbol?',graphic:'math',body:[
['Reading the whole expression','A tiny stroke can change an exponent into a coefficient. For handwritten maths, one misread symbol is enough to make the entire transcription wrong. Chen Haowei and I investigated that problem at NTU’s College of Computing and Data Science with Dr Loke Yuan Ren.'],
['What I had to let go of','Our integrated model combined coverage, symbol counting and positional information. On CROHME 2014, it read 52.4% of expressions correctly, below the 59.4% we reproduced with CoMER. Once I’ve put time into building a module, it’s tempting to keep it. Now I ask what happens to the score when I take it out.'],
['A different experiment','We gave a separate model an image crop, a transcription and a mask marking suspected mistakes. We simulated the reader’s flags using known errors from the 2014, 2016 and 2019 datasets. On the combined CROHME 2014, 2016 and 2019 validation split, exact matches rose from 62.57% to 67.37% (4.80 percentage points). The model sometimes changed correct symbols too. Testing how readers flag mistakes in practice is still an open question.']
],special:'proof',links:pdf('UniMER','Read the research paper')+pdf('awards/09','NRP Gold certificate')},
{id:'robot',kind:'research',tag:'NUS · MARMot Lab',title:'Mapping with TurtleBot',year:'2024',short:'How does a robot decide where to go when it hasn’t seen the whole room?',image:'robot',alt:'A mobile robot at the NUS MARMot Lab',body:[
['A month at NUS','In November 2024 I interned at the Multi-Agent Robotic Motion Laboratory. I worked with ROS, the Robot Operating System, on 2D simultaneous localisation and mapping (SLAM). The robot needs to locate itself to make a map, but it also needs a map to locate itself.'],
['Looking for the edge','I explored frontier-based navigation in an adversarial setting. A frontier is where known, open space meets an unexplored area. It gives the robot a useful place to head towards while it builds up its map.']
],experiment:'route',cta:'Try the pathfinding demo'},
{id:'brainhack',kind:'competition',year:'2025–26',tag:'DSTA · BrainHack TIL-AI',title:'Learning to change tactics',image:'brainhack',alt:'I am holding the white team sign at the 2026 DSTA BrainHack finals.',short:'Learning to train models, understand rewards and adapt tactics across two competitions.',body:[
['The 2025 challenge','I jumped straight into a Deep Q-Network (DQN). When objectives competed, I changed tack and worked on policies specialising in individual objectives. It made me think harder about the behaviour I was actually rewarding.'],
['Back in 2026','My team made it through the qualifiers and semi-finals. We finished fifth overall in the 2026 TIL-AI competition.']
]},
{id:'manager',kind:'game',year:'Python · Flask',tag:'Personal project',title:'Premier League Manager',short:'A football season built out of smaller problems, from a training session to the transfer window.',graphic:'soccer',body:[
['One decision changes the next','Hard training can help a player develop, but it costs fitness. That matters when the match engine rates the squad. Those links between small decisions were what made building a whole season interesting.'],
['Breaking down a large project','I learnt to tackle one part of the season at a time. I separated fixtures, transfers, training, youth development, sponsorships and match simulation. Flask handles the web app, Jinja renders 18 templates, and a SQLite database with 26 tables keeps track of the season.'],
['From ratings to goals','In my game, attack, opposition defence, midfield and squad chemistry affect a team’s expected goals. You can try a simplified version in the interactive lab and play the same matchup more than once.']
],experiment:'football',cta:'Try the match engine'},
{id:'seniorsync',kind:'competition',tag:'NES Connect · First place',year:'2025',title:'SeniorSync',short:'An active ageing concept built around giving people a reason to meet again.',graphic:'sync',body:[
['A shared interest first','Our team of four proposed a platform for older adults to meet through shared interests. Someone could join a video call, play a game or take part in an exercise challenge. The proposal included identity verification, scam-conscious AI flagging and accessibility considerations.'],
['My part in the pitch','I took the finance and marketing roles. We explored advertising, a marketplace, grants and a freemium model as possible revenue and funding sources. We refined the proposal with feedback from mentors and judges and took first place at the NUS Entrepreneurship Society’s NES Connect Startathon.']
],links:pdf('awards/07','View first-place certificate')},
{id:'roblox',kind:'game',tag:'Roblox Studio',year:'Independent',title:'Building games in Roblox',short:'One working clicker game and two experiments in tower defence and chance.',graphic:'blocks',body:[
['The clicker','I built a clicker game myself in Roblox Studio. The small scope let me take a game all the way from an idea to something playable.'],
['Two more experiments','I also tried making a tower defence game and a game built around random outcomes. Both were experiments.']
]}];
function cover(p){
 if(p.image)return '<img src="photos/'+p.image+'.webp" alt="'+p.alt+'" loading="lazy" width="800" height="600">';
 const art={
 math:'<svg viewBox="0 0 460 235" aria-hidden="true" fill="none"><g transform="rotate(-5 230 120)" stroke="currentColor" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round"><path d="M79 181Q86 201 97 169L126 69Q136 39 143 62M30 185l11-1M48 182c-4-11 6-12 12-4s15 0 10-5-8 4-13 10-9 4-9-1M148 115q6-26 22-17 10 7-11 17-18 8-8 21t30-7M186 85l18-1M213 78q6-6 10 2l10 15m-24 1 28-25M245 62q2-9 10-8 11 4-6 21l-5 7 20-5M235 130q-7-15-18-9t-5 21q11 3 19-20l10-33q-12 39-5 53M249 122q-1-7 5-5t16 25m-24-1 28-27M293 121h27m-26 11h25M342 128l10-3 7 17 19-55 42-3M381 118l30-7m-25 7q-4 17-11 23m26-25q-10 19 1 22"/><path stroke-width="2.8" d="M123 38c-1-12 10-10 17-2s19 5 14-3-12 0-16 5-14 9-15 0Z"/></g><rect x="231" y="38" width="40" height="45" rx="5" stroke="#5de5ff" stroke-width="1.5"/><path stroke="#5de5ff" d="M251 83v20h53"/><circle fill="#5de5ff" cx="304" cy="103" r="3"/></svg>',
 soccer:'<div class="pitchLines"><i></i><i></i><b></b></div>',
 sync:'<div class="syncLogo"><b></b><b></b></div>',
 blocks:'<div class="blocks">'+Array.from({length:9},()=>'<i></i>').join('')+'</div>'
 };
 return '<div class="graphic '+p.graphic+'" aria-hidden="true">'+art[p.graphic]+'</div>'
}
$('#projects').innerHTML=projects.map(p=>'<article id="'+p.id+'" class="project '+p.kind+'"><button data-story="'+p.id+'"><div class="cover">'+cover(p)+'<span class="open">'+icon('plus')+'</span></div><span class="meta">'+p.tag+'<span>'+p.year+'</span></span><strong>'+p.title+'</strong><span class="descr">'+p.short+'</span></button></article>').join('');
function selectGroup(b){[...b.parentElement.children].forEach(x=>x.setAttribute('aria-pressed',b===x))}
function filterProject(b){selectGroup(b);$$('.project').forEach(p=>{p.hidden=b.dataset.filter!=='all'&&!p.classList.contains(b.dataset.filter)})}
$$('[data-filter]').forEach(b=>b.onclick=()=>filterProject(b));
const story=$('#story'),finder=$('#finder');
const proof='<div class="proof"><h4>Try marking the error</h4><p>Suppose I wrote x² + 3. Which symbol below did the reader get wrong?</p><div class="tokens"><button>x</button><button aria-label="Cubed">³</button><button>+</button><button>3</button></div><p id="proofStatus" role="status">Select one symbol. This is an illustration of the correction step.</p></div>';
function openStory(id){
 const p=projects.find(o=>o.id===id);
 $('#content').innerHTML='<p class="eyebrow">'+p.tag+' · '+p.year+'</p><h2 id="storyTitle">'+p.title+'</h2>'+(p.image?cover(p):'')+p.body.map(([title,text],i)=>'<h3>'+title+'</h3><p>'+text+'</p>'+(i===0&&p.special?proof:'')).join('')+'<div class="storylinks">'+(p.links||'')+(p.experiment?'<button class="btn primary" id="labLink">'+p.cta+'</button>':'')+'</div>';
 if(p.special)$$('.tokens button').forEach((b,i)=>b.onclick=()=>{
   const ok=i===1;
   $('#proofStatus').textContent=ok?'Correct. Flagging the exponent lets the reader replace ³ with ² while keeping x, + and 3.':'This symbol matches. Compare the small exponent with the original one.';
   if(ok){b.textContent='²';b.setAttribute('aria-label','Squared');b.classList.add('right');$$('.tokens button').forEach(e=>e.disabled=true)}
 });
 if(p.experiment)$('#labLink').onclick=()=>{story.close();showExperiment(p.experiment);jump('lab')};
 story.showModal();story.scrollTop=0;
}
$$('[data-story]').forEach(b=>b.onclick=()=>openStory(b.dataset.story));
function jump(id){if(location.hash!=='#'+id)history.pushState(null,'','#'+id);document.getElementById(id)?.scrollIntoView({behavior:reduced?'instant':'smooth'})}
$$('.highlights a').forEach(a=>{if(['#unimer','#brainhack'].includes(a.hash))a.onclick=e=>{e.preventDefault();openStory(a.hash.slice(1))}});
$$('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{let b=d.getBoundingClientRect();if(e.target===d&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))d.close()})});
const categories={"computing":"Computing & AI","academic":"Academics","school":"School honours","arts":"Arts & service"};
// Year, event, subject, certificate reference, outcome and type.
const awards=[
 ["2026","Nanyang Research Programme 2025","computing",9,"Gold Award","award"],
 ["2026","National Olympiad in Artificial Intelligence","computing",8,"Bronze Award","award"],
 ["2026","DSTA BrainHack TIL-AI","computing",0,"5th overall (team)","award"],
 ["2025","NES Connect Startathon · SeniorSync","computing",7,"1st place (team)","award"],
 ["2026","NAISC · Lee Kong Chian School of Medicine track","computing",19,"","event"],
 ["2026","SCTF 7.0","computing",20,"","event"],
 ["2026","Cyberthon","computing",0,"","event"],
 ["2025","Cyberthon","computing",5,"","event"],
 ["2025","DSTA BrainHack TIL-AI","computing",4,"","event"],
 ["2025","SSMCTF","computing",14,"","event"],
 ["2025","CTP Immersion Programme","computing",0,"","event"],
 ["2024","DSTA BrainHack TIL","computing",16,"","event"],
 ["2026","Singapore Mathematical Olympiad (Open)","academic",13,"Honourable Mention","award"],
 ["2025","Singapore Mathematical Olympiad (Open)","academic",12,"Honourable Mention","award"],
 ["2024","Singapore Mathematical Olympiad (Senior)","academic",11,"Bronze Award","award"],
 ["2024","4th Singapore Physics League","academic",22,"Honourable Mention (Junior category, team)","award"],
 ["2024","Academic Achievement Award","academic",1,"History","award"],
 ["2021, 2022, 2024","Intra-school Projects Day Competition","academic",0,"High Distinction","award"],
 ["2022","Singapore Mathematical Olympiad (Junior)","academic",0,"Bronze Award","award"],
 ["2019","National Mathematical Olympiad of Singapore","academic",0,"Silver Award","award"],
 ["2019","InnoVation Programme","academic",0,"Certificate of Distinction and Exhibition","award"],
 ["2026","Singapore Science and Engineering Fair","academic",23,"","event"],
 ["2024","Singapore Junior Physics Olympiad · Individual round","academic",0,"","event"],
 ["2023","Singapore Mathematical Olympiad (Senior)","academic",21,"","event"],
 ["2025–2026","Seah Boon Thong Book Prize","school",3,"","award"],
 ["2025","Tooh Fee San All-Round Excellence Award","school",2,"","award"],
 ["2025","Outstanding Student Award","school",10,"","award"],
 ["2024","Holistic Education Distinction Certificate","school",6,"","award"],
 ["2023–24","Awesomely Aphelion Award","school",0,"","award"],
 ["2023","Motivation Award","school",0,"","award"],
 ["2017","Inspire Award","school",0,"","award"],
 ["2015–17","Excellence Award","school",0,"","award"],
 ["2023","Singapore Youth Festival · Drama","arts",15,"Certificate of Distinction (school team)","award"],
 ["2023","Intra-school Chinese Impromptu Speech Competition","arts",0,"Champion","award"],
 ["2023","Singapore Buddhist Lodge Education Foundation · 45th Batch Bursary Presentation Ceremony","arts",17,"Certificate of Appreciation","award"]
];
const service=[
 ["2024","Project Athena 5.0 · CDAC","Co-initiator and executive committee member",64],
 ["2023–24","Computing Forum HCI – HSAS","Member",40],
 ["2022","St Luke’s ElderCare Ltd","Self-initiated volunteering",31],
 ["2025–26","Project Excolo 3.0 · CDAC","Organising team member",22],
 ["2026","Bukit Batok Youth Network","Tutor",12],
 ["2023","Asia-Pacific Mathematical Olympiad for Primary Schools (APMOPS)","Helper",12],
 ["2023","Singapore Buddhist Lodge Education Foundation","Volunteer at the 45th Batch Bursary Presentation Ceremony",12],
 ["2023–24","NTUC Health and Senior Activity Centre","Volunteer",9],
 ["2026","Tanjong Pagar Community Centre","People’s Association workshops",8]
];
const cert=n=>'awards/'+String(n).padStart(2,'0');
const featured=[awards[0],awards[1],awards[2],awards.find(a=>a[3]===13),awards.find(a=>a[3]===7),awards.find(a=>a[3]===2)];
let expanded=false,type='all';
function honour(row){
 const [year,title,category,n,outcome,kind]=row;
 const a=elt('div','award');a.id='recognition-'+awards.indexOf(row);
 const date=elt('span','year',year);
 const label=elt('div','recognition');label.append(elt('span','awardTitle',title));
 if(outcome)label.append(elt('span','outcome',outcome));
 if(type==='all'&&!expanded)date.append(elt('small','',categories[category]));
 a.append(date,label);
 if(n){
  const link=elt('a','txtLink',n===3?'2025 certificate':'Certificate');
  link.href='files/'+cert(n)+'.pdf';link.target='_blank';link.rel='noopener';
  link.setAttribute('aria-label','Certificate for '+title+' · '+year);
  a.append(link)
 }
 return a
}
function showAwards(){
 const out=$('#awardsList'),more=$('#showMore'),fragment=document.createDocumentFragment();
 if(type==='all'&&!expanded){
  featured.forEach(r=>fragment.append(honour(r)))
 }else{
  for(const [category,label] of Object.entries(categories)){
   if(type!=='all'&&type!==category)continue;
   const group=elt('section','honourGroup');
   const items=awards.filter(a=>a[2]===category);
   const achieved=items.filter(a=>a[5]==='award'),events=items.filter(a=>a[5]==='event');
   if(type==='all')group.append(elt('h4','categoryName',label));
   achieved.forEach(r=>group.append(honour(r)));
   if(events.length){
    group.append(elt('h5','eventLabel','Participation'));
    events.forEach(r=>group.append(honour(r)))
   }
   fragment.append(group)
  }
 }
 out.replaceChildren(fragment);
 more.hidden=type!=='all';more.textContent=expanded?'Show highlights':'Show all '+awards.length+' entries';more.setAttribute('aria-expanded',expanded);
 const n=out.querySelectorAll('.award').length;
 $('#awardStatus').textContent=type==='all'&&!expanded?'Selected highlights':n+' entries';
}
function chooseCategory(b){
 selectGroup(b);type=b.dataset.type;expanded=false;showAwards();
}
$$('[data-type]').forEach(b=>b.onclick=()=>chooseCategory(b));
$('#showMore').onclick=()=>{
 expanded=!expanded;showAwards();
 if(!expanded)$('#awardFilters').scrollIntoView({block:'center'});
 else $('#awardsList').scrollIntoView({block:'start'});
};
showAwards();
function revealEntry(row){
 chooseCategory($('[data-type="'+row[2]+'"]'));
 $('#recognition-'+awards.indexOf(row)).scrollIntoView({block:'center'})
}
function openDetails(d){d.open=true;d.scrollIntoView({block:'start'})}
$('#educationLink').onclick=()=>openDetails($('#education'));
$('#serviceList').innerHTML=service.map(([y,t,r,h])=>'<li><span>'+y+' · '+h+'h</span>'+t+' · '+r+'</li>').join('');
const skills=[
 ['Languages & software','Python is my main language. I use Flask, Jinja, HTML, SQL and NoSQL databases, and work with sockets. I also have experience with JavaScript, C++ and cybersecurity competitions. I use VS Code, GitHub and Jupyter.'],
 ['Machine learning','I use NumPy for arrays, PyTorch for matrix operations and neural network modules, and scikit-learn for simple regression. I’ve studied linear and logistic regression, decision trees, ensembles, activation functions and gradient descent.'],
 ['Vision, sequences & attention','I’ve explored convolutional networks, U-Net and region proposals for vision, alongside recurrent networks, GRUs, LSTMs and how transformers use queries, keys and values to compute attention.'],
 ['Reinforcement learning & generation','I’ve studied how DQN learns action values and PPO adjusts a policy, and how GANs and diffusion models generate samples.'],
 ['Mathematics & optimisation','H3 Mathematics gave me more ways to approach unfamiliar problems. My interests include eigenvectors, singular value decomposition and how gradients, Jacobians and Hessians describe changes in a model.']
];
$('#skills').innerHTML=skills.map(([title,t])=>'<details><summary>'+title+'</summary><p>'+t+'</p></details>').join('');
function showExperiment(id){selectGroup($('[data-exp="'+id+'"]'));$$('.lab-panel').forEach(p=>p.hidden=p.id!==id)}
$$('[data-exp]').forEach(b=>b.onclick=()=>showExperiment(b.dataset.exp));
function slider(where,text,value,min,max,step,oninput){
 const row=elt('label','slider');row.innerHTML='<span>'+text+'</span><output></output><input aria-label="'+text+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'">';
 $(where).append(row);const el=row.querySelector('input'),out=row.querySelector('output');
 const update=()=>{out.value=(+el.value).toFixed(step===1?0:2);el.style.setProperty('--p',(el.value-min)/(max-min)*100+'%')};
 update();el.oninput=()=>{update();oninput()};return el
}
const aa=slider('#inputs','Input A',.85,0,1,.01,forward),bb=slider('#inputs','Input B',.14,0,1,.01,forward);
function forward(){
 const logistic=x=>1/(1+Math.exp(-x)),a=+aa.value,b=+bb.value,u=logistic(10*(a-b-.5)),v=logistic(10*(b-a-.5)),o=logistic(10*(u+v-.5));
 const nodes=[[58,78,a],[58,204,b],[240,78,u],[240,204,v],[422,141,o]];
 let html='';
 [[0,2,1],[0,3,-1],[1,2,-1],[1,3,1],[2,4,1],[3,4,1]].forEach(([i,j,w])=>{
   const [x,y,val]=nodes[i],[x1,y1]=nodes[j];
   html+='<path d="M'+x+' '+y+'L'+x1+' '+y1+'" stroke="'+(w===1?'var(--sky)':'var(--orange)')+'" stroke-width="'+(1.3+val*3)+'" opacity="'+(.32+.65*val)+'"/>'
 });
 ['Inputs','Hidden layer','Output'].forEach((t,i)=>html+='<text x="'+(58+i*182)+'" y="278">'+t+'</text>');
 nodes.forEach(([x,y,k])=>{
   html+='<g transform="translate('+x+' '+y+')"><circle r="36" fill="var(--tile)" stroke="var(--sky)" stroke-width="1.2"/><circle r="36" fill="var(--sky)" opacity="'+(.06+.48*k)+'"/><text y="6">'+k.toFixed(2)+'</text></g>';
 });
 $('#network').innerHTML=html;$('#prediction').textContent='Disagreement score  '+o.toFixed(3);
}
forward();
const attack=slider('#ratings','Attack',88,50,99,1,updateOdds),defence=slider('#ratings','Defence',72,50,99,1,updateOdds),mid=slider('#ratings','Midfield',83,50,99,1,updateOdds);
let odds;
function updateOdds(){
 const expected=(a,d,m)=>Math.max(.2,Math.min(3.4,.35+(a-d)*.035+m*.012));
 odds=[expected(+attack.value,75,+mid.value-75),expected(75,+defence.value,75-mid.value)];
 ['home','away'].forEach((key,i)=>{$('#'+key+'X').textContent=odds[i].toFixed(2)+' xG';$('#'+key).textContent='–'});
 $('#match').textContent='The opposition has a rating of 75 in each area.'
}
updateOdds();
$('#playGame').onclick=()=>{
 const [h,a]=odds.map(x=>Math.min(6,Array.from({length:8},()=>Math.random()<x/8).filter(Boolean).length));
 $('#home').textContent=h;$('#away').textContent=a;$('#match').textContent=(h===a?'Draw':h>a?'Home win':'Away win')+' · '+h+' – '+a+'. Play again with the same ratings or change them.'
};
// An illustrative A* algorithm on a 12 by 7 map, with Manhattan-distance heuristic.
const W=12,H=7,N=W*H,start=12+1,goal=5*W+10;
const initial=[15,16,17,29,41,53,34,46,69,71];
let walls=new Set(initial), route=new Set(), visited=new Set(), timer=0;
const map=$('#map'),pathStatus=$('#pathStatus');const cells=[];
for(let i=0;i<N;i++){let b=elt('button','cell');b.type='button';b.dataset.index=i;b.addEventListener('click',()=>{if(i===start||i===goal)return;timer++;route.clear();visited.clear();walls.has(i)?walls.delete(i):walls.add(i);drawMap();pathStatus.textContent='Map updated. Select Find route to run A*.'});cells.push(b);map.append(b)}
function drawMap(){cells.forEach((b,i)=>{let type=i===start?'start':i===goal?'goal':walls.has(i)?'obstacle':route.has(i)?'route':visited.has(i)?'visited':'';b.className='cell '+type;b.disabled=(i===start||i===goal);b.setAttribute('aria-label','Row '+(Math.floor(i/W)+1)+', column '+(i%W+1)+(type?', '+type:', empty'));if(!b.disabled)b.setAttribute('aria-pressed',String(walls.has(i)))})}
function neighbors(i){let x=i%W,y=Math.floor(i/W),ns=[];if(x>0)ns.push(i-1);if(x<W-1)ns.push(i+1);if(y>0)ns.push(i-W);if(y<H-1)ns.push(i+W);return ns.filter(n=>!walls.has(n))}
function heuristic(i){return Math.abs(i%W-goal%W)+Math.abs(Math.floor(i/W)-Math.floor(goal/W))}
function findPath(){let open=[start],g=new Map([[start,0]]),came=new Map(),closed=new Set(),explored=[];while(open.length){open.sort((a,b)=>(g.get(a)+heuristic(a))-(g.get(b)+heuristic(b))||heuristic(a)-heuristic(b));let cur=open.shift();if(cur===goal){let path=[goal];while(path[0]!==start)path.unshift(came.get(path[0]));return{path,explored}}if(closed.has(cur))continue;closed.add(cur);explored.push(cur);for(let n of neighbors(cur)){if(closed.has(n))continue;let cost=g.get(cur)+1;if(cost<(g.get(n)??Infinity)){g.set(n,cost);came.set(n,cur);if(!open.includes(n))open.push(n)}}}return{path:[],explored}}
$('#runPath').addEventListener('click',()=>{const id=++timer;route.clear();visited.clear();const {path,explored}=findPath();pathStatus.textContent='Searching…';drawMap();function finish(){if(id!==timer)return;route=new Set(path);drawMap();pathStatus.textContent=path.length?'Route found: '+(path.length-1)+' steps. '+explored.length+' cells explored.':'No route exists with these obstacles. Remove an obstacle and try again.'}if(reduced){visited=new Set(explored);finish();return}explored.forEach((v,i)=>setTimeout(()=>{if(id===timer){visited.add(v);drawMap()}},i*20));setTimeout(finish,explored.length*20+80)});
const menu=$('#menu'),nav=$('#navLinks');
function toggleNav(on){menu.setAttribute('aria-expanded',on);menu.setAttribute('aria-label',on?'Close navigation':'Open navigation');menu.innerHTML=icon(on?'close':'bars');nav.classList.toggle('active',on)}
menu.onclick=()=>toggleNav(!nav.classList.contains('active'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!e.composedPath().includes(menu))toggleNav(false)});
const theme=$('#theme');
function syncTheme(){
 const light=document.documentElement.dataset.theme==='light';
 theme.setAttribute('aria-label','Switch to '+(light?'dark':'light')+' theme');theme.innerHTML=icon(light?'moon':'sun');
 $('meta[name="theme-color"]').content=light?'#f6f9ff':'#070b13'
}
theme.onclick=()=>{let t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;try{localStorage.setItem('gzTheme',t)}catch(e){}syncTheme()};
syncTheme();
const index=[
 ...projects.map(p=>[p.title,p.tag,()=>openStory(p.id),p.short+' '+p.body.flat().join(' ')]),
 ...[['neural','Neural network'],['route','A* pathfinding'],['football','Football match engine']].map(([id,t])=>[t,'Interactive lab',()=>{showExperiment(id);jump('lab')}]),
 ...[['awards','Academic results','grades preliminaries secondary school HCI O-Level Higher Chinese'],['about','About me','journey HCI personality strengths interests'],['community','Leadership and community','theatre drama class leadership volunteering'],['service','Community service','volunteering Excolo computing Athena Chinese teaching CDAC'],['olympiad','National Olympiad in AI','NOAI'],['contact','Contact','contact github linkedin']].map(([id,t,k])=>[t,'Section',()=>jump(id),k]),
 ['Curriculum vitae','CV · PDF','files/Gao-Zhongreng-CV.pdf','resume'],
 ['UniMER research paper','NTU · PDF','files/UniMER.pdf'],
 ['Acting & directing','About me',()=>$('.theatre').scrollIntoView(),'Ni Guang 逆光 Huangcheng drama theatre singing running public speaking'],
 ...skills.map(([s,t],i)=>[s,'Skills',()=>{const d=$$('#skills details')[i];d.open=true;d.scrollIntoView({block:'center'})},t]),
 ...awards.map(row=>{
   const [year,name,group,n,result,kind]=row;
   return [name+(result?' · '+result:''),year+(n?' · PDF':''),n?'files/'+cert(n)+'.pdf':()=>revealEntry(row),[categories[group],kind==='event'?'Participation':'',n===8?'NOAI':n===9?'NRP UniMER':name.includes('Singapore Mathematical Olympiad')?'SMO':''].join(' ')]
 }),
 ['Education timeline','About me',()=>openDetails($('#education')),'Clementi Primary School Nan Hua Primary School GEP Hwa Chong Institution HCI High School JC CTP Computing Talent Programme'],
 ['Class leadership','About me',()=>openDetails($('#leadership')),'class monitor welfare secretary treasurer H2 Physics subject representative'],
 ...service.map(([year,title,role,hours])=>[title,year+' · '+hours+'h',()=>openDetails($('#volunteering')),role])
];
function search(){
 const q=$('#term').value.toLowerCase().trim();$('#hits').replaceChildren();
 index.filter(([t,k,f,s])=>[t,k,s].join(' ').toLowerCase().includes(q)).forEach(([t,k,f])=>{
  const link=elt(typeof f==='string'?'a':'button','result');
  link.append(elt('span','',t),elt('small','',k));if(typeof f==='string'){link.href=f;link.target='_blank';link.rel='noopener'}
  link.onclick=()=>{finder.close();if(typeof f==='function')f()};$('#hits').append(link)
 });
 if(!$('#hits').children.length)$('#hits').append(elt('p','','No matches. Try “robot”, “grades” or “Python”.'));
 $('#hits').scrollTop=0
}
$('#openSearch').onclick=()=>{$('#term').value='';search();finder.showModal();$('#term').focus()};
$('#term').oninput=search;$('#term').onkeydown=e=>{if(e.key==='Enter')$('.result')?.click();if(e.key==='ArrowDown'){e.preventDefault();$('.result')?.focus()}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(story.open)story.close();finder.open?finder.close():$('#openSearch').click()}});
const sections=$$('nav a').map(a=>$(a.hash));
function activeLink(){let el=sections.filter(s=>s.getBoundingClientRect().top<210).pop();$$('nav a').forEach(a=>{if(a.hash==='#'+el?.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',activeLink,{passive:true});activeLink();
const observer=new IntersectionObserver(items=>items.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');observer.unobserve(e.target)}}),{rootMargin:'0px 0px 3% 0px'});
$$('.feature,.project,.heading,.interests,.grades,.toolsList').forEach(el=>observer.observe(el));
$('#resetPath').addEventListener('click',()=>{timer++;walls=new Set(initial);route.clear();visited.clear();drawMap();pathStatus.textContent='Map reset. Select any empty cell to add or remove an obstacle.'});drawMap();
function chooseCell(i){cells.forEach((b,n)=>b.tabIndex=i===n?0:-1)}
chooseCell(0);
map.addEventListener('focusin',e=>{if(e.target.matches('.cell'))chooseCell(+e.target.dataset.index)});
map.addEventListener('keydown',e=>{
 const delta={ArrowUp:-W,ArrowDown:W,ArrowRight:1,ArrowLeft:-1}[e.key];
 if(!delta)return;
 e.preventDefault();const i=+e.target.dataset.index;let j=i+delta;
 while(j===start||j===goal)j+=delta;
 if(j>=0&&j<N&&(Math.abs(delta)===W||Math.floor(i/W)===Math.floor(j/W)))cells[j].focus()
});
