/* MENU PAGE - FILTER STATE */
const state={q:'',type:'all',cat:'all'};
const cats=['all',...new Set(MENU.map(d=>d.category))];
/* MENU PAGE - BUTTON BUILDER */
const chips=(el,list,key,label)=>$(el).innerHTML=list.map(v=>`<button data-key="${key}" data-v="${v}" aria-pressed="${state[key]===v}">${label(v)}</button>`).join('');
/* MENU PAGE - SEARCH + DIET + CATEGORY, COMBINED */
function render(){
 chips('#types',['all','veg','nonveg'],'type',v=>v==='all'?'All':TYPE[v]);
 chips('#cats',cats,'cat',v=>v==='all'?'All categories':v);
 const list=MENU.filter(d=>(state.type==='all'||d.type===state.type)&&(state.cat==='all'||d.category===state.cat)&&d.name.toLowerCase().includes(state.q));
 $('#count').textContent=`Showing ${list.length} of ${MENU.length} dishes`;
 $('#grid').innerHTML=list.map(card).join('')||'<p class="empty">No dishes match. Try another name or clear the filters.</p>';
}
$('#total').textContent=MENU.length;
$('#search').oninput=e=>{state.q=e.target.value.trim().toLowerCase();render()};
$('.filters').onclick=e=>{const b=e.target.dataset;if(b.key){state[b.key]=b.v;render()}};
$('#clear').onclick=()=>{Object.assign(state,{q:'',type:'all',cat:'all'});$('#search').value='';render()};
render();
