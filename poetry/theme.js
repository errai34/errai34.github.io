'use strict';
const one = selector => document.querySelector(selector);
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
