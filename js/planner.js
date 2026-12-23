document.addEventListener("DOMContentLoaded",()=>{
 const places=window.destinationData||[],key="exploreMaharashtraTrip";
 const choices=document.getElementById("plannerChoices"),list=document.getElementById("itineraryList"),empty=document.getElementById("plannerEmpty"),count=document.getElementById("tripCount");
 if(!choices||!list)return;
 function read(){try{const v=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(v)?v:[];}catch{return [];}}
 function save(ids){localStorage.setItem(key,JSON.stringify(ids));render();}
 function render(){
  const trip=read();choices.innerHTML=places.map(p=>`<div class="planner-choice"><span>${p.displayName||p.name}</span><button type="button" data-add="${p.id}">Add</button></div>`).join("");
  list.innerHTML=trip.map(id=>{const p=places.find(x=>x.id===id);return p?`<li>${p.displayName||p.name}<button class="remove-stop" type="button" data-remove="${id}" aria-label="Remove ${p.displayName||p.name}">Remove</button></li>`:"";}).join("");
  const n=list.children.length;count.textContent=`${n} ${n===1?"place":"places"}`;empty.hidden=n>0;
  choices.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>{const ids=read();if(!ids.includes(b.dataset.add)){ids.push(b.dataset.add);save(ids);}}));
  list.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>save(read().filter(id=>id!==b.dataset.remove))));
 }
 document.getElementById("clearTrip")?.addEventListener("click",()=>save([]));
 document.getElementById("printTrip")?.addEventListener("click",()=>window.print());
 render();
});
