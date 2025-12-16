async function load(){
try{
let r=await fetch("https://api.alquran.cloud/v1/surah");
if(!r.ok)throw new Error("HTTP error! status: "+r.status);
let j=await r.json();
let l=document.getElementById("list");
l.innerHTML="";
j.data.forEach(s=>{
let i=document.createElement("li");
i.innerText=s.number+" - "+s.name;
l.appendChild(i);
});
}catch(e){
let l=document.getElementById("list");
l.innerHTML="<li style='color:red;'>Error loading surahs. Please try again later.</li>";
console.error("Error loading surahs:",e);
}
}

// Load surahs when the page loads
window.addEventListener('DOMContentLoaded', load);
