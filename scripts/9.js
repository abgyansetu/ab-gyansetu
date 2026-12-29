
(function(){
 const SUPABASE_URL='https://jstolroyvfsomlrnigxr.supabase.co';
 const SUPABASE_KEY='sb_publishable_2p4GqebZdKxyWVnrvLmRow_YX_-u-3E';
 const ADMIN_UID='c4f5bcc8-ffbf-4615-bbf6-da1d83cd2996';
 let client=null, recovery=false;
 const $=id=>document.getElementById(id);
 function showLogin(){ $('adminLoginPanel').hidden=false;$('resetPasswordPanel').hidden=true;$('adminDashboard').hidden=true; }
 function showReset(){ $('adminLoginPanel').hidden=true;$('resetPasswordPanel').hidden=false;$('adminDashboard').hidden=true; }
 function showDashboard(user){ currentAdmin=user; $('adminLoginPanel').hidden=true;$('resetPasswordPanel').hidden=true;$('adminDashboard').hidden=false;$('adminSignedInEmail').textContent=user.email||'Admin signed in'; loadAdminResources(); }
 function status(id,msg,type=''){const e=$(id);e.textContent=msg;e.className='auth-status '+type;}
 function recoveryLink(){const h=new URLSearchParams(location.hash.replace(/^#/,''));return h.get('type')==='recovery';}

 const BUCKET='learning-resources';
 let currentAdmin=null;
 const safeText=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 async function addABGyanSetuFrame(pdfDoc){
  const {StandardFonts,rgb,degrees}=PDFLib;
  const regular=await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold=await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const navy=rgb(0.055,0.19,0.32),gold=rgb(0.78,0.59,0.23),muted=rgb(0.30,0.38,0.46);
  const topText='AB GYANSETU  ·  LEARN  ·  PRACTISE  ·  ASSESS  ·  GROW';
  const sideText='AB GYANSETU  ·  LEARN  ·  PRACTISE  ·  GROW';
  for(const page of pdfDoc.getPages()){
   const {width,height}=page.getSize(),outer=7,inner=12;
   page.drawRectangle({x:outer,y:outer,width:width-outer*2,height:height-outer*2,borderColor:navy,borderWidth:0.75});
   page.drawRectangle({x:inner,y:inner,width:width-inner*2,height:height-inner*2,borderColor:gold,borderWidth:0.4});
   const tw=bold.widthOfTextAtSize(topText,4.15);
   page.drawText(topText,{x:Math.max(18,(width-tw)/2),y:height-10.2,size:4.15,font:bold,color:muted,opacity:0.82});
   const sw=regular.widthOfTextAtSize(sideText,3.8);
   page.drawText(sideText,{x:3.2,y:(height-sw)/2,size:3.8,font:regular,color:muted,opacity:0.78,rotate:degrees(90)});
   page.drawText(sideText,{x:width-3.2,y:(height+sw)/2,size:3.8,font:regular,color:muted,opacity:0.78,rotate:degrees(-90)});
  }
 }
 function uploadStatus(msg,type=''){const e=$('resourceUploadStatus');if(e){e.textContent=msg;e.className='auth-status '+type;}}
 function publicCard(r){
  const {data}=client.storage.from(BUCKET).getPublicUrl(r.storage_path);
  const readUrl=data.publicUrl;
  return `<article class="resource-public-card"><h3>${safeText(r.title)}</h3><p>${safeText(r.class_name)} · ${safeText(r.subject)} · ${safeText(r.resource_type)}</p>${r.chapter?`<p>${safeText(r.chapter)}</p>`:''}${r.description?`<p>${safeText(r.description)}</p>`:''}<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="resource-link-btn" type="button" data-branded-read="1" data-storage-path="${safeText(r.storage_path)}" data-file-title="${safeText(r.title||'learning-resource')}">Read Online ↗</button>${r.allow_download?`<button class="resource-link-btn" type="button" data-branded-download="${safeText(r.id)}" data-storage-path="${safeText(r.storage_path)}" data-file-title="${safeText(r.title||'learning-resource')}">Download PDF ↓</button>`:''}</div></article>`;
 }
 async function loadPublicResources(){
  const box=$('publicResourceList');if(!box||!client)return;
  const cls=window.selectedResourceClass;
  if(!cls||cls==='Classes 6–12'){box.innerHTML='<div class="resource-empty">Choose Class 1–12 to view available resources.</div>';return;}
  box.innerHTML='<div class="resource-empty">Loading resources…</div>';
  let q=client.from('learning_resources').select('id,title,class_name,subject,resource_type,chapter,description,storage_path,allow_download').eq('is_published',true).eq('class_name',cls).order('created_at',{ascending:false});
  const sub=$('publicSubjectFilter')?.value,typ=$('publicTypeFilter')?.value;
  if(sub)q=q.eq('subject',sub);if(typ)q=q.eq('resource_type',typ);
  const {data,error}=await q;
  if(error){box.innerHTML='<div class="resource-empty">Resources are being set up. Please try again later.</div>';return;}
  box.innerHTML=data&&data.length?data.map(publicCard).join(''):'<div class="resource-empty">No published resources for this class yet.</div>';
  box.querySelectorAll('[data-branded-read]').forEach(btn=>btn.addEventListener('click',async()=>{
   let viewWin=null;try{viewWin=window.open('about:blank','_blank');}catch(e){}
   const original=btn.textContent;btn.disabled=true;btn.textContent='Preparing watermarked view…';
   try{
    if(!window.PDFLib)throw new Error('PDF branding library could not load. Please refresh the page.');
    const {data:publicData}=client.storage.from(BUCKET).getPublicUrl(btn.dataset.storagePath);
    const response=await fetch(publicData.publicUrl,{cache:'no-store'});
    if(!response.ok)throw new Error('PDF could not be fetched ('+response.status+').');
    const pdfDoc=await PDFLib.PDFDocument.load(await response.arrayBuffer());
    await addABGyanSetuFrame(pdfDoc);
    const blob=new Blob([await pdfDoc.save()],{type:'application/pdf'});
    const url=URL.createObjectURL(blob);
    if(viewWin&&!viewWin.closed){viewWin.location.href=url;}else{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.click();}
    (window.__abGyanSetuWatermarkedUrls||(window.__abGyanSetuWatermarkedUrls=[])).push(url);
    btn.textContent='Opened ✓';setTimeout(()=>{btn.textContent=original;btn.disabled=false;},1800);
   }catch(err){if(viewWin&&!viewWin.closed)viewWin.close();alert('Watermarked PDF could not be opened: '+err.message);btn.textContent=original;btn.disabled=false;}
  }));
  box.querySelectorAll('[data-branded-download]').forEach(btn=>btn.addEventListener('click',async()=>{
   const original=btn.textContent;btn.disabled=true;btn.textContent='Preparing branded PDF…';
   try{
    if(!window.PDFLib)throw new Error('PDF branding library could not load. Please refresh the page and try again.');
    const path=btn.dataset.storagePath;
    const {data:publicData}=client.storage.from(BUCKET).getPublicUrl(path);
    const response=await fetch(publicData.publicUrl,{cache:'no-store'});
    if(!response.ok)throw new Error('Original PDF could not be fetched ('+response.status+').');
    const bytes=await response.arrayBuffer();
    const pdfDoc=await PDFLib.PDFDocument.load(bytes);
    await addABGyanSetuFrame(pdfDoc);
    const brandedBytes=await pdfDoc.save();
    const blob=new Blob([brandedBytes],{type:'application/pdf'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');
    const clean=(btn.dataset.fileTitle||'learning-resource').replace(/[^a-z0-9_-]+/gi,'_');
    a.href=url;a.download=clean+'_AB_GyanSetu.pdf';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    btn.textContent='Downloaded ✓';setTimeout(()=>{btn.textContent=original;btn.disabled=false;},1800);
   }catch(err){alert('Branded PDF download failed: '+err.message);btn.textContent=original;btn.disabled=false;}
  }));
 }
 window.loadPublicResources=loadPublicResources;
 async function loadAdminResources(){
  const box=$('adminResourceList');if(!box||!client)return;
  box.textContent='Loading…';
  const {data,error}=await client.from('learning_resources').select('*').order('created_at',{ascending:false});
  if(error){box.textContent='Could not load resources: '+error.message;return;}
  if(!data.length){box.innerHTML='<div class="resource-empty">No resources uploaded yet.</div>';return;}
  box.innerHTML=data.map(r=>`<div class="resource-admin-row"><div><strong>${safeText(r.title)}</strong><small>${safeText(r.class_name)} · ${safeText(r.subject)} · ${safeText(r.resource_type)} · ${r.is_published?'Published':'Draft'} · Download ${r.allow_download?'ON':'OFF'}</small></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-toggle-resource="${r.id}" data-published="${r.is_published}">${r.is_published?'Unpublish':'Publish'}</button><button type="button" data-toggle-download="${r.id}" data-allowed="${r.allow_download}">${r.allow_download?'Turn download OFF':'Turn download ON'}</button><button type="button" data-delete-resource="${r.id}" data-path="${safeText(r.storage_path)}">Delete</button></div></div>`).join('');
  box.querySelectorAll('[data-toggle-download]').forEach(btn=>btn.addEventListener('click',async()=>{
   const next=btn.dataset.allowed!=='true';
   const {error}=await client.from('learning_resources').update({allow_download:next}).eq('id',btn.dataset.toggleDownload);
   if(error)alert('Download setting update failed: '+error.message);else{await loadAdminResources();await loadPublicResources();}
  }));
  box.querySelectorAll('[data-toggle-resource]').forEach(btn=>btn.addEventListener('click',async()=>{
   const next=btn.dataset.published!=='true';
   const {error}=await client.from('learning_resources').update({is_published:next}).eq('id',btn.dataset.toggleResource);
   if(error)alert('Update failed: '+error.message);else{await loadAdminResources();await loadPublicResources();}
  }));
  box.querySelectorAll('[data-delete-resource]').forEach(btn=>btn.addEventListener('click',async()=>{
   if(!confirm('Delete this resource permanently?'))return;
   const id=btn.dataset.deleteResource,path=btn.dataset.path;
   const rm=await client.storage.from(BUCKET).remove([path]);
   if(rm.error){alert('File delete failed: '+rm.error.message);return;}
   const {error}=await client.from('learning_resources').delete().eq('id',id);
   if(error)alert('Record delete failed: '+error.message);else{await loadAdminResources();await loadPublicResources();}
  }));
 }
 async function uploadResource(){
  const title=$('resourceTitle').value.trim(),cls=$('resourceClass').value,subject=$('resourceSubject').value,type=$('resourceType').value,file=$('resourceFile').files[0];
  if(!title||!cls||!subject||!type||!file){uploadStatus('Please complete title, class, subject, type and select a PDF.','error');return;}
  if(file.type!=='application/pdf'&&!file.name.toLowerCase().endsWith('.pdf')){uploadStatus('Only PDF files are allowed.','error');return;}
  if(file.size>20*1024*1024){uploadStatus('File is larger than 20 MB. Please upload a smaller PDF.','error');return;}
  const btn=$('uploadResourceBtn');btn.disabled=true;btn.textContent='Uploading…';uploadStatus('Uploading PDF to storage…');
  const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
  const path=`${cls.toLowerCase().replaceAll(' ','-')}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
  let uploadFile=file;
  try{
   // Store the original upload unchanged. The single AB GyanSetu watermark is applied
   // only when a student uses the branded Download PDF action, avoiding duplicate marks.
  }catch(err){
   btn.disabled=false;btn.textContent='Upload PDF';uploadStatus('PDF branding failed: '+err.message+' No file was uploaded.','error');return;
  }
  const up=await client.storage.from(BUCKET).upload(path,uploadFile,{contentType:'application/pdf',upsert:false});
  if(up.error){btn.disabled=false;btn.textContent='Upload PDF';uploadStatus('Upload failed: '+up.error.message,'error');return;}
  const row={title,class_name:cls,subject,resource_type:type,chapter:$('resourceChapter').value.trim()||null,description:$('resourceDescription').value.trim()||null,storage_path:path,is_published:$('resourcePublished').checked,allow_download:true,created_by:currentAdmin.id};
  const ins=await client.from('learning_resources').insert(row);
  if(ins.error){
   await client.storage.from(BUCKET).remove([path]);
   btn.disabled=false;btn.textContent='Upload PDF';uploadStatus('File uploaded but database entry failed: '+ins.error.message,'error');return;
  }
  $('resourceTitle').value='';$('resourceChapter').value='';$('resourceDescription').value='';$('resourceFile').value='';
  btn.disabled=false;btn.textContent='Upload PDF';uploadStatus('PDF uploaded successfully.','success');
  await loadAdminResources();await loadPublicResources();
 }
 async function init(){
  if(!window.supabase){status('adminAuthStatus','Secure login service did not load. Refresh the page.','error');return;}
  client=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  window.abGrammarClient=()=>client; window.abGrammarAdmin=()=>currentAdmin;
  recovery=recoveryLink();
  if(recovery){showReset();status('resetPasswordStatus','Password reset link opened. Set your new password.','success');}
  client.auth.onAuthStateChange(async(event,session)=>{
   if(event==='PASSWORD_RECOVERY'){recovery=true;showReset();status('resetPasswordStatus','Reset link verified. Set your new password.','success');return;}
   if(session&&session.user&&!recovery){
    if(session.user.id===ADMIN_UID)showDashboard(session.user);
    else{await client.auth.signOut();showLogin();status('adminAuthStatus','This account is not authorised for administration.','error');}
   }
  });
  const {data,error}=await client.auth.getSession();
  if(error){status('adminAuthStatus',error.message,'error');return;}
  if(data.session&&data.session.user&&!recovery){
   if(data.session.user.id===ADMIN_UID)showDashboard(data.session.user);
   else{await client.auth.signOut();status('adminAuthStatus','This account is not authorised for administration.','error');}
  }
 }
 $('adminLoginBtn').addEventListener('click',async()=>{
  if(!client)return status('adminAuthStatus','Please wait for secure login to load.','error');
  const email=$('adminEmail').value.trim(),password=$('adminPassword').value;
  if(!email||!password)return status('adminAuthStatus','Enter email and password.','error');
  const b=$('adminLoginBtn');b.disabled=true;b.textContent='Signing in…';
  const {data,error}=await client.auth.signInWithPassword({email,password});
  b.disabled=false;b.textContent='Sign in';
  if(error)return status('adminAuthStatus',error.message,'error');
  if(data.user&&data.user.id===ADMIN_UID){showDashboard(data.user);status('adminAuthStatus','Signed in successfully.','success');}
  else{await client.auth.signOut();status('adminAuthStatus','This account is not authorised for administration.','error');}
 });
 $('forgotPasswordBtn').addEventListener('click',async()=>{
  if(!client)return status('adminAuthStatus','Please wait for secure login to load.','error');
  const email=$('adminEmail').value.trim();if(!email)return status('adminAuthStatus','Enter your admin email first.','error');
  const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname+'#adminPage'});
  status('adminAuthStatus',error?error.message:'Password reset email sent. Open the newest email link on this website.',error?'error':'success');
 });
 $('saveNewPasswordBtn').addEventListener('click',async()=>{
  const p=$('newAdminPassword').value,c=$('confirmAdminPassword').value;
  if(p.length<8)return status('resetPasswordStatus','Use at least 8 characters.','error');
  if(p!==c)return status('resetPasswordStatus','Passwords do not match.','error');
  const b=$('saveNewPasswordBtn');b.disabled=true;b.textContent='Updating…';
  const {error}=await client.auth.updateUser({password:p});
  b.disabled=false;b.textContent='Update password';
  if(error)return status('resetPasswordStatus',error.message,'error');
  recovery=false;$('newAdminPassword').value='';$('confirmAdminPassword').value='';
  status('resetPasswordStatus','Password updated. You can now sign in with the new password.','success');
  await client.auth.signOut();setTimeout(showLogin,1200);
 });
 $('adminSignOutBtn').addEventListener('click',async()=>{if(client)await client.auth.signOut();currentAdmin=null;showLogin();status('adminAuthStatus','Signed out successfully.','success');});
 $('uploadResourceBtn').addEventListener('click',uploadResource);
 $('refreshResourcesBtn').addEventListener('click',loadAdminResources);
 $('publicSubjectFilter').addEventListener('change',loadPublicResources);
 $('publicTypeFilter').addEventListener('change',loadPublicResources);
 init();
})();
