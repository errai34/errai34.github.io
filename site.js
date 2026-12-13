'use strict';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const nav = one('#nav'), menu = one('#menu'), reader = one('#reader'), story = one('#story');
const grant = 'https://hai.stanford.edu/research/grant-programs/hoffman-yee-research-grants?section=2026-grant-recipients';
const center = 'https://hai.stanford.edu/centers-labs/center-for-decoding-the-universe';
const mars = 'https://www.linkedin.com/posts/ioana-ciuc%C4%83-11787025_mars-conference-2020-v1-activity-7447354285329350656-HL4P';
const seminar = 'https://cosmicai.org/hybrid-seminar-series/v/cosmic-codiscovery-with-ai-with-dr-ioana-ciuca-stanford-university';

// IDs are stable so that reordering the list never changes a project or CV link.
const papers = {
 discovery: ['2026','DiscoveryAgent: A Framework for Scientist-centric Agentic AI','Preprint','2611.21950'],
 gaia: ['2026','Towards Galactic archaeology with inferred ages of giant stars from Gaia spectra','MNRAS','2412.09040'],
 replication: ['2025','ReplicationBench: Can AI Agents Replicate Astrophysics Research Papers?','Preprint','2510.24591'],
 sparks: ['2025','Sparks of Science: Hypothesis Generation Using Structured Paper Data','Preprint','2504.12976'],
 merger: ['2024','Chasing the impact of the Gaia-Sausage-Enceladus merger on the formation of the Milky Way thick disc','MNRAS Letters','2211.01006'],
 pathfinder: ['2024','pathfinder: A Semantic Framework for Literature Review and Knowledge Discovery in Astronomy','ApJS','2408.01556'],
 bingo: ['2021','Unveiling the distinct formation pathways of the inner and outer discs of the Milky Way with Bayesian Machine Learning','MNRAS','2003.03316']
};
const paperURL = key => 'https://arxiv.org/abs/'+papers[key][3];
const paperRow = key => {
 const [year,title,venue] = papers[key];
 return '<a class="paper-row" href="'+paperURL(key)+'"><time>'+year+'</time><span>'+title+'</span><small>'+venue+'</small></a>';
};
one('#paper-list').innerHTML=Object.keys(papers).map(paperRow).join('');
const posts = [
  ["poem", "One Thousand and One Rooms", "29 Dec 2025", "poetry/one-thousand-and-one-rooms.html"],
  ["essay", "All The Big Stories", "20 Dec 2025", "all-the-big-stories/"],
  ["essay", "Reflections on the past year", "19 Oct 2025", "one-year/"],
  ["poem", "Immer Wo", "12 Oct 2025", "poetry/immer-wo.html"],
  ["science", "🤖 Mini-Transformer with NumPy: A Hands-On Tutorial", "10 Sep 2025", "mini-transformer-with-numpy-a-hands-on-tutorial/"],
  ["science", "Our story, gone supernova", "2 Jul 2025", "our-stories-the-roots/"],
  ["poem", "These are not just words", "24 Jun 2025", "poetry/these-are-not-just-words.html"],
  ["essay", "Se fue, se fue", "27 Apr 2025", "se-fue/"],
  ["essay", "How I learnt to love tech and why stories matter", "8 Jan 2025", "how-i-learnt-to-love-tech-and-why-stories-matter/"],
  ["science", "How I use AI in my research", "2 Jan 2025", "how-i-use-ai-in-my-research-2/"],
  ["essay", "To a city I love", "26 Dec 2024", "hey-san-francisco-2/"],
  ["poem", "Here's looking at you, kid", "14 Jul 2024", "poetry/heres-looking-at-you-kid.html"],
  ["poem", "astronomy - a love letter in three parts", "13 May 2024", "poetry/a-love-letter-in-three-parts.html"],
  ["science", "UniverseTBD: Big Bang done right", "31 Dec 2023", "universetbd-how-it-all-began/"],
  ["poem", "True Love", "6 Jan 2023", "poetry/true-love.html"]
];
const projects = {
 rubin: {
  paragraphs:[
   "It’s late in San Francisco and you’re just waking up in Bucharest. A few hours ago, something lit up in a distant galaxy. It’s already fading. I’m handing over to you. What have we learnt so far? What would you observe next?",
   "Rubin will send us millions of alerts a night. How do we keep track of what we’ve learnt about each object, what we’ve ruled out and where we disagree?",
   "I’m the project scientist on our Hoffman–Yee team at Stanford. We’re building an AI co-scientist to help you pick up where I left off. If two explanations still fit what we’ve seen, we want it to help us work out which observation could tell them apart."
  ],
  links:[['Our Stanford HAI Hoffman–Yee project',grant],['Vera C. Rubin Observatory','https://rubinobservatory.org/']]
 },
 agents: {
  paragraphs:[
   "I lead the Frontier AI pillar at Stanford’s Center for Decoding the Universe. I’m interested in how we build collaborative AI systems that help us discover something new and make sense of what we’ve found.",
   "With ReplicationBench, we started with science we’d already done. We worked with the authors of 20 astrophysics papers to design 111 research tasks. Could an AI agent reproduce a result and get there for the right reasons?",
   "When I went looking for nearby galaxies with DiscoveryAgent, some dwarf galaxies fooled us twice. We placed them too far away using their images alone, and again using their brightness alone. I asked DiscoveryAgent to use both. This time, our distance estimates improved.",
   "How did we know? We could check our estimates against redshifts measured from the galaxies’ spectra. What would convince us if we came across something we’d never seen before?"
  ],
  links:[['DiscoveryAgent',paperURL('discovery')],['ReplicationBench',paperURL('replication')],['Watch my CosmicAI seminar',seminar],['Sparks of Science',paperURL('sparks')],['HypoGen · Open data','https://huggingface.co/datasets/UniverseTBD/hypogen-dr1'],['Theoria · A personal essay','theoria/']]
 },
 galaxy: {
  paragraphs:[
   "A star’s chemistry tells us about the gas it formed from. By dating stars born at different times, we can follow how the gas in our Galaxy changed.",
   "During my PhD, I developed BINGO to estimate stellar ages. My collaborators and I used it to date 68,360 stars in the Milky Way. When we lined them up by age, we noticed something curious. Early in the Galaxy’s life, the iron abundance dropped before rising again.",
   "What could have diluted the gas? In a simulation of a galaxy much like our own, we saw the same pattern when a smaller galaxy brought in fresh gas and set off a burst of star formation. We think the Milky Way’s collision with Gaia–Sausage–Enceladus may have done much the same."
  ],
  links:[['The Gaia–Sausage–Enceladus merger',paperURL('merger')],['BINGO and the history of the Milky Way',paperURL('bingo')],['Stellar ages from Gaia spectra',paperURL('gaia')]]
 }
};
function researchPanel(key,button){
 const {paragraphs,links}=projects[key];
 const topic=button.querySelector('.topic').textContent;
 const question=button.querySelector('.question-text').textContent;
 const art=button.querySelector('.spot').className;
 return '<div class="'+art+'" aria-hidden="true"></div><div class="label">'+topic+'</div>'+
  '<h2 id="dialogtitle">'+question+'</h2><div class="prose">'+
  paragraphs.map(p=>'<p>'+p+'</p>').join('')+'</div><div class="resources">'+
  links.map(([label,url])=>'<a href="'+url+'">'+label+'</a>').join('')+'</div>';
}
const postLinks = posts.map(([type,title,date,url])=>`<a data-kind="${type}" href="${url}"><strong>${title}</strong><time>${date}</time></a>`).join('');
function externalLinks(scope){
 for(const link of scope.querySelectorAll('a[href^="https://"]')){
   link.target='_blank'; link.rel='noopener noreferrer';
 }
}
externalLinks(document);
const writing=`<div class="shelf">
 <h2 id="dialogtitle">Arcadia</h2>
 <div role="group" class="filters" aria-label="Filter writing">
  <button data-filter="all" aria-pressed="true">All writing</button>
  <button data-filter="poem" aria-pressed="false">Poetry</button>
  <button data-filter="essay" aria-pressed="false">Essays</button>
  <button data-filter="science" aria-pressed="false">Science</button>
 </div>
 <div id="writing-list">${postLinks}</div>
 <span role="status" class="sr" id="count"></span>
 <a class="textlink" href="poetry/index.html">Poetry collection</a>
</div>`;
function setupFilters(){
all('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  let count=0;
  for(const link of all('[data-kind]')){
    link.hidden=button.dataset.filter!=='all' && button.dataset.filter!==link.dataset.kind;
    if(!link.hidden)count++;
  }
  one('#count').textContent=count+' pieces shown';
}));
}
function toggleMenu(open){
 menu.setAttribute('aria-expanded',String(open)); nav.classList.toggle('open',open);
 menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.addEventListener('click',()=>{
 const willOpen=!nav.classList.contains('open');
 toggleMenu(willOpen);
 if(willOpen)nav.querySelector('a')?.focus({preventScroll:true});
});
document.addEventListener('click',event=>{if(!menu.contains(event.target))toggleMenu(false)});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
document.addEventListener('focusin',event=>{if(!event.target.closest('.masthead')) toggleMenu(false)});
const themeButton=one('#night');
function setTheme(night){
 const title=night?'Switch to day mode':'Switch to night mode';
 document.documentElement.dataset.theme=night?'night':'day';
 themeButton.setAttribute('title',title); themeButton.setAttribute('aria-label',title);
 themeButton.innerHTML=night?'<svg class="icon" aria-hidden="true"><use href="#sun"/></svg>':'<svg class="icon" aria-hidden="true"><use href="#moon"/></svg>';
 one('meta[name=theme-color]').content=night?'#0d1321':'#fcf8f1';
}
setTheme(document.documentElement.dataset.theme==='night');
themeButton.onclick=()=>{
 setTheme(document.documentElement.dataset.theme!=='night');
 try{localStorage.setItem('jo-light',document.documentElement.dataset.theme)}catch{}
};
const cvEntry = (date,head,line) => '<div class="entry"><small>'+date+'</small><div><strong>'+head+'</strong><p>'+line+'</p></div></div>';
const cvPanel = () => `<div class="cv-sheet">
 <div class="label">Selected CV · December 2026</div>
 <h2 id="dialogtitle">Ioana Ciucă</h2>
 <p class="position">Physical Science Research Scientist · Stanford University</p>
 <p class="institute">Kavli Institute for Particle Astrophysics and Cosmology · Stanford HAI affiliate</p>
 <div class="cv-links">
  <a href="mailto:iciuca@stanford.edu">iciuca@stanford.edu</a>
  <a href="https://scholar.google.com/citations?user=tvfcVIgAAAAJ&amp;hl=en">Google Scholar</a>
  <a href="https://orcid.org/0000-0001-6823-5453">ORCID</a>
 </div>
 <div class="cv-actions">
  <a id="download-cv" class="solid" download="Ioana-Ciuca-Selected-CV-December-2026.pdf">Download one-page PDF</a>
  <button type="button" class="textlink" id="print">Print CV</button>
 </div>
 <div class="invitation">
  <div><div class="label">MARS 2026 · Invited talk</div>
   <a href="${mars}" aria-label="Cosmic Co-Discovery with AI. Read my reflection on MARS 2026.">Cosmic Co-Discovery with AI</a>
  </div>
  <small>Ojai, California · March 2026</small>
 </div>
 <h3>Research leadership</h3>
 ${cvEntry('Nov 2026 – present','Project Scientist · <a href="'+grant+'">Stanford HAI Hoffman–Yee Research Grant</a>','I coordinate a team building AI to help astronomers weigh competing explanations for alerts from the Vera C. Rubin Observatory.')}
 ${cvEntry('Oct 2024 – present','Frontier AI Pillar Coordinator · <a href="'+center+'">Center for Decoding the Universe, Stanford</a>','I guided DiscoveryAgent’s search for nearby galaxies and supervised ReplicationBench, a test of AI agents on 20 astrophysics papers.')}
 ${cvEntry('Apr 2023 – present','Co-Founder and Lead-in-Service · <a href="https://universetbd.org/">UniverseTBD</a>','I lead an open research lab with more than 30 contributors across four continents.')}
 <h3>Selected funding</h3>
 ${cvEntry('2026','Stanford HAI Hoffman–Yee','Project Scientist · $500,000 first-year team award')}
 ${cvEntry('2026','NASA Nancy Grace Roman Space Telescope','R-HIVE · Co-Investigator · $450,000 team award')}
 <h3>Selected publications</h3>
 <div class="pubs">${['discovery','replication','merger','bingo'].map(paperRow).join('')}</div>
 <h3>Education</h3>
 ${cvEntry('2016–2020','PhD in Astrophysics · University College London','<em>Inference in the Milky Way in the Gaia era</em> · Supervisor Daisuke Kawata')}
</div>`;
const contact=`<div class="label">Get in touch</div><h2 id="dialogtitle">Write to me</h2><a class="textlink address" href="mailto:iciuca@stanford.edu">iciuca@stanford.edu</a><div class="actions"><a class="solid" href="mailto:iciuca@stanford.edu">Open mail app</a><button class="textlink" id="copy">Copy email</button></div><div id="notice" role="status" class="notice"></div>`;
// Direct links to each reading panel work in the single file and on a server.
const routes = {cv:'#cv',rubin:'#rubin',agents:'#ai-for-science',galaxy:'#galactic-archaeology',writing:'#writing',contact:'#contact'};
let trigger = null;
let currentReturn = '';
function openStory(button){
 const key=button.dataset.open;
 trigger=button;
 reader.dataset.current=key;
 story.innerHTML=key==='contact'?contact:key==='cv'?cvPanel():key==='writing'?writing:researchPanel(key,button);
 externalLinks(story);
 if(key==='writing')setupFilters();
 if(key==='cv'){
  one('#download-cv').href=one('#cv-link').getAttribute('href');
  one('#print').onclick=()=>window.print();
 }
 if(key==='contact')one('#copy').onclick=async()=>{
   const target=one('#notice');
   let success=false;
   try{await navigator.clipboard.writeText('iciuca@stanford.edu');success=true}catch{
     const email=one('.address');
     if(!email)return;
     const range=document.createRange();range.selectNodeContents(email);
     const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
     try{success=document.execCommand('copy')}catch{}
   }
   target.textContent=success?'Email address copied.':'Address selected. Use your device’s copy command.';
 };
 if(!reader.open)reader.showModal();
 reader.scrollTop=0;
}
const panels=all('[data-open]');
function goToPanel(button){
 currentReturn=location.hash;
 const fragment=routes[button.dataset.open];
 try{history.pushState({panel:fragment,from:currentReturn},'',fragment)}catch{}
 toggleMenu(false);
 openStory(button);
}
for(const button of panels){
 button.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  if(button.id==='cv-link'&&!reader.showModal)return;
  e.preventDefault();
  goToPanel(button);
 });
}
function dismiss(){
 if(!reader.open)return;
 const key=reader.dataset.current;
 if(location.hash===routes[key]){
  // Go back only if this page created the entry. A deep link stays on the site.
  if(history.state?.panel===location.hash)history.back();
  else try{history.replaceState(null,'',currentReturn || location.pathname + location.search)}catch{}
 }
 reader.close();
}
reader.addEventListener('cancel',event=>{event.preventDefault();dismiss()});
reader.addEventListener('click',e=>{if(e.target===reader||e.target.closest('.close'))dismiss()});
reader.addEventListener('close',()=>{
 if(reader.open)return;
 if(trigger?.getClientRects().length)trigger.focus({preventScroll:true});
 else menu.focus({preventScroll:true});
 trigger=null;
});
function syncDialog(){
 const button=panels.find(b=>routes[b.dataset.open]===location.hash);
 if(button){
  if(reader.open&&button.dataset.open===reader.dataset.current)return;
  currentReturn=history.state?.from||'';
  openStory(button);
 }else if(reader.open)reader.close();
}
window.addEventListener('popstate',syncDialog);
window.addEventListener('hashchange',syncDialog);
syncDialog();
// Native section links still work when scripts are disabled. Embedded readers
// may send a fragment click to the container instead of this document.
const anchors=all('nav a[href^="#"]');
const sections=anchors.map(a=>document.getElementById(a.hash.slice(1)));
function currentSection(){
 const y=window.innerHeight*.40;
 const atBottom=window.scrollY>0 && window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3;
 for(let i=0;i<anchors.length;i++){
   const bounds=sections[i].getBoundingClientRect();
   const active=atBottom?anchors[i].hash==='#about':bounds.top<=y && bounds.bottom>y;
   if(active)anchors[i].setAttribute('aria-current','location');
   else anchors[i].removeAttribute('aria-current');
 }
}
for(const link of all('a[href^="#"]')){
 link.addEventListener('click',e=>{
   if(e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)return;
   const section=document.getElementById(link.hash.slice(1));
   if(!section)return;
   e.preventDefault();
   toggleMenu(false);
   if(location.hash!==link.hash){
     try{history.pushState(null,'',link.hash)}catch{}
   }
   section.focus({preventScroll:true});
   section.scrollIntoView({block:'start',inline:'nearest'});
   currentSection();
 });
}
window.addEventListener('scroll',currentSection,{passive:true});
window.addEventListener('resize',currentSection);
window.addEventListener('hashchange',currentSection);
currentSection();
