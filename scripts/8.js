
(function(){
 const pages=['homePage','resourcesPage','grammarPage','readingPage','quizPage','toolsPage','aboutPage','adminPage'];
 function showPage(id){
   pages.forEach(p=>{const el=document.getElementById(p);if(el)el.hidden=(p!==id);});
   document.querySelectorAll('.hub-nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.page===id));
   window.scrollTo({top:0,behavior:'smooth'});
 }
 document.querySelectorAll('.hub-nav-btn').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
 document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.goto)));
 document.querySelectorAll('[data-class]').forEach(b=>b.addEventListener('click',()=>{
   window.selectedResourceClass=b.dataset.class;
   const info=document.getElementById('resourceInfo');
   info.innerHTML='<span>📂</span><strong>'+b.dataset.class+' selected</strong><p>नीचे उपलब्ध Notes, Worksheets और PDFs देखें।</p>';
   if(window.loadPublicResources) window.loadPublicResources();
   info.scrollIntoView({behavior:'smooth',block:'nearest'});
 }));
 const requestedPage=location.hash.slice(1);
 showPage(pages.includes(requestedPage)?requestedPage:'homePage');
})();
