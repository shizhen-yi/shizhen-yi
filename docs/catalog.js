'use strict';
const rows=[...document.querySelectorAll('article')];
function select(row){
 for(const item of rows)item.classList.toggle('active',row===item);
 const img=document.querySelector('#preview');
 img.src=row.querySelector('img').src;
 img.alt=row.querySelector('b').textContent;
 document.querySelector('#plateID').textContent=row.querySelector('.number').textContent+' / 08';
 document.querySelector('#illustration').href=row.querySelector('.cta').href;
 document.querySelector('#detail').replaceChildren(row.querySelector('.caption').cloneNode(true));
}
for(const row of rows){
 row.addEventListener('pointerenter',()=>select(row));
 row.addEventListener('focusin',()=>select(row));
}
select(rows.find(r=>'#'+r.id===location.hash)||rows[0]);
document.documentElement.classList.add('js');
