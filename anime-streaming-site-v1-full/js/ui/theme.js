function toggleTheme(){
const t=localStorage.getItem('theme')==='dark'?'light':'dark';
localStorage.setItem('theme',t);applyTheme();
}
function applyTheme(){
document.body.className=localStorage.getItem('theme')||'dark';
}