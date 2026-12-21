(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const byId = id => document.getElementById(id);
  const html = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const icons = {
   event:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/></svg>',
   cake:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16M5 20v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M8 13V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4M12 7V4m-7 12c2 0 2 2 4 2s2-2 3-2 2 2 4 2 2-2 3-2"/><path d="M12 2c2 2 1 3 0 3s-2-1 0-3Z"/></svg>',
   flavors:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 13h12l-2 8H8l-2-8ZM5 13c-3-4 3-5 5-5-1-3 3-4 3-6 3 2 4 4 3 6 4 0 6 3 3 5M9 16l1 4m5-4-1 4"/></svg>',
   design:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1a2.5 2.5 0 0 0 1-4.8 1.5 1.5 0 0 1 .5-2.9H17a4 4 0 0 0 4-4c0-3.5-4-6.3-9-6.3Z"/><circle cx="7.8" cy="9" r=".9"/><circle cx="12" cy="6.8" r=".9"/><circle cx="16.3" cy="8.5" r=".9"/><circle cx="6.5" cy="14" r=".9"/></svg>',
   image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m3 17 6-5 5 4 3-3 4 4"/></svg>',
   check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
   upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></svg>',
   square:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>',
   circle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7v10c0 4 16 4 16 0V7"/></svg>',
   heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20 4.4 12.5C-2 6 7 1 12 8c5-7 14-2 7.6 4.5Z"/></svg>',
   special:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1-2 5-1 5 1 3-1 6 2 4 5 2 2 2 4 0 6 2 3-1 6-4 5-1 2-4 3-5 1-1 2-4 1-5-1-3 1-6-2-4-5-2-2-2-4 0-6-2-3 1-6 4-5 0-2 4-3 5-1Z"/></svg>',
   phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-15 4l-1 4 4-1a8 8 0 0 1 12-7Z"/><path d="M9 8c-2 3 3 8 6 7l1-2-3-1-1 1-2-2 1-1-1-3-1 1Z"/></svg>',
   person:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></svg>'
  };
  const steps = ["Evento", "Pastel", "Sabores", "Diseño", "Referencias", "Resumen"];
  const stepTitles = [
    ["Detalles del evento","Cuéntanos cuándo celebras y cuántas personas compartirán tu pastel.","event"],
    ["Diseña la estructura","Elige la forma y los niveles que imaginas para tu celebración.","cake"],
    ["Elige tus sabores","Personaliza el interior y el terminado. Podemos orientarte si aún no sabes qué elegir.","flavors"],
    ["Hazlo único","Inspíranos con tus ideas, temática, colores y un mensaje especial.","design"],
    ["Referencias y entrega","Añade imágenes, presupuesto y preferencias para que podamos cotizar con precisión.","image"],
    ["Revisa tu pedido","Confirma los detalles de tu solicitud antes de compartirla.","check"]
  ];
  const state = {
    occasion:"", date:"", time:"", portions:"", shape:"", tiers:"", sponge:"", filling:"", covering:"",
    theme:"", catalogRef:"", colors:[], dedication:"", age:"", notes:"", budget:"", delivery:"", deliveryArea:"",
    customer:"", phone:"", email:"", consent:false
  };
  const fileEntries = [];
  const colorOptions = [["Rosa pastel","#f3a7bc"],["Lila","#cda8de"],["Marfil","#f6e2c3"],["Azul cielo","#b3d9e7"],["Verde salvia","#c7d6a8"],["Dorado","#cab27a"],["Rojo","#af2b4f"],["Blanco","#fffdfb"],["Negro","#3b3035"]];
  let step = 0, visited = 0, errors = {}, uploadMessage = "", toastTimer;
  const PAJU_WHATSAPP = "525539877496";
  const requestId = "PF-"+ (globalThis.crypto?.randomUUID?.().slice(0,8).toUpperCase() || Math.floor(Math.random()*1e8).toString(36).toUpperCase());
  let dom;
  const todayString = () => {
    const d = new Date();
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
  };
  const formatDate = value => {
    if (!value) return "";
    const parsed = new Date(value+"T12:00:00");
    return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat("es-MX",{day:"numeric",month:"long",year:"numeric"}).format(parsed);
  };
  const formatTime = value => {
    if (!value) return "";
    const [h,m] = value.split(":").map(Number);
    return Number.isFinite(h) ? `${h%12||12}:${String(m).padStart(2,"0")} ${h>=12?"p. m.":"a. m."}` : value;
  };
  const field = (key,label,content,extra="") => `<div class="field ${extra}"><label for="f-${key}">${label}</label>${content}${errors[key]?'<p class="inline-error" role="alert">'+html(errors[key])+'</p>':''}</div>`;
  const input = (key,type="text",placeholder="",attrs="") => `<input id="f-${key}" data-key="${key}" type="${type}" value="${html(state[key])}" placeholder="${html(placeholder)}" ${attrs} ${errors[key]?'aria-invalid="true"':''}>`;
  const dropdown = (key, options, placeholder="Selecciona una opción") => `<select id="f-${key}" data-key="${key}" ${errors[key]?'aria-invalid="true"':''}><option value="">${placeholder}</option>${options.map(v=>`<option value="${html(v)}" ${v===state[key]?"selected":""}>${html(v)}</option>`).join("")}</select>`;
  const textarea = (key,placeholder,max=400,rows=3) => `<textarea id="f-${key}" data-key="${key}" rows="${rows}" maxlength="${max}" placeholder="${html(placeholder)}">${html(state[key])}</textarea>`;
  const choiceButtons = (key, options) => `<div class="choices" id="f-${key}" role="group" aria-label="Selecciona ${html(key)}">${options.map(o => {
    const {label, icon, subtitle} = typeof o==="string"?{label:o}:o;
    return `<button type="button" class="choice ${label===state[key]?"selected":""}" data-choice="${key}" data-value="${html(label)}" aria-pressed="${label===state[key]}">${icon?'<span class="choice-icon">'+icons[icon]+'</span>':''}<strong>${html(label)}</strong>${subtitle?'<small>'+html(subtitle)+'</small>':''}</button>`;
  }).join("")}</div>`;
  const chipButtons = (key, options) => `<div class="chip-row" id="f-${key}" role="group" aria-label="Opciones">${options.map(label=>`<button type="button" class="chip ${label===state[key]?"selected":""}" data-choice="${key}" data-value="${html(label)}" aria-pressed="${label===state[key]}">${html(label)}</button>`).join("")}</div>`;
  const heading = () => `<div class="step-heading"><span class="heading-icon">${icons[stepTitles[step][2]]}</span><div><h2 id="step-title" tabindex="-1">${stepTitles[step][0]}</h2><p>${stepTitles[step][1]}</p></div></div>`;
  const note = text => `<p class="form-note">${text}</p>`;
  function renderEvent(){
    return `<div class="field-grid">
      ${field("occasion","Tipo de celebración <span class='required'>*</span>",dropdown("occasion",["Cumpleaños infantil","Cumpleaños","Boda","Bautizo","Baby shower","Primera comunión","Aniversario","XV años","Graduación","Evento empresarial","Otra ocasión"]))}
      ${field("date","Fecha del evento <span class='required'>*</span>",input("date","date","",`min="${todayString()}"`))}
      ${field("time","Hora del evento <span class='optional'>(opcional)</span>",input("time","time"))}
      ${field("portions","Número de invitados (porciones) <span class='required'>*</span>",input("portions","number","Ej. 40",'min="1" max="1000" step="1" inputmode="numeric"')+`<div class="chip-row portions-quick">${[10,20,30,40,60,100].map(n=>`<button class="chip ${Number(state.portions)===n?"selected":""}" type="button" data-choice="portions" data-value="${n}">${n}</button>`).join("")}</div>`)}
      </div>${note("Recomendamos solicitar tu pastel con 8 días de anticipación. Si tu evento es antes, consulta disponibilidad con Pastelería Paju.")}`;
  }
  function renderCake(){
    return `<div class="field-grid">
      ${field("shape","Forma del pastel <span class='required'>*</span>",choiceButtons("shape",[{label:"Redondo",icon:"circle"},{label:"Cuadrado",icon:"square"},{label:"Corazón",icon:"heart"},{label:"Especial",icon:"special"},{label:"Por definir",icon:"cake"}]),"full")}
      ${field("tiers","Número de pisos <span class='required'>*</span>",chipButtons("tiers",["1 piso","2 pisos","3 pisos","4+ pisos","Por definir"]),"full")}
      <div class="selection-highlight full"><span class="selection-icon">${icons.cake}</span><div><strong>${html(state.tiers||"Una estructura a tu medida")}</strong><p>${state.portions?html(state.portions)+" porciones solicitadas.":"El tamaño final se confirmará según tu número de invitados."}</p></div></div>
      </div>${note("Te orientaremos sobre la estructura más adecuada. Las medidas y la viabilidad se confirman en la cotización.")}`;
  }
  function renderFlavors(){
    return `<div class="field-grid">
     ${field("sponge","Sabor del bizcocho <span class='required'>*</span>",dropdown("sponge",["Vainilla","Chocolate","Red velvet","Limón","Marmoleado","Otro / por definir","Recomiéndenme"],"Selecciona el sabor"))}
     ${field("filling","Relleno <span class='required'>*</span>",dropdown("filling",["Crema de vainilla","Crema de fresas","Chocolate","Frambuesa","Dulce de leche","Frutas","Otro / por definir","Recomiéndenme"],"Selecciona el relleno"))}
     ${field("covering","Cobertura <span class='required'>*</span>",choiceButtons("covering",[{label:"Fondant",icon:"cake",subtitle:"Detalles y figuras"},{label:"Buttercream",icon:"flavors",subtitle:"Acabado suave"},{label:"Otro / por definir",icon:"design"},{label:"Recomiéndenme",icon:"check"}]),"full")}
    </div>${note("Las opciones son preferencias para orientar tu solicitud. Pastelería Paju confirmará las combinaciones disponibles según el diseño.")}`;
  }
  function renderDesign(){
    return `<div class="field-grid">
      ${field("theme","Temática o personajes",input("theme","text","Ej. cuento de hadas, fútbol, flores",'maxlength="120"')+`<div class="chip-row">${["Princesas","Superhéroes","Floral","Deportes","Minimalista","Vintage"].map(x=>`<button type="button" class="chip ${x===state.theme?"selected":""}" data-choice="theme" data-value="${html(x)}">${html(x)}</button>`).join("")}</div>`,"full")}
      ${field("catalogRef","¿Viste un diseño en el catálogo? <span class='optional'>(opcional)</span>",input("catalogRef","text","Nombre o enlace del producto",'maxlength="220"')+'<p class="hint"><a href="https://pastelesfondant.com/collections/all" target="_blank" rel="noopener noreferrer">Explorar el catálogo oficial</a></p>',"full")}
      ${field("colors","Colores principales",`<div id="f-colors" class="swatches" role="group" aria-label="Colores principales">${colorOptions.map(([label,color])=>`<button type="button" data-color="${html(label)}" class="swatch ${state.colors.includes(label)?"selected":""}" style="--swatch:${color};background:${color}" aria-label="${html(label)}" aria-pressed="${state.colors.includes(label)}" title="${html(label)}">${state.colors.includes(label)?"✓":""}</button>`).join("")}</div><p class="hint">${state.colors.length?html(state.colors.join(", ")):"Selecciona uno o varios tonos."}</p>`,"full")}
      ${field("dedication","Dedicatoria",input("dedication","text","Ej. ¡Feliz cumpleaños, Sofía!",'maxlength="90"'))}
      ${field("age","Edad / número a mostrar",input("age","text","Ej. 6 o 25 aniversario",'maxlength="30"'))}
      ${field("notes","Detalles adicionales",textarea("notes","Cuéntanos sobre la decoración, figuras, accesorios u otras preferencias."),"full")}
    </div>`;
  }
  function uploadMarkup(){
    return `<div class="upload-zone" id="dropZone">
      <span class="upload-icon">${icons.upload}</span>
      <strong>Arrastra tus referencias aquí o selecciona fotos</strong>
      <small>JPG, PNG o WEBP · Máx. 10 MB por foto · Hasta 5 imágenes</small>
      <button type="button" id="pickFiles" class="chip">Seleccionar imágenes</button>
      <input type="file" id="referenceFiles" accept="image/jpeg,image/png,image/webp" multiple hidden>
      </div><div class="thumbs" aria-label="Referencias adjuntas">${fileEntries.map((f,i)=>`<div class="thumb"><img src="${f.url}" alt="Referencia ${i+1}"><div class="thumb-meta" title="${html(f.file.name)}">${html(f.file.name)}</div><button type="button" class="thumb-remove" data-remove-file="${i}" aria-label="Eliminar referencia ${i+1}">×</button></div>`).join("")}</div>
      <p class="hint" id="fileStatus">${fileEntries.length} de 5 referencias seleccionadas. Solo se guardan temporalmente en este dispositivo.</p>
      ${uploadMessage?'<p class="inline-error" role="alert">'+html(uploadMessage)+'</p>':''}`;
  }
  function renderReferences(){
    return `<div class="field-grid">
      ${field("reference","Fotografías de inspiración <span class='optional'>(opcional)</span>",uploadMarkup(),"full")}
      ${field("budget","Rango de presupuesto <span class='required'>*</span>",dropdown("budget",["Menos de $1,000 MXN","$1,000 a $2,000 MXN","$2,000 a $3,000 MXN","$3,000 a $5,000 MXN","Más de $5,000 MXN","Aún por definir"]))}
      ${field("delivery","Método de entrega <span class='required'>*</span>",chipButtons("delivery",["Recolección","Entrega a domicilio","Por definir"]))}
      ${state.delivery==="Entrega a domicilio"?field("deliveryArea","Colonia o zona de entrega <span class='required'>*</span>",input("deliveryArea","text","Ej. Santa María Tepepan, Ciudad de México",'maxlength="100"')+'<p class="hint">Entregas en CDMX y zonas cercanas, sujetas a cobertura y costo. No necesitamos tu dirección exacta todavía.</p>',"full"):""}
      </div>${note("Esta demostración permite previsualizar fotografías y compartirlas si el dispositivo lo admite. No se almacenan en un servidor.")}`;
  }
  const sectionDetails = () => [
    {title:"Datos del evento",icon:"event",rows:[["Celebración",state.occasion],["Fecha",formatDate(state.date)],["Hora",formatTime(state.time)],["Invitados",state.portions?state.portions+" porciones":""]]},
    {title:"Especificaciones del pastel",icon:"cake",rows:[["Forma",state.shape],["Pisos",state.tiers]]},
    {title:"Sabores y acabado",icon:"flavors",rows:[["Bizcocho",state.sponge],["Relleno",state.filling],["Cobertura",state.covering]]},
    {title:"Diseño y personalización",icon:"design",rows:[["Temática",state.theme],["Modelo de catálogo",state.catalogRef],["Colores",state.colors.join(", ")],["Dedicatoria",state.dedication],["Edad / número",state.age],["Notas",state.notes]]},
    {title:"Referencias y entrega",icon:"image",rows:[["Fotografías",fileEntries.length?fileEntries.length+" seleccionada(s)":"Sin referencias"],["Presupuesto",state.budget],["Entrega",state.delivery],["Zona",state.delivery==="Entrega a domicilio"?state.deliveryArea:""]]}
  ];
  function renderReview(){
    return `<div class="review-reference"><div><strong>Solicitud ${html(requestId)}</strong><span class="hint">Lista para revisar</span></div>${fileEntries.length?'<div class="thumbs review-thumbs">'+fileEntries.map((f,i)=>`<div class="thumb"><img src="${f.url}" alt="Referencia ${i+1}"></div>`).join("")+'</div>':""}</div>
      <div class="review-sections">${sectionDetails().map((item,i)=>`<section class="summary-section"><div class="summary-section-title"><span>${icons[item.icon]}<strong>${item.title}</strong></span><button type="button" class="edit-button" data-edit-step="${i}">Editar</button></div><dl>${item.rows.filter(x=>x[1]).map(([k,v])=>`<div class="summary-line"><dt>${html(k)}</dt><dd>${html(v)}</dd></div>`).join("") || '<div class="summary-line"><dd>Sin detalles adicionales.</dd></div>'}</dl></section>`).join("")}</div>
      <h3 class="contact-heading">Tu información de contacto</h3>
      <div class="field-grid">
        ${field("customer","Nombre completo <span class='required'>*</span>",input("customer","text","Tu nombre",'autocomplete="name" maxlength="90"'))}
        ${field("phone","Teléfono / WhatsApp <span class='required'>*</span>",input("phone","tel","55 1234 5678",'autocomplete="tel" inputmode="tel" maxlength="24"'))}
        ${field("email","Correo electrónico <span class='optional'>(opcional)</span>",input("email","email","correo@ejemplo.com",'autocomplete="email" maxlength="120"'),"full")}
        <div class="field full consent-field"><label for="f-consent" class="consent-label"><input type="checkbox" id="f-consent" data-key="consent" ${state.consent?"checked":""}> <span>Acepto que los datos proporcionados se incluyan en mi solicitud para Pastelería Paju, de acuerdo con su <a href="https://pastelesfondant.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer">política de privacidad</a>.</span></label>${errors.consent?'<p class="inline-error" role="alert">'+html(errors.consent)+'</p>':''}</div>
      </div>${note("Modo demostración: la solicitud no se envía automáticamente. Podrás ver el mensaje, copiarlo o compartirlo y seleccionar las referencias.")}`;
  }
  const renderers = [renderEvent,renderCake,renderFlavors,renderDesign,renderReferences,renderReview];
  function renderStepper(){
    dom.stepper.innerHTML = steps.map((s,i)=>`<button class="step ${i===step?'active':''} ${i<step?'complete':''}" type="button" data-step="${i}" ${i>visited?"disabled":""} ${i===step?'aria-current="step"':""} aria-label="Paso ${i+1}: ${s}"><span class="step-number">${i<step?"✓":icons[stepTitles[i][2]]}</span><span class="step-label">${s==="Referencias"?"Fotos":s}</span></button>`).join("");
  }
  function renderSummary(){
    const total = (step+1)/steps.length*100;
    const rows = [
      ["event","Evento",state.occasion],
      ["event","Fecha",formatDate(state.date)],
      ["person","Invitados",state.portions?state.portions+" personas":""],
      ["cake","Pastel",[state.shape,state.tiers].filter(Boolean).join(" · ")],
      ["flavors","Sabores",[state.sponge,state.filling,state.covering].filter(Boolean).join(" · ")],
      ["design","Diseño",[state.theme,state.colors.join(", ")].filter(Boolean).join(" · ")],
      ["cake","Modelo de catálogo",state.catalogRef],
      ["image","Referencias",fileEntries.length?fileEntries.length+" fotografía(s)":""],
      ["check","Presupuesto",state.budget],
      ["check","Entrega",state.delivery]
    ].filter(r=>r[2]);
    dom.summary.innerHTML = rows.length?`<div class="summary-items">${rows.map(([icon,label,value])=>`<div class="summary-row"><span class="summary-icon">${icons[icon]}</span><div><span>${label}</span><strong>${html(value)}</strong></div></div>`).join("")}</div>`:`<div class="empty-summary"><span class="summary-empty-icon">${icons.cake}</span><strong>Tu pastel comienza aquí</strong><p>Los detalles elegidos aparecerán en este resumen mientras personalizas tu pedido.</p></div>`;
    if(dom.progressLabel)dom.progressLabel.textContent=`Paso ${step+1} de ${steps.length} · ${Math.round(total)}%`;
    if(dom.progressFill){dom.progressFill.style.width=total+"%";const track=dom.progressFill.closest("[role=progressbar]")||dom.progressFill;track.setAttribute("aria-valuenow",String(Math.round(total)));track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");}
  }
  function render(focus = false){
    document.body.classList.toggle("review-mode",step===5);
    dom.body.innerHTML = heading()+renderers[step]();
    renderStepper();renderSummary();
    dom.prev.hidden = step===0;
    dom.prev.disabled = step===0;
    dom.next.textContent=step===5?"Revisar y compartir solicitud":`Siguiente: ${steps[step+1]}`;
    dom.next.classList.toggle("whatsapp-action",step===5);
    if (focus) { byId("step-title")?.focus({preventScroll:true}); if(window.innerWidth<750) dom.body.scrollIntoView({behavior:"smooth",block:"start"}); }
  }
  const setError = (key,msg) => {if(!errors[key]) errors[key]=msg;};
  const required = (key,label) => { if (!String(state[key]).trim()) setError(key,`Indica ${label}.`); };
  function validate(index){
    errors={};
    if(index===0){
      required("occasion","la ocasión");required("date","la fecha del evento");required("portions","el número de porciones");
      if(state.date&&state.date<todayString())setError("date","Selecciona una fecha de hoy en adelante.");
      if(state.portions&&(!Number.isInteger(Number(state.portions))||Number(state.portions)<1||Number(state.portions)>1000))setError("portions","Ingresa de 1 a 1000 porciones.");
    }
    if(index===1){required("shape","la forma del pastel");required("tiers","el número de pisos");}
    if(index===2){required("sponge","el sabor");required("filling","el relleno");required("covering","la cobertura");}
    if(index===4){required("budget","el presupuesto"); required("delivery","el método de entrega"); if(state.delivery==="Entrega a domicilio")required("deliveryArea","la zona de entrega");}
    if(index===5){
      required("customer","tu nombre");required("phone","tu teléfono");
      if(state.phone&&(state.phone.replace(/\D/g,"").length<10||state.phone.replace(/\D/g,"").length>15||!/^[+\d ()-]+$/.test(state.phone)))setError("phone","Escribe un teléfono válido de 10 a 15 dígitos.");
      if(state.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email))setError("email","Escribe un correo válido.");
      if(!state.consent)setError("consent","Es necesario aceptar antes de continuar.");
    }
    return Object.keys(errors).length===0;
  }
  function move(i){
    if(i<0||i>=steps.length) return;
    if(i>step){ for(let current=step;current<i;current++){if(!validate(current)){step=current;render();focusInvalid();return;}} }
    errors={}; step=i;visited=Math.max(visited,step); render(true);
  }
  function focusInvalid(){
    const key=Object.keys(errors)[0];
    const el=byId("f-"+key);
    if(el?.matches("input,select,textarea,button"))el.focus();
    else if(el) $("button",el)?.focus();
  }
  function setValue(key,value){if(!(key in state))return;state[key]=value;if(errors[key])delete errors[key];}
  function selectFiles(files){
    uploadMessage="";
    let rejected=0,full=0,duplicates=0;
    for(const file of Array.from(files)){
      if(fileEntries.some(e=>e.file.name===file.name&&e.file.size===file.size&&e.file.lastModified===file.lastModified)){duplicates++;continue;}
      if(fileEntries.length>=5){full++;continue;}
      if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>10*1024*1024||file.size===0){rejected++;continue;}
      fileEntries.push({file,url:URL.createObjectURL(file)});
    }
    if(rejected)uploadMessage=`${rejected} archivo(s) omitidos. Usa JPG, PNG o WEBP de hasta 10 MB.`;
    if(full)uploadMessage+=(uploadMessage?" ":"")+"El límite es de 5 fotografías.";
    if(duplicates)uploadMessage+=(uploadMessage?" ":"")+"No se agregaron archivos duplicados.";
    render();
  }
  function messageText(){
    const groups=sectionDetails().map(item=>item.title.toUpperCase()+"\n"+item.rows.filter(x=>x[1]).map(([k,v])=>`${k}: ${v}`).join("\n")).join("\n\n");
    return `¡Hola, Pastelería Paju! Quisiera solicitar una cotización.\n\nSolicitud ${requestId}\n${groups}\n\nCONTACTO\nNombre: ${state.customer.trim()}\nTeléfono: ${state.phone.trim()}${state.email?"\nCorreo: "+state.email.trim():""}${fileEntries.length?"\n\nReferencias visuales: "+fileEntries.length+" archivo(s) para adjuntar en la ficha PDF o por separado.":""}\n\nGracias, quedo pendiente de la cotización y confirmación de disponibilidad.`;
  }
  function toast(message){
    let el=byId("quoteToast");
    if(!el){el=document.createElement("div");el.id="quoteToast";el.className="toast";el.setAttribute("role","status");document.body.append(el);}
    el.textContent=message;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3800);
  }
  async function copyMessage(){
    const value=messageText();
    try{await navigator.clipboard.writeText(value);}
    catch{
      const temp=document.createElement("textarea");temp.value=value;temp.style.position="fixed";temp.style.opacity="0";document.body.append(temp);temp.select();const ok=document.execCommand("copy");temp.remove();if(!ok){toast("No se pudo copiar. Selecciona el texto del mensaje manualmente.");return;}
    }
    toast("Solicitud copiada.");
  }
  function downloadMessage(){
    const blob=new Blob([messageText()],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download=requestId+".txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
    toast("Se preparó el archivo de tu solicitud.");
  }
  async function shareMessage(){
    if(!navigator.share){await copyMessage();return;}
    const text=messageText();
    const files=fileEntries.map(e=>e.file);
    const data={title:"Cotización "+requestId,text};
    if(files.length&&navigator.canShare?.({files}))data.files=files;
    try{await navigator.share(data);toast("Solicitud compartida mediante el selector de tu dispositivo.");}
    catch(e){if(e.name!=="AbortError")toast("No fue posible compartir. Puedes copiar o descargar la solicitud.");}
  }
  function downloadFile(file){
    const url=URL.createObjectURL(file),a=document.createElement("a");a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
    toast("Archivo preparado. Adjúntalo en WhatsApp.");
  }
  function openReviewDialog(){
    const old=byId("quoteDialog"); if(old)old.remove();
    const dialog=document.createElement("dialog");dialog.id="quoteDialog";dialog.className="quote-dialog";dialog.setAttribute("aria-labelledby","dialogTitle");
    let pdfFile=null;
    dialog.innerHTML=`<div class="dialog-inner">
      <div class="dialog-heading"><div><h2 id="dialogTitle">Tu solicitud está preparada</h2><p>Revisa cómo se verá el mensaje antes de compartirlo.</p></div><button type="button" class="dialog-close" data-dialog-action="close" aria-label="Cerrar">×</button></div>
      <div class="chat-preview"><div class="chat-header">${icons.phone}<div><strong>Pastelería Paju</strong><span>Vista previa · no enviado</span></div></div><pre class="message-bubble"></pre></div>
      <div class="pdf-panel"><strong>Ficha completa en PDF</strong><p class="hint">Incluye tu solicitud y las fotos seleccionadas. Compártela eligiendo el chat de Pastelería Paju o descarga el PDF y adjúntalo al borrador de WhatsApp.</p><p class="hint" id="pdfStatus" role="status">Preparando ficha…</p><div class="dialog-actions"><button type="button" class="review-action secondary" data-dialog-action="pdf-download" disabled>Descargar PDF</button><button type="button" class="review-action primary" data-dialog-action="pdf-share" hidden disabled>Compartir PDF</button></div>${fileEntries.length?'<button type="button" class="review-action secondary" data-dialog-action="photo-download">Descargar fotos originales</button>':""}</div>
      <div class="dialog-actions">
        <button type="button" class="review-action secondary" data-dialog-action="copy">Copiar solicitud</button>
        <button type="button" class="review-action secondary" data-dialog-action="download">Descargar texto</button>
      </div>
      <div class="destination"><p>WhatsApp oficial de Pastelería Paju: <strong>55 3987 7496</strong>. Si usaste datos de prueba, no envíes el mensaje.</p><button type="button" class="review-action paju-whatsapp" data-dialog-action="whatsapp">Abrir borrador en WhatsApp</button><p class="hint" id="destError" role="status">Tú decides si enviar la solicitud. No se envía automáticamente.</p></div>
      </div>`;
    $(".message-bubble",dialog).textContent=messageText();
    document.body.append(dialog);
    dialog.addEventListener("close",()=>{dialog.remove();dom.next.focus();});
    dialog.addEventListener("click",e=>{
      const a=e.target.closest("[data-dialog-action]");if(!a)return;
      switch(a.dataset.dialogAction){
        case "close":dialog.close();break;
        case "copy":copyMessage();break;
        case "download":downloadMessage();break;
        case "pdf-download":if(pdfFile)downloadFile(pdfFile);break;
        case "pdf-share":if(pdfFile&&navigator.share){navigator.share({files:[pdfFile]}).then(()=>toast("Ficha compartida. Verifica el envío en WhatsApp.")).catch(err=>{if(err.name!=="AbortError")toast("Descarga el PDF y adjúntalo manualmente.");});}break;
        case "photo-download":fileEntries.forEach(entry=>downloadFile(entry.file));break;
        case "whatsapp":{
          const url="https://wa.me/"+PAJU_WHATSAPP+"?text="+encodeURIComponent(messageText());
          window.open(url,"_blank","noopener,noreferrer");byId("destError").textContent="Se abrió el borrador; confirma el destinatario en WhatsApp antes de enviarlo.";break;
        }
      }
    });
    if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
    const references=fileEntries.slice();
    Promise.resolve().then(()=>window.buildQuotePDF(messageText(),references,requestId)).then(file=>{
      if(!dialog.isConnected)return;
      pdfFile=file;
      $("#pdfStatus",dialog).textContent="Ficha lista · "+references.length+" referencia(s) incluidas.";
      $('[data-dialog-action="pdf-download"]',dialog).disabled=false;
      const share=$('[data-dialog-action="pdf-share"]',dialog);
      if(navigator.share&&navigator.canShare?.({files:[file]})){share.hidden=false;share.disabled=false;}
    }).catch(()=>{if(dialog.isConnected)$("#pdfStatus",dialog).textContent="No se pudo crear el PDF. Descarga el texto y adjunta las fotos originales por separado.";});
  }
  function next(){
    if(!validate(step)){render();focusInvalid();return;}
    if(step<5){move(step+1);return;}
    for(let i=0;i<5;i++){if(!validate(i)){step=i;render(true);focusInvalid();return;}}
    openReviewDialog();
  }
  function fillDemo(){
    const d=new Date();d.setDate(d.getDate()+25);
    Object.assign(state,{occasion:"Cumpleaños infantil",date:[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-"),time:"16:00",portions:"40",shape:"Redondo",tiers:"2 pisos",sponge:"Vainilla",filling:"Crema de fresas",covering:"Fondant",theme:"Princesas",catalogRef:"",colors:["Rosa pastel","Lila","Dorado"],dedication:"¡Feliz cumpleaños, Sofía!",age:"6",notes:"Decoración con flores y corona.",budget:"$2,000 a $3,000 MXN",delivery:"Recolección"});
    errors={};visited=5;render();toast("Se cargó un ejemplo de configuración, puedes editarlo.");
  }
  function init(){
    dom={body:byId("wizardBody"),summary:byId("liveSummary"),stepper:byId("stepper"),prev:byId("prevBtn"),next:byId("nextBtn"),progressLabel:byId("progressLabel"),progressFill:byId("progressFill")};
    if(!dom.body||!dom.summary||!dom.stepper||!dom.prev||!dom.next)return;
    dom.body.addEventListener("input",e=>{const key=e.target.dataset.key;if(!key)return;setValue(key,e.target.type==="checkbox"?e.target.checked:e.target.value);renderSummary();if(e.target.hasAttribute("aria-invalid"))e.target.removeAttribute("aria-invalid"); e.target.closest(".field")?.querySelector(".inline-error")?.remove(); if(key==="portions"){dom.body.querySelectorAll("[data-choice=portions]").forEach(btn=>btn.classList.toggle("selected",btn.dataset.value===state.portions));}});
    dom.body.addEventListener("change",e=>{if(e.target.id==="referenceFiles"){selectFiles(e.target.files);return;}const key=e.target.dataset.key;if(key){setValue(key,e.target.type==="checkbox"?e.target.checked:e.target.value);renderSummary();e.target.closest(".field")?.querySelector(".inline-error")?.remove();}});
    dom.body.addEventListener("click",e=>{
      const target=e.target.closest("button");if(!target)return;
      if(target.dataset.choice){setValue(target.dataset.choice,target.dataset.value);render();const same=Array.from(dom.body.querySelectorAll("[data-choice]")).find(x=>x.dataset.choice===target.dataset.choice&&x.dataset.value===target.dataset.value);same?.focus({preventScroll:true});}
      if(target.dataset.color){const c=target.dataset.color;state.colors=state.colors.includes(c)?state.colors.filter(x=>x!==c):[...state.colors,c];render();Array.from(dom.body.querySelectorAll("[data-color]")).find(x=>x.dataset.color===c)?.focus({preventScroll:true});}
      if(target.id==="pickFiles")byId("referenceFiles")?.click();
      if(target.dataset.removeFile!==undefined){const index=Number(target.dataset.removeFile),[removed]=fileEntries.splice(index,1);if(removed)URL.revokeObjectURL(removed.url);uploadMessage="";render();}
      if(target.dataset.editStep!==undefined)move(Number(target.dataset.editStep));
    });
    dom.body.addEventListener("dragover",e=>{const zone=e.target.closest("#dropZone");if(zone){e.preventDefault();zone.classList.add("dragging");}});
    dom.body.addEventListener("dragleave",e=>{e.target.closest("#dropZone")?.classList.remove("dragging");});
    dom.body.addEventListener("drop",e=>{if(e.target.closest("#dropZone")){e.preventDefault();selectFiles(e.dataTransfer.files);}});
    dom.stepper.addEventListener("click",e=>{const target=e.target.closest("[data-step]");if(target)move(Number(target.dataset.step));});
    dom.prev.addEventListener("click",()=>move(step-1));dom.next.addEventListener("click",next);
    dom.body.closest("form")?.addEventListener("submit",e=>{e.preventDefault();next();});
    document.addEventListener("click",e=>{if(e.target.closest("#demoFill,[data-demo-fill]"))fillDemo();if(e.target.closest("#resetWizard,[data-reset-wizard]")){if(confirm("¿Deseas borrar los datos de esta solicitud?"))location.reload();}});
    window.addEventListener("pagehide",event=>{if(!event.persisted)fileEntries.forEach(f=>URL.revokeObjectURL(f.url));});
    render();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
