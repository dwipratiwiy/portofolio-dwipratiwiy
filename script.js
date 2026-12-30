'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const proyek=[
 ['ai','Chatbot','SAKU','Asisten budidaya udang vaname. Model mengenali 6 kategori pertanyaan dengan akurasi klasifikasi 95% dari 300 contoh.','Python FastAPI PostgreSQL SBERT IndoBERT','saku','saku-chatbot','95%','akurasi klasifikasi'],
 ['web','SIMPEL','Lembur','Ketua tim mengajukan lembur, memantau persetujuan, dan menyusun laporan dalam satu aplikasi.','PHP Laravel Blade PostgreSQL','simpel','','45','pegawai'],
 ['web','Absensi','MagangHub','Admin dapat mengubah lokasi dan radius absensi saat pelatihan di luar kantor. Peserta melakukan verifikasi wajah saat absen.','React FastAPI PostgreSQL Docker OpenCV','maganghub','','15','peserta magang'],
 ['ai','NutriCheck','','Saya memimpin tim beranggotakan enam orang dan melatih MobileNetV2 untuk mengenali jenis makanan dari foto.','Python TensorFlow MobileNetV2','nutricheck','NutriCheck_ML','82%','akurasi validasi'],
 ['ai','Segmentasi','Banjir','Saya melatih model YOLACT untuk menandai batas area terdampak banjir pada gambar.','PyTorch Roboflow YOLACT','banjir','','YOLACT','segmentasi citra']
];
function gambar(box,url,alt){
 const img=new Image();img.alt=alt;img.onload=()=>box.replaceChildren(img);img.src=url;
}
all('[data-projects]').forEach(w=>proyek.slice(0,+w.dataset.projects||proyek.length).forEach(([kat,n,m,d,t,file,repo,num,unit],i)=>{
 const c=document.createElement('article');c.className='work tone-'+i%3;c.style.setProperty('--i',i);
 if(w.dataset.projects==='semua')c.dataset.c=kat;
 c.innerHTML='<div class="work-text"><h3>'+n+' <em>'+m+'</em></h3><p>'+d+'</p><ul>'+t.split(' ').map(k=>'<li>'+k+'</li>').join('')+'</ul><div class="work-links">'+(repo?'<a class="link-btn solid" target="_blank" rel="noopener" href="https://github.com/dwipratiwiy/'+repo+'">GitHub ↗</a>':'<small>'+(kat==='web'?'Proyek internal BPS':'Proyek akademik')+'</small>')+'</div></div><div class="work-shot"><b>'+num+'<small>'+unit+'</small></b></div>';
 const shot=c.querySelector('.work-shot');
 if(kat!=='web')gambar(shot,'proyek-'+file+'.jpg',n+' '+m);
 w.append(c);
}));
function show(){
 const page=all('.page').find(p=>p.id==='p-'+location.hash.slice(1))||$('#p-beranda');
 all('.page').forEach(p=>p.hidden=p!==page);
 all('nav a').forEach(a=>a.hash==='#'+page.id.slice(2)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 window.scrollTo(0,0);
}
addEventListener('hashchange',show);show();
all('[data-f]').forEach(b=>b.onclick=()=>{
 all('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 all('[data-c]').forEach(c=>c.hidden=b.dataset.f!=='semua'&&c.dataset.c!==b.dataset.f);
});
all('[data-copy]').forEach(b=>{const label=b.textContent;b.onclick=async()=>{
 try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Tersalin'}catch{getSelection().selectAllChildren(b.closest('.info').querySelector('.value'));b.textContent='Salin manual'}
 setTimeout(()=>b.textContent=label,1800)
}});
all('[data-certs]').forEach(w=>{
 const b=document.createElement('button');b.type='button';b.className='card cert';b.innerHTML='<div class="frame">Bangkit Academy · 2024</div><h3>Machine Learning Cohort</h3><span class="sub">Lihat detail pelatihan ↗</span>';
 const photo='sertifikat-bangkit.jpg';gambar(b.querySelector('.frame'),photo,'Sertifikat Bangkit Academy');
 b.onclick=()=>{$('#ljudul').textContent='Bangkit Academy · 2024';const box=$('#lframe');box.textContent='Machine Learning Cohort — Python, TensorFlow, computer vision, dan pemrosesan bahasa alami. Saya memimpin tim NutriCheck untuk proyek akhir.';gambar(box,photo,'Sertifikat Bangkit Academy');$('#lihat').showModal()};w.append(b)
});
all('img[src="foto.jpg"]').forEach(i=>{i.onerror=()=>i.remove();if(i.complete&&!i.naturalWidth)i.remove()});
all('.track').forEach(t=>t.innerHTML+=t.innerHTML);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 all('.card,#foto').forEach(c=>{c.onpointermove=e=>{
 if(e.pointerType!=='mouse')return;
 const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');
 if(c.id==='foto')c.style.transform='perspective(900px) rotateY('+((x/r.width-.5)*12)+'deg) rotateX('+((.5-y/r.height)*12)+'deg)'
 };c.onpointerleave=()=>c.style.transform=''})
}
const root=document.documentElement;
function theme(t){root.dataset.theme=t;$('#tema').textContent=t==='light'?'☾':'☀';try{localStorage.setItem('tema',t)}catch{}}
try{theme(localStorage.getItem('tema')||'dark')}catch{theme('dark')}
$('#tema').onclick=()=>theme(root.dataset.theme==='light'?'dark':'light');
const form=$('#form'),wa=$('#kirimwa'),em=$('#kirimmail'),base=wa.href,mail=em.href,v=id=>$('#'+id).value.trim();
function compose(){
 const body=encodeURIComponent('Halo Dwi, saya '+v('nama')+' ('+v('surel')+').\n\n'+v('subjek')+'\n'+v('pesan'));
 wa.href=base+'?text='+body;em.href=mail+'?subject='+encodeURIComponent(v('subjek'))+'&body='+body;
}
form.oninput=compose;form.onsubmit=e=>e.preventDefault();
[wa,em].forEach(a=>a.onclick=e=>{if(!form.reportValidity()){e.preventDefault();return}compose();$('#catatan').textContent='Periksa pesan lalu tekan kirim di aplikasi yang terbuka.'});
