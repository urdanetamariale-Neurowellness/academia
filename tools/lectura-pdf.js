/* Genera el PDF de la lectura de una sesión a partir de resumenes.js.
   Uso: node tools/lectura-pdf.js <n>   (desde la raíz del repositorio; requiere google-chrome) */
const fs=require("fs"),path=require("path"),cp=require("child_process");
const raiz=path.resolve(__dirname,"..");const n=process.argv[2]||"1";
global.window={};require(path.join(raiz,"resumenes.js"));
const R=window.RESUMENES[n];if(!R){console.error("No hay lectura para la sesión "+n);process.exit(1);}
const css=fs.readFileSync(path.join(raiz,"lectura.css"),"utf8");
const img=f=>"data:image/"+(f.endsWith("png")?"png":"jpeg")+";base64,"+fs.readFileSync(path.join(raiz,"assets",f)).toString("base64");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const html=`<!doctype html><html lang="es"><meta charset="utf-8"><title>${esc(R.programa)} · ${esc(R.titulo)}</title><style>
@page{size:A4;margin:14mm 14mm 16mm;@bottom-center{content:"${esc(R.programa)} · ${esc(R.titulo)} · " counter(page) " / " counter(pages);font:9px Montserrat,sans-serif;color:#5A6475}}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
body{margin:0;font-family:Montserrat,"Segoe UI",sans-serif;background:#fff}
${css.replace("IMG_PORTADA",img("ilus-portada.jpg"))}
.lc{max-width:none;font-size:10.7pt}.lc-pie{margin-top:14px}</style><body>
<div class="lc-ban"><div class="t"><div class="logos"><img class="n5" src="${img("logo-neos5-completo.jpg")}" alt="NEOS 5"><i></i><img class="nw" src="${img("Logo-NeuroWellness_Color.png")}" alt="NeuroWellness Learning"></div>
<span class="pill">${esc(R.programa)}</span><h1${R.titulo.length>12?' class="larga"':""}>${esc(R.titulo)}</h1><h2>${esc(R.subtitulo)}</h2><p class="baj">${esc(R.bajada)}</p><span class="etq">${esc(R.etiqueta)}</span></div><img class="ill" src="${img(R.ilus||"ilus-foco.jpg")}" alt=""></div>
<p class="lc-cred">${esc(R.fecha)} · Un regalo de NEOS 5 · Facilita: María Alejandra Urdaneta, NeuroWellness Learning</p>
${window.lecturaHTML(R)}
<div class="lc-pie"><span>Elaborado por María Alejandra Urdaneta · NeuroWellness Learning</span><span>neurowellnesslearning.com · Instagram @marialeurdaneta.es · WhatsApp +34 603 777 334</span></div>
</body></html>`;
const html2=html.replace(/src="assets\/([^"]+)"/g,(m,f)=>'src="'+img(f)+'"');
const tmp=path.join(require("os").tmpdir(),"lectura-"+n+".html");fs.writeFileSync(tmp,html2);
const out=path.join(raiz,R.pdf);
cp.execFileSync("google-chrome",["--headless=new","--no-sandbox","--disable-gpu","--no-pdf-header-footer","--print-to-pdf="+out,"file://"+tmp],{stdio:"ignore"});
console.log("PDF:",out);
