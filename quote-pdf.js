/* A4 quotation generated on the visitor's device. */
(() => {
  "use strict";
  const W=1000,H=1414,M=72,enc=new TextEncoder();
  function page(){
    const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
    const ctx=canvas.getContext("2d",{alpha:false});
    ctx.fillStyle="#fffaf7";ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#9b3154";ctx.fillRect(0,0,W,18);
    ctx.font="bold 38px Georgia,serif";ctx.fillText("Pastelería Paju",M,86);
    ctx.font="22px Arial,sans-serif";ctx.fillStyle="#6f535e";ctx.fillText("Solicitud de cotización · No es una orden confirmada",M,124);
    return {canvas,ctx};
  }
  function lines(ctx,text){
    const out=[];
    for(const para of text.split("\n")){
      if(!para){out.push("");continue;}
      let line="";
      for(const token of para.split(/\s+/)){
        if(ctx.measureText(line+(line?" ":"")+token).width<=W-M*2){line+=(line?" ":"")+token;continue;}
        if(line){out.push(line);line="";}
        for(const char of token){if(ctx.measureText(line+char).width>W-M*2){out.push(line);line="";}line+=char;}
      }
      out.push(line);
    }
    return out;
  }
  async function jpeg(canvas){
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.85));
    if(!blob)throw new Error("No se pudo crear la página PDF");
    const bytes=new Uint8Array(await blob.arrayBuffer());canvas.width=canvas.height=0;return bytes;
  }
  async function imageFrom(url){
    const img=new Image();
    await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error("Imagen ilegible"));img.src=url;});
    return img;
  }
  function assemble(images){
    const parts=[],offsets=[0];let pos=0;
    const add=x=>{const b=typeof x==="string"?enc.encode(x):x;parts.push(b);pos+=b.length;};
    const object=(id,body)=>{offsets[id]=pos;add(id+" 0 obj\n");body();add("\nendobj\n");};
    add("%PDF-1.4\n%PDF\n");
    object(1,()=>add("<< /Type /Catalog /Pages 2 0 R >>"));
    object(2,()=>add("<< /Type /Pages /Count "+images.length+" /Kids ["+images.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"] >>"));
    images.forEach((bytes,i)=>{
      const id=3+i*3,content="q 595 0 0 842 0 0 cm /Im0 Do Q\n";
      object(id,()=>add("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 "+(id+2)+" 0 R >> >> /Contents "+(id+1)+" 0 R >>"));
      object(id+1,()=>add("<< /Length "+enc.encode(content).length+" >>\nstream\n"+content+"endstream"));
      object(id+2,()=>{add("<< /Type /XObject /Subtype /Image /Width "+W+" /Height "+H+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+bytes.length+" >>\nstream\n");add(bytes);add("\nendstream");});
    });
    const start=pos;add("xref\n0 "+offsets.length+"\n0000000000 65535 f \n");for(let i=1;i<offsets.length;i++)add(String(offsets[i]).padStart(10,"0")+" 00000 n \n");
    add("trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+start+"\n%%EOF\n");
    return new Blob(parts,{type:"application/pdf"});
  }
  window.buildQuotePDF=async(text,files,id)=>{
    const images=[];let p=page(),y=182;
    p.ctx.font="26px Arial,sans-serif";
    const all=lines(p.ctx,text);
    for(const line of all){
      if(y>H-72){images.push(await jpeg(p.canvas));p=page();y=182;}
      p.ctx.font="26px Arial,sans-serif";p.ctx.fillStyle="#34212a";p.ctx.fillText(line,M,y);y+=37;
    }
    images.push(await jpeg(p.canvas));
    for(let i=0;i<files.length;i++){
      const img=await imageFrom(files[i].url);p=page();
      p.ctx.fillStyle="#34212a";p.ctx.font="bold 28px Arial,sans-serif";p.ctx.fillText("Referencia "+(i+1)+" de "+files.length,M,184);
      p.ctx.font="22px Arial,sans-serif";p.ctx.fillText(id,M,219);
      const scale=Math.min((W-M*2)/img.naturalWidth,(H-324)/img.naturalHeight);
      const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
      p.ctx.drawImage(img,(W-w)/2,245+((H-324)-h)/2,w,h);
      images.push(await jpeg(p.canvas));
    }
    return new File([assemble(images)],id+".pdf",{type:"application/pdf"});
  };
})();
