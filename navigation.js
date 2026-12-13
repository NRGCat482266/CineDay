'use strict';
// Navigation is independent of the movie catalogue and network requests.
const pages = {calendar:'calendarPage',editor:'editor',marathon:'marathonPage',settings:'settingsPage'};
let currentPage = 'calendar';
const routeNames = {calendar:'kalendarz',editor:'seans',marathon:'maratony',settings:'ustawienia'};
function pageFromHash(){return Object.keys(routeNames).find(k=>routeNames[k]===location.hash.slice(1))||'calendar'}
function showPage(page,updateHash=true){
  if(!Object.prototype.hasOwnProperty.call(pages,page))page='calendar';
  currentPage=page;
  for(const [key,id] of Object.entries(pages)){
    document.getElementById(id).hidden=key!==page;
    const tab=document.getElementById('tab-'+key);
    tab.classList.toggle('active',key===page);
    if(key===page)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current');
  }
  if(updateHash&&location.hash!=='#'+routeNames[page]){
    try{history.pushState(null,'','#'+routeNames[page])}catch(e){location.hash=routeNames[page]}
  }
  window.scrollTo(0,0);
}
for(const key of Object.keys(pages))document.getElementById('tab-'+key).addEventListener('click',()=>showPage(key));
window.addEventListener('hashchange',()=>showPage(pageFromHash(),false));
window.addEventListener('popstate',()=>showPage(pageFromHash(),false));
showPage(pageFromHash(),false);
window.addEventListener('load',()=>{if(!window.cineReady){document.getElementById('startup').textContent='Nie udało się uruchomić całej aplikacji. Sprawdź, czy index.html, navigation.js, app.js i style.css znajdują się w tym samym folderze.'}});
