const cards=[...document.querySelectorAll('.product-card')];
const filters=[...document.querySelectorAll('.filter')];
const search=document.querySelector('#search');
const count=document.querySelector('#results-count');
let activeFilter='all';
function updateCards(){const query=(search?.value||'').trim().toLocaleLowerCase('pt-BR');let visible=0;cards.forEach(card=>{const categories=card.dataset.category.split(' ');const matchesFilter=activeFilter==='all'||categories.includes(activeFilter);const matchesSearch=!query||card.dataset.search.toLocaleLowerCase('pt-BR').includes(query)||card.innerText.toLocaleLowerCase('pt-BR').includes(query);const show=matchesFilter&&matchesSearch;card.hidden=!show;if(show)visible++});count.textContent=`${visible} ${visible===1?'referência visual':'referências visuais'}`}
filters.forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.filter;filters.forEach(item=>{const selected=item===button;item.classList.toggle('is-active',selected);item.setAttribute('aria-pressed',String(selected))});updateCards()}));
search?.addEventListener('input',updateCards);
const models=[
  {title:'Dourado & azul',image:'assets/gil-post-06.jpg',description:'Relógio Orient dourado com mostrador azul, em foto publicada pela Gil Relógios. Consulte a equipe sobre referência exata, disponibilidade e valor.',message:'Oi, vi na vitrine-conceito o Orient dourado com mostrador azul. Vocês podem confirmar o modelo, o valor e se está disponível?\n\nPrévia conceitual independente.'},
  {title:'Detalhes verdes',image:'assets/gil-post-03.jpg',description:'Relógio Orient de aço com mostrador escuro e detalhes verdes, conforme a imagem publicada. Confirme especificações e disponibilidade com a loja.',message:'Oi, vi na vitrine-conceito a referência Orient com detalhes verdes. Vocês podem me passar o modelo e confirmar se está disponível?\n\nPrévia conceitual independente.'},
  {title:'Esportivo escuro',image:'assets/gil-post-04.jpg',description:'Relógio Orient de mostrador escuro e pulseira de aço, em publicação da loja. As características e a disponibilidade precisam ser confirmadas.',message:'Oi, vi na vitrine-conceito a referência Orient de mostrador escuro. Vocês podem confirmar o modelo e a disponibilidade?\n\nPrévia conceitual independente.'},
  {title:'Clássico dourado',image:'assets/gil-post-05.jpg',description:'Relógio Orient dourado com mostrador escuro, em foto publicada pela loja. Consulte a equipe para confirmar detalhes e disponibilidade.',message:'Oi, vi na vitrine-conceito o Orient dourado de mostrador escuro. Vocês podem confirmar o modelo e a disponibilidade?\n\nPrévia conceitual independente.'},
  {title:'Aço e mostrador escuro',image:'assets/gil-post-02.jpg',description:'Relógio Orient de aço com mostrador escuro e submostradores visíveis na foto. Consulte a equipe sobre o modelo exato e as especificações.',message:'Oi, vi na vitrine-conceito a referência Orient de aço com mostrador escuro. Vocês podem me passar o modelo e confirmar se está disponível?\n\nPrévia conceitual independente.'}
];
const dialog=document.querySelector('#product-dialog');
const dialogImage=document.querySelector('#dialog-image');
const dialogTitle=document.querySelector('#dialog-title');
const dialogDescription=document.querySelector('#dialog-description');
const dialogContact=document.querySelector('#dialog-contact');
document.querySelectorAll('[data-product]').forEach(button=>button.addEventListener('click',()=>{const product=models[Number(button.dataset.product)];if(!product||!dialog)return;dialogImage.src=product.image;dialogImage.alt=product.title;dialogTitle.textContent=product.title;dialogDescription.textContent=product.description;dialogContact.href=`https://wa.me/5584988542790?text=${encodeURIComponent(product.message)}`;dialog.showModal()}));
document.querySelector('.dialog-close')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
