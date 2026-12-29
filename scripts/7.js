
let records=[];
let selectedIndex=0;
let currentPreviewRecord={};
const $=id=>document.getElementById(id);
const val=id=>$(id).value.trim();
function set(id,v){const el=$(id);if(el)el.textContent=v||''}
function setStatus(message){const el=document.getElementById('status');if(el)el.textContent=message||''}
function downloadArea(){let el=document.getElementById('downloadArea');if(!el){el=document.createElement('div');el.id='downloadArea';const st=document.getElementById('status');if(st&&st.parentNode)st.parentNode.insertBefore(el,st.nextSibling);else document.body.appendChild(el);}return el;}
const locationHindi={
 'ANDAL':'अंडाल','ASANSOL':'आसनसोल','BIRBHUM':'बीरभूम','BOLPUR':'बोलपुर',
 'BURDWAN':'बर्धमान','CHITTARANJAN':'चित्तरंजन','CMERI DURGAPUR':'सीएमईआरआई दुर्गापुर',
 'CRPF DURGAPUR':'सीआरपीएफ दुर्गापुर','PANAGARH':'पानागढ़',
 'KOLKATA':'कोलकाता'
};
const designationHindi={
 'PRINCIPAL I/C':'प्रभारी प्राचार्य','PRINCIPAL':'प्राचार्य',
 'SR PRT':'वरिष्ठ प्राथमिक शिक्षक','PRT':'प्राथमिक शिक्षक',
 'PRT(BAL)':'प्राथमिक शिक्षक (बालवाटिका)','HM':'प्रधानाध्यापक',
 'PGT-GEOGRAPHY':'स्नातकोत्तर शिक्षक (भूगोल)'
};
function norm(row){
 const keys=Object.keys(row);
 const clean=x=>String(x).toLowerCase().replace(/[\s()_.-]/g,'');
 const get=aliases=>{let wanted=aliases.map(clean);let k=keys.find(x=>wanted.includes(clean(x)));return k?String(row[k]??'').trim():''};
 return {
  name:get(['name','englishname','nameenglish','participantname','fullname','नामअंग्रेजी']),
  nameHindi:get(['name (hindi)','name(hindi)','hindi name','hindi_name','hindiname','namehindi','nameinhindi','participantnamehindi','नाम','नामहिंदी','प्रतिभागीकानामहिंदी']),
  designation:get(['designation','post','पदनाम']),
  designationHindi:get(['designation (hindi)','designation hindi','पदनाम हिंदी']),
  vidyalaya:get(['vidyalaya','school']),
  vidyalayaHindi:get(['vidyalaya (hindi)','vidyalaya hindi','school hindi','विद्यालय']),
  regionalOffice:get(['regionaloffice','regional office']),
  regionalOfficeHindi:get(['regional office (hindi)','regional office hindi','regionalofficehindi','क्षेत्रीय कार्यालय'])
 };
}
function fitCertificateText(id,minPx=7){
 const el=$(id); if(!el)return;
 el.style.fontSize='';
 const base=parseFloat(getComputedStyle(el).fontSize)||11;
 let size=base;
 while(el.scrollWidth>el.clientWidth+1 && size>minPx){
   size-=0.25; el.style.fontSize=size+'px';
 }
}
function draw(p={}){
 const nm=p.name||'[Name]', nmHi=p.nameHindi||'[नाम]', ds=p.designation||'[Designation]';
 const dsHi=p.designationHindi||designationHindi[ds.toUpperCase()]||ds;
 const pr=val('programme')||'[Programme]', prHi=val('programmeHindi')||pr, hr=val('hours')||'[Hours]';
 const school=p.vidyalaya||'[Vidyalaya]', ro=p.regionalOffice||'[Regional Office]';
 const schoolHi=p.vidyalayaHindi||locationHindi[String(school).trim().toUpperCase()]||school;
 const roHi=p.regionalOfficeHindi||locationHindi[String(ro).trim().toUpperCase()]||ro;
 set('vYear',val('year')||'2026');
 set('vNameHi',nmHi);set('vNameEn',nm);
 set('vDesHi',dsHi);set('vDesEn',ds);
 set('vSchoolHi',schoolHi);set('vSchoolEn',school);
 set('vROHi',roHi);set('vROEn',ro);
 set('vProgrammeHi',prHi);set('vProgrammeEn',pr);
 set('vHoursHi',hr);set('vHoursEn',hr);
 const role=val('role');
 set('vRole','Participant / Resource Person');
 
 set('vRoleHi','प्रतिभागी / संसाधक');
 ['vNameHi','vNameEn','vDesHi','vDesEn','vSchoolHi','vSchoolEn','vROHi','vROEn','vProgrammeHi','vProgrammeEn','vHoursHi','vHoursEn'].forEach(id=>fitCertificateText(id,8));
 ['vNameHi','vNameEn','vDesHi','vDesEn'].forEach(id=>{
   const el=$(id); if(!el)return;
   el.style.whiteSpace='nowrap';
   el.style.fontSize='';
   let size=parseFloat(getComputedStyle(el).fontSize)||10;
   while(el.scrollWidth>el.clientWidth+1 && size>7){
     size-=0.25; el.style.fontSize=size+'px';
   }
 });
 $('counter').textContent=records.length?`Preview: ${selectedIndex+1} / ${records.length} • ${nm}`:'Sample preview';
}
function table(){
 $('rows').innerHTML='';
 records.forEach((p,i)=>{
  let tr=document.createElement('tr');
  [i+1,p.name,p.nameHindi,p.designation].forEach(v=>{let td=document.createElement('td');td.textContent=v;tr.appendChild(td)});
  tr.style.cursor='pointer';if(i===selectedIndex)tr.style.background='#edf4f8';
  tr.addEventListener('click',()=>{selectedIndex=i;table();currentPreviewRecord=records[i];draw(records[i]);$('counter').textContent=`Excel preview: ${i+1} / ${records.length} • ${records[i].name}`;});
  $('rows').appendChild(tr);
 });
}
function refresh(){
 if(!records.length){setStatus('Excel data अभी upload नहीं हुआ है।');return;}
 currentPreviewRecord=records[selectedIndex]||records[0];
 draw(currentPreviewRecord);
}
function previewSelected(){
 if(!records.length){alert('पहले Excel/CSV upload करें।');return;}
 currentPreviewRecord=records[selectedIndex]||records[0];
 draw(currentPreviewRecord);
 $('counter').textContent=`Excel preview: ${selectedIndex+1} / ${records.length} • ${currentPreviewRecord.name}`;
}
async function downloadSelectedPDF(){
 if(!records.length){alert('पहले Excel/CSV upload करें।');return;}
 const p=records[selectedIndex]||records[0];
 await downloadOnePDF(p);
}
function clearExcelData(){
 records=[];selectedIndex=0;currentPreviewRecord={};
 table();draw({});
 $('counter').textContent='No Excel participant selected';
 setStatus('Excel participant data cleared. Individual manual entry is still available.');
}
function template(){
 let ws=XLSX.utils.aoa_to_sheet([['Name','Name (Hindi)','Designation','Designation (Hindi)','Vidyalaya','Vidyalaya (Hindi)','Regional Office','Regional Office (Hindi)'],['Sample Name','नमूना नाम','PRT','प्राथमिक शिक्षक','BURDWAN','बर्धमान','KOLKATA','कोलकाता']]);
 let wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Participants');XLSX.writeFile(wb,'KVS_Burdwan_Participant_Template_Bilingual.xlsx');
}
function safe(s){return String(s||'Participant').replace(/[^a-z0-9_-]+/gi,'_').slice(0,40)}
async function capture(p){draw(p);await document.fonts.ready;let c=await html2canvas($('cert'),{scale:2,backgroundColor:'#fff',useCORS:true});return c.toDataURL('image/jpeg',.98)}
function deliverBlob(blob,filename,previewWindow){
 const url=URL.createObjectURL(blob);
 const old=document.getElementById('pdfFallbackLink');if(old)old.remove();
 const link=document.createElement('a');
 link.href=url;link.download=filename;link.target='_blank';link.rel='noopener';
 link.textContent='PDF तैयार है — यहाँ टैप करके डाउनलोड / खोलें: '+filename;
 link.id='pdfFallbackLink';
 link.style.cssText='display:block;margin:10px 0;padding:12px;background:#eaf0f5;color:#113454;border:1px solid #9fb4c5;border-radius:7px;font-weight:bold;overflow-wrap:anywhere';
 downloadArea().appendChild(link);
 // Keep a separate PDF tab when the browser permits it; the visible link remains as fallback.
 if(previewWindow && !previewWindow.closed){
   try{previewWindow.location.href=url;}catch(e){}
 }
 // Keep the object URL alive for the current page session so Android Chrome can finish opening it.
 (window.__cpdPdfUrls||(window.__cpdPdfUrls=[])).push(url);
}
function printCertificateSet(list, title){
 const root=$('printRoot');
 root.setAttribute('aria-hidden','false');
 root.innerHTML='';
 const prior=currentPreviewRecord;
 list.forEach((p)=>{
  draw(p);
  const page=document.createElement('div');
  page.className='printPage';
  const cert=$('cert').cloneNode(true);
  // Keep id=cert so all certificate layout selectors remain active in print output.
  page.appendChild(cert);
  root.appendChild(page);
 });
 currentPreviewRecord=prior;
 draw(prior||{});
 setStatus(title+' तैयार हैं। Print dialog में Paper size A4, Layout Landscape और Destination में Save as PDF चुनें।');
 // Native browser print is independent of third-party PDF libraries.
 window.print();
}
window.addEventListener('afterprint',()=>{ const root=document.getElementById('printRoot'); if(root){root.innerHTML='';root.setAttribute('aria-hidden','true');} });
function printManualCertificate(){
 const p=getManualRecord();if(!p)return;
 printCertificateSet([p],'Individual certificate');
}
function printSelectedCertificate(){
 if(!records.length){alert('पहले Excel/CSV upload करें।');return;}
 printCertificateSet([records[selectedIndex]||records[0]],'Selected certificate');
}
function printCombinedCertificates(){
 if(!records.length){alert('पहले Excel/CSV upload करें।');return;}
 printCertificateSet(records,'Combined certificates');
}
async function downloadOnePDF(p){
 let previewWindow=null;
 // Open synchronously during the button click to avoid popup blocking after async rendering.
 try{previewWindow=window.open('about:blank','_blank');}catch(e){}
 if(!window.jspdf||!window.html2canvas){
  if(previewWindow)previewWindow.close();
  printCertificateSet([p],'Individual certificate');
  return;
 }
 try{
  currentPreviewRecord=p;
  const img=await capture(p);
  const {jsPDF}=window.jspdf;
  const pdf=new jsPDF({orientation:'landscape',unit:'mm',format:'a4',compress:true});
  pdf.addImage(img,'JPEG',0,0,297,210);
  const blob=pdf.output('blob');
  deliverBlob(blob,'KVS_Certificate_'+safe(p.name)+'.pdf',previewWindow);
  setStatus('PDF तैयार है। Download शुरू होना चाहिए; यदि PDF नए tab में खुले तो वहाँ Download icon दबाएँ।');
 }catch(err){
  console.error(err);if(previewWindow&&!previewWindow.closed)previewWindow.close();
  printCertificateSet([p],'Individual certificate');
 }
}
async function makePDF(kind){
 if(!records.length){alert('पहले Excel/CSV upload करें।');return;}
 if(!window.jspdf||!window.html2canvas){printCertificateSet(records,'Combined certificates');return;}
 if((kind==='individual'||kind==='both')&&!window.JSZip){alert('ZIP library load नहीं हुई। Internet enabled करके HTML file दोबारा खोलें।');return;}
 let previewWindow=null;
 try{previewWindow=window.open('about:blank','_blank');}catch(e){}
 const {jsPDF}=window.jspdf;
 const all=new jsPDF({orientation:'landscape',unit:'mm',format:'a4',compress:true});
 const zip=(kind==='individual'||kind==='both')?new JSZip():null;
 try{
  for(let i=0;i<records.length;i++){
   currentPreviewRecord=records[i];
   const img=await capture(records[i]);
   if(i)all.addPage();
   all.addImage(img,'JPEG',0,0,297,210);
   if(zip){
    const one=new jsPDF({orientation:'landscape',unit:'mm',format:'a4',compress:true});
    one.addImage(img,'JPEG',0,0,297,210);
    zip.file('KVS_Certificate_'+String(i+1).padStart(2,'0')+'_'+safe(records[i].name)+'.pdf',
             one.output('arraybuffer'));
   }
   setStatus(`${i+1} / ${records.length} certificates तैयार हो रहे हैं…`);
  }
  if(kind==='combined'||kind==='both'){
   deliverBlob(all.output('blob'),'KVS_Burdwan_All_Certificates.pdf',previewWindow);
   previewWindow=null;
  }
  if(zip){
   const zipBlob=await zip.generateAsync({type:'blob',compression:'DEFLATE',compressionOptions:{level:5}});
   deliverBlob(zipBlob,'KVS_Burdwan_Individual_Certificates.zip',previewWindow);
   previewWindow=null;
  }
  currentPreviewRecord=records[selectedIndex]||records[0];
  draw(currentPreviewRecord);
  setStatus(`${records.length} certificates तैयार हैं। Combined PDF और/या Individual PDFs की ZIP डाउनलोड करें।`);
 }catch(err){
  console.error(err);if(previewWindow&&!previewWindow.closed)previewWindow.close();
  printCertificateSet(records,'Combined certificates');
 }
}
function offerDownload(blob,filename,label){
 const url=URL.createObjectURL(blob);
 (window.__cpdImageUrls||(window.__cpdImageUrls=[])).push(url);
 const old=document.getElementById('imageFallbackLink');if(old)old.remove();
 const link=document.createElement('a');link.href=url;link.download=filename;link.textContent=label||('Image ready — tap to download: '+filename);
 link.id='imageFallbackLink';link.style.cssText='display:block;margin:10px 0;padding:12px;background:#eaf5ec;color:#174b25;border:1px solid #9ac5a1;border-radius:7px;font-weight:bold;overflow-wrap:anywhere';
 downloadArea().appendChild(link);link.scrollIntoView({behavior:'smooth',block:'nearest'});
}
async function certificatePNG(p){
 if(!window.html2canvas)throw new Error('Image rendering library did not load. Please open this file in Chrome with internet enabled.');
 const prior=currentPreviewRecord;currentPreviewRecord=p;draw(p);await document.fonts.ready;
 const canvas=await html2canvas($('cert'),{scale:3,backgroundColor:'#ffffff',useCORS:true,logging:false});
 currentPreviewRecord=prior;draw(prior||{});
 return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('PNG image could not be created.')),'image/png'));
}
async function downloadManualPNG(){const p=getManualRecord();if(!p)return;try{const b=await certificatePNG(p);offerDownload(b,'KVS_Certificate_'+safe(p.name)+'.png');setStatus('Certificate image तैयार है। नीचे हरे लिंक पर टैप करके PNG डाउनलोड करें।');}catch(e){alert(e.message);}}
async function downloadSelectedPNG(){if(!records.length){alert('पहले Excel/CSV upload करें।');return;}const p=records[selectedIndex]||records[0];try{const b=await certificatePNG(p);offerDownload(b,'KVS_Certificate_'+safe(p.name)+'.png');setStatus('Certificate image तैयार है। नीचे हरे लिंक पर टैप करें।');}catch(e){alert(e.message);}}
async function downloadAllPNGs(){
 if(!records.length){alert('पहले Excel/CSV upload करें।');return;}
 if(!window.JSZip){alert('ZIP library load नहीं हुई। Internet enabled करके HTML file दोबारा खोलें। आप Selected PNG एक-एक करके डाउनलोड कर सकते हैं।');return;}
 const zip=new JSZip();const prior=currentPreviewRecord;
 try{for(let i=0;i<records.length;i++){const blob=await certificatePNG(records[i]);zip.file('KVS_Certificate_'+String(i+1).padStart(2,'0')+'_'+safe(records[i].name)+'.png',blob);setStatus(`${i+1} / ${records.length} certificate images तैयार हो रही हैं…`);}
 const out=await zip.generateAsync({type:'blob',compression:'DEFLATE',compressionOptions:{level:4}});offerDownload(out,'KVS_Burdwan_Certificates_PNG.zip','All certificate images ready — tap here to download ZIP');
 setStatus(`${records.length} certificate images ZIP में तैयार हैं। नीचे लिंक पर टैप करें।`);
 }catch(e){alert('Image ZIP नहीं बन पाई: '+e.message);}finally{currentPreviewRecord=prior;draw(prior||{});}
}
function getManualRecord(){
 const name=val('manualNameEn'), nameHindi=val('manualNameHi');
 if(!name){alert('Please enter the participant English name.');return null;}
 return {name,nameHindi,designation:val('manualDesignation'),
  designationHindi:val('manualDesignationHi'),vidyalaya:val('manualSchool'),
  vidyalayaHindi:val('manualSchoolHi'),regionalOffice:val('manualRO'),
  regionalOfficeHindi:val('manualROHi')};
}
function previewManual(){
 const p=getManualRecord();if(!p)return;
 currentPreviewRecord=p;draw(p);
 $('counter').textContent='Manual preview • '+p.name;
 setStatus('Manual participant preview ready. You can generate without Excel.');
}
async function generateManualPDF(){
 const p=getManualRecord();if(!p)return;
 await downloadOnePDF(p);
 $('counter').textContent='Manual certificate • '+p.name;
}
function clearManualForm(){
 ['manualNameEn','manualNameHi','manualDesignation','manualDesignationHi','manualSchool','manualSchoolHi'].forEach(id=>$(id).value='');
 $('manualRO').value='KOLKATA';$('manualROHi').value='कोलकाता';
 currentPreviewRecord={};draw({});
 $('counter').textContent='Individual certificate preview';
 setStatus('Manual details cleared. अगला नाम भरें।');
}
$('excel').addEventListener('change',async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
  const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});
  records=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''}).map(norm).filter(x=>x.name);
  selectedIndex=0;table();
  if(records.length){
   currentPreviewRecord=records[0];draw(records[0]);
   $('counter').textContent=`Excel preview: 1 / ${records.length} • ${records[0].name}`;
  }else{
   currentPreviewRecord={};draw({});
  }
  setStatus(`${records.length} participant(s) loaded from Excel/CSV.`+
    (records.some(x=>!x.nameHindi)?' Some Hindi names are blank.':' Hindi names detected.'));
 }catch(err){console.error(err);setStatus('Valid Excel/CSV file read नहीं हो सकी।');}
});
['year','programme','programmeHindi','mode','hours','role'].forEach(id=>{
 $(id).addEventListener('input',()=>{
  if(currentPreviewRecord && Object.keys(currentPreviewRecord).length)draw(currentPreviewRecord);
 });
});
table();draw({});
$('counter').textContent='Sample preview';
setStatus('Excel upload करें या Individual Entry से certificate बनाएं।');
