function getAnime(){return JSON.parse(localStorage.getItem('anime'))||[]}
function saveAnime(a){localStorage.setItem('anime',JSON.stringify(a))}
function addAnime(){
const n=animeName.value,l=animeLink.value;
if(!n||!l)return;
const a=getAnime();a.push({name:n,link:l});saveAnime(a);
renderAnime(true);
}
function removeAnime(i){
const a=getAnime();a.splice(i,1);saveAnime(a);renderAnime(true);
}
function renderAnime(r){
const d=document.getElementById('animeList');if(!d)return;d.innerHTML='';
getAnime().forEach((x,i)=>{
d.innerHTML+=`<div class='card'><b>${x.name}</b><br><a href='${x.link}' target='_blank'>Watch</a>${r?`<button onclick='removeAnime(${i})'>❌</button>`:''}</div>`;
});
}