async function load(){
let r=await fetch("https://api.alquran.cloud/v1/surah");
let j=await r.json();
let l=document.getElementById("list");
l.innerHTML="";
j.data.forEach(s=>{
let i=document.createElement("li");
i.innerText=s.number+" - "+s.name;
l.appendChild(i);
});
}

// Load surahs when the page loads
window.addEventListener('DOMContentLoaded', load);
