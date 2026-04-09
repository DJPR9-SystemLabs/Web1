import { useState, useEffect, useRef } from "react";

/* ── FUENTES Y ESTILOS GLOBALES ─────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth;font-size:16px}
    :root{
      --cream:#FAF7F2;--cream-md:#F0E8DF;--cream-dk:#E0CFC2;
      --bark:#2C1810;--bark-lt:#3D2416;--bark-xl:#7A6A60;--bark-muted:#9E8B7D;
      --terra:#D4845A;--terra-dk:#B86840;
      --sage:#7A9E7E;--sage-dk:#4F7553;
      --white:#FFFFFF;
      --fh:'Playfair Display',Georgia,serif;
      --fb:'Lora',Georgia,serif;
      --max:1080px;--sm:720px;
    }
    body{font-family:var(--fb);background:var(--cream);color:var(--bark);-webkit-font-smoothing:antialiased;line-height:1.75}
    a{color:inherit;text-decoration:none;cursor:pointer}
    img{max-width:100%;display:block}
    p{line-height:1.82}

    /* Typography */
    .eyebrow{font-family:var(--fb);font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--bark-muted)}
    h1,h2,h3,h4{font-family:var(--fh);color:var(--bark);line-height:1.2;font-weight:400}
    h1{font-size:clamp(2.1rem,5vw,3.6rem)}
    h2{font-size:clamp(1.6rem,3.2vw,2.5rem)}
    h3{font-size:clamp(1.15rem,2vw,1.45rem)}
    .terra{color:var(--terra)}
    .italic{font-style:italic}

    /* Layout */
    .container{max-width:var(--max);margin:0 auto;padding:0 36px}
    .container-sm{max-width:var(--sm);margin:0 auto;padding:0 36px}
    section{padding:104px 0}

    /* Divider */
    .divider-terra{width:36px;height:1.5px;background:var(--terra);margin-bottom:24px}

    /* Buttons */
    .btn{display:inline-block;padding:12px 26px;font-family:var(--fb);font-size:.875rem;cursor:pointer;transition:all .2s;border:1.5px solid transparent;letter-spacing:.02em;border-radius:2px}
    .btn-dark{background:var(--bark);color:var(--cream);border-color:var(--bark)}
    .btn-dark:hover{background:var(--terra);border-color:var(--terra)}
    .btn-outline{background:transparent;color:var(--bark);border-color:var(--cream-dk)}
    .btn-outline:hover{border-color:var(--bark)}
    .btn-terra{background:var(--terra);color:var(--cream);border-color:var(--terra);font-size:.95rem;padding:14px 36px}
    .btn-terra:hover{background:var(--terra-dk);border-color:var(--terra-dk)}

    /* Section header */
    .sec-header{margin-bottom:60px}
    .sec-header p{margin-top:18px;color:var(--bark-lt);max-width:58ch}
    .bark-bg .sec-header p{color:#C0B8B0}

    /* ── NAV */
    .nav{position:fixed;top:0;left:0;width:100%;z-index:200;background:rgba(250,247,242,.95);backdrop-filter:blur(12px);border-bottom:1px solid var(--cream-dk);transition:border-color .4s}
    .nav.scrolled{border-bottom-color:rgba(212,132,90,.3)}
    .nav-inner{display:flex;align-items:center;justify-content:space-between;padding:16px 36px;max-width:var(--max);margin:0 auto}
    .nav-logo{font-family:var(--fh);font-size:.95rem;color:var(--bark);line-height:1.3;cursor:pointer}
    .nav-logo small{display:block;font-size:.65rem;letter-spacing:.09em;text-transform:uppercase;color:var(--bark-muted);font-style:italic;margin-top:2px}
    .nav-links{display:flex;gap:28px;list-style:none;align-items:center}
    .nav-links a{font-size:.82rem;color:var(--bark-xl);transition:color .2s}
    .nav-links a:hover,.nav-links a.active{color:var(--bark)}
    .nav-cta{background:var(--bark);color:var(--cream)!important;padding:7px 16px;border-radius:2px;font-size:.78rem!important;letter-spacing:.04em;transition:background .2s!important}
    .nav-cta:hover{background:var(--terra)!important}

    /* ── HERO */
    .hero{min-height:96vh;display:flex;align-items:center;padding-top:90px;position:relative;overflow:hidden}
    .hero::after{content:'';position:absolute;right:0;top:0;width:42%;height:100%;background:var(--cream-md);z-index:0;pointer-events:none}
    .hero-inner{position:relative;z-index:1;max-width:600px}
    .hero-eyebrow{margin-bottom:22px}
    .hero h1{margin-bottom:26px}
    .hero-lead{font-size:1.08rem;color:var(--bark-xl);margin-bottom:44px;max-width:50ch}
    .hero-actions{display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
    .hero-micro{font-size:.75rem;color:var(--bark-muted);font-style:italic}

    /* ── DARK SECTION */
    .bark-bg{background:var(--bark)}
    .bark-bg h2,.bark-bg h3{color:var(--cream)}
    .bark-bg .eyebrow{color:var(--terra)}
    .bark-bg .divider-terra{background:var(--terra)}

    /* Situaciones */
    .sit-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.05);margin-top:60px}
    .sit-item{padding:36px 28px;background:var(--bark);transition:background .3s}
    .sit-item:hover{background:#3D2416}
    .sit-num{font-family:var(--fh);font-size:2rem;color:var(--terra);line-height:1;margin-bottom:16px;opacity:.65}
    .sit-item p{font-size:.9rem;color:#B0A098;line-height:1.78;max-width:none}

    /* ── MÉTODO */
    .meta-grid{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--cream-dk);margin-bottom:52px}
    .meta-cell{padding:38px 28px;border-right:1px solid var(--cream-dk);transition:background .3s;cursor:default}
    .meta-cell:last-child{border-right:none}
    .meta-cell:hover{background:var(--cream-md)}
    .meta-letter{font-family:var(--fh);font-size:3.4rem;color:var(--cream-dk);line-height:1;margin-bottom:12px;transition:color .3s}
    .meta-cell:hover .meta-letter{color:var(--terra)}
    .meta-name{font-family:var(--fh);font-size:.95rem;font-weight:600;margin-bottom:4px}
    .meta-weeks{font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bark-muted);margin-bottom:14px}
    .meta-desc{font-size:.87rem;color:var(--bark-lt);line-height:1.7;max-width:none}
    .meta-quote{background:var(--cream-md);border-left:3px solid var(--terra);padding:30px 34px;margin-bottom:50px}
    .meta-quote blockquote{font-family:var(--fh);font-size:1.1rem;font-style:italic;color:var(--bark);line-height:1.65}
    .meta-quote cite{display:block;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bark-muted);margin-top:16px;font-style:normal}

    /* ── PROCESO */
    .proceso-bg{background:var(--cream-md)}
    .proceso-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:56px;margin-top:60px}
    .proceso-num{font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--terra);margin-bottom:16px}
    .proceso-title{font-family:var(--fh);font-size:1.3rem;margin-bottom:14px}
    .proceso-desc{font-size:.9rem;color:var(--bark-lt);line-height:1.8;max-width:none}
    .proceso-result{margin-top:18px;font-size:.78rem;color:var(--sage-dk);font-style:italic}

    /* ── CTA section */
    .cta-section{background:var(--bark);padding:104px 0;text-align:center}
    .cta-lead{color:#C0B8B0;font-size:1.02rem;max-width:50ch;margin:0 auto 42px;line-height:1.85}
    .cta-micro{margin-top:18px;font-size:.75rem;color:var(--bark-muted);font-style:italic}

    /* ── BLOG */
    .pilar-card{background:var(--bark);padding:34px 32px;border-radius:2px;display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:18px;cursor:pointer;transition:background .2s;border:none;width:100%;text-align:left}
    .pilar-card:hover{background:#3D2416}
    .pilar-tag{font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--terra);margin-bottom:8px}
    .pilar-title{font-family:var(--fh);font-size:1.2rem;color:var(--cream);margin-bottom:6px}
    .pilar-meta{font-size:.75rem;color:var(--bark-muted);font-style:italic}
    .pilar-arrow{font-size:1.3rem;color:var(--terra);flex-shrink:0}
    .arch-label{font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:var(--bark-muted);margin:44px 0 16px}
    .cluster-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
    .cluster-card{border:1px solid var(--cream-dk);background:var(--white);padding:28px 24px;cursor:pointer;transition:border-color .2s,transform .2s;display:block;text-align:left;width:100%;border-radius:0}
    .cluster-card:hover{border-color:var(--terra);transform:translateY(-2px)}
    .card-tag{font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--sage-dk);margin-bottom:12px}
    .card-title{font-family:var(--fh);font-size:1rem;color:var(--bark);margin-bottom:10px;line-height:1.35}
    .card-desc{font-size:.84rem;color:var(--bark-xl);line-height:1.7;max-width:none}
    .card-kw{margin-top:14px;font-size:.72rem;color:var(--bark-muted);font-style:italic;padding-top:12px;border-top:1px solid var(--cream-dk)}

    /* ── SERVICIOS */
    .servicio-item{border:1px solid var(--cream-dk);padding:40px 36px;margin-bottom:14px;transition:border-color .2s}
    .servicio-item:hover{border-color:var(--terra)}
    .servicio-tag{font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--terra);margin-bottom:12px}
    .servicio-title{font-family:var(--fh);font-size:1.4rem;margin-bottom:16px}
    .servicio-desc{font-size:.95rem;color:var(--bark-lt);line-height:1.82;max-width:62ch}
    .servicio-details{display:flex;gap:32px;margin-top:24px;flex-wrap:wrap}
    .servicio-detail{font-size:.8rem;color:var(--bark-muted)}
    .servicio-detail strong{display:block;color:var(--bark);font-weight:500;margin-bottom:2px}

    /* ── CONTACTO */
    .contacto-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;margin-top:64px}
    .faq-item{padding:20px 0;border-bottom:1px solid var(--cream-dk)}
    .faq-item:first-child{border-top:1px solid var(--cream-dk)}
    .faq-q{font-family:var(--fh);font-size:.96rem;margin-bottom:8px}
    .faq-a{font-size:.87rem;color:var(--bark-lt);line-height:1.76;max-width:none}
    .contact-box{background:var(--white);border:1px solid var(--cream-dk);padding:40px 36px}
    .contact-box h4{font-family:var(--fh);font-size:1.15rem;margin-bottom:24px}
    .form-field{margin-bottom:18px}
    .form-label{display:block;font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bark-muted);margin-bottom:6px}
    .form-input,.form-textarea{width:100%;padding:11px 14px;border:1px solid var(--cream-dk);background:var(--cream);font-family:var(--fb);font-size:.9rem;color:var(--bark);border-radius:2px;outline:none;transition:border-color .2s}
    .form-input:focus,.form-textarea:focus{border-color:var(--terra)}
    .form-textarea{height:96px;resize:vertical}
    .form-submit{width:100%;padding:13px;background:var(--bark);color:var(--cream);border:none;font-family:var(--fb);font-size:.9rem;letter-spacing:.03em;cursor:pointer;border-radius:2px;transition:background .2s}
    .form-submit:hover{background:var(--terra)}
    .form-note{font-size:.74rem;color:var(--bark-muted);text-align:center;margin-top:12px;font-style:italic}

    /* ── ARTÍCULO */
    .art-hero{padding:130px 0 68px;border-bottom:1px solid var(--cream-dk)}
    .art-meta{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:24px}
    .art-tag{font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:var(--sage-dk);border:1px solid var(--cream-dk);padding:3px 10px}
    .art-read{font-size:.75rem;color:var(--bark-muted);font-style:italic}
    .art-body{padding:72px 0}
    .art-content{max-width:66ch}
    .art-content h2{font-size:1.5rem;margin:52px 0 18px}
    .art-content h3{font-size:1.18rem;margin:36px 0 14px}
    .art-content p{margin-bottom:20px;color:var(--bark-lt);font-size:1rem;max-width:none}
    .art-content strong{color:var(--bark);font-weight:500}
    .art-highlight{background:var(--cream-md);border-left:3px solid var(--terra);padding:20px 24px;margin:28px 0}
    .art-highlight p{color:var(--bark);font-style:italic;margin:0}
    .art-cta{background:var(--bark);padding:42px 40px;text-align:center;margin-top:56px}
    .art-cta p{color:#C0B8B0;margin:0 auto 22px;font-size:.93rem;max-width:50ch}
    .related{padding:72px 0;background:var(--cream-md)}
    .related h3{margin-bottom:32px}
    .related-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}

    /* ── FOOTER */
    .footer{background:var(--bark);padding:64px 0 40px}
    .footer-top{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:32px;margin-bottom:48px;padding-bottom:48px;border-bottom:1px solid #3D2416}
    .footer-brand{font-family:var(--fh);font-size:1.05rem;color:var(--cream);line-height:1.3}
    .footer-brand small{display:block;font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bark-muted);font-style:italic;margin-top:6px}
    .footer-links{display:flex;flex-direction:column;gap:14px}
    .footer-link{display:flex;align-items:center;gap:12px;color:#C0B8B0;font-size:.87rem;transition:color .2s}
    .footer-link:hover{color:var(--terra)}
    .footer-icon{width:30px;height:30px;border-radius:50%;border:1px solid #3D2416;display:flex;align-items:center;justify-content:center;font-size:.65rem;color:var(--terra);flex-shrink:0}
    .footer-bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}
    .footer-legal{font-size:.72rem;color:var(--bark-muted)}

    /* ── RESPONSIVE */
    @media(max-width:900px){
      .nav-links{display:none}
      .hero::after{display:none}
      .sit-grid{grid-template-columns:1fr 1fr}
      .meta-grid{grid-template-columns:1fr 1fr}
      .proceso-grid{grid-template-columns:1fr;gap:40px}
      .contacto-grid{grid-template-columns:1fr;gap:48px}
    }
    @media(max-width:600px){
      section{padding:72px 0}
      .container,.container-sm{padding:0 20px}
      .nav-inner{padding:14px 20px}
      .sit-grid{grid-template-columns:1fr}
      .meta-grid{grid-template-columns:1fr}
      .hero{min-height:auto;padding:110px 0 72px}
    }
  `}</style>
);

/* ── DATOS DE ARTÍCULOS ─────────────────────────────────────────── */
const ARTICLES = [
  {
    id: "art01",
    tag: "Artículo pilar",
    category: "Salud metabólica",
    title: "Salud metabólica: qué es realmente y por qué afecta tu energía aunque comas bien",
    intro: "La mayoría de las personas que llegan a consulta comen razonablemente bien. Duermen lo que pueden. Y aun así el cuerpo no responde. Este artículo explica por qué.",
    kw: "salud metabólica · mejorar salud metabólica sin dieta estricta",
    read: "8 min",
    pilar: true,
    related: ["art02","art03","art06"],
    content: [
      { type:"p", text: `Existe una frase que aparece con frecuencia en consulta: "Mis analíticas salen bien, pero no me siento bien." No es una queja vaga. Es la descripción precisa de lo que ocurre cuando el metabolismo trabaja en contra de quien lo lleva, sin que los marcadores habituales lo detecten todavía.` },
      { type:"p", text: "La salud metabólica no es solo glucosa en ayunas dentro del rango normal. Es un sistema complejo que incluye cómo se procesa la energía, cómo responden las células a la insulina, cómo se gestiona la inflamación de base y cómo se sincroniza todo eso con el ritmo del día." },
      { type:"h2", text: "¿Qué es la salud metabólica y qué tiene que ver con tu energía?" },
      { type:"p", text: "El metabolismo no es solo lo que se quema. Es el conjunto de procesos que permiten al cuerpo producir energía, regularla y distribuirla donde hace falta. Cuando ese sistema funciona bien, la energía es estable a lo largo del día. Cuando empieza a fallar de forma incipiente, los síntomas aparecen mucho antes de que ninguna analítica lo confirme." },
      { type:"p", text: "En 8 de cada 10 casos que llegan a consulta con fatiga sin causa aparente, encontramos el mismo patrón: resistencia insulínica incipiente combinada con inflamación de bajo grado. No es una enfermedad. Es un estado metabólico que puede revertirse completamente con la orientación correcta." },
      { type:"highlight", text: `"El metabolismo no falla de golpe. Se adapta progresivamente a condiciones que ya no le funcionan. El cuerpo no ha dejado de responder — está respondiendo de forma completamente lógica a un contexto que ha cambiado."` },
      { type:"h2", text: "Lo que ocurre cuando el metabolismo trabaja en tu contra" },
      { type:"p", text: "Cuando el cortisol se mantiene elevado de forma crónica — lo que ocurre en prácticamente cualquier persona con una vida laboral exigente — el cuerpo empieza a acumular preferentemente grasa abdominal, a procesar peor la glucosa después de las comidas y a producir energía de forma menos eficiente." },
      { type:"p", text: "El resultado se traduce en picos y valles de energía que no responden al café, cansancio al levantarse aunque se haya dormido bien, claridad mental reducida en las horas críticas del día y una sensación general de que el cuerpo ya no funciona como antes." },
      { type:"h2", text: "Los cinco marcadores que definen si tu salud metabólica está bien" },
      { type:"p", text: "La medicina convencional usa rangos amplios diseñados para detectar enfermedad, no deterioro funcional. Estos cinco marcadores, revisados desde un enfoque funcional, ofrecen mucha más información sobre cómo está funcionando el sistema:" },
      { type:"p", text: "Glucosa en ayunas: el rango clínico acepta hasta 100 mg/dL. Desde un enfoque funcional, por encima de 85 ya hay señales de ajuste. Insulina en ayunas: a menudo no se solicita en las analíticas estándar, pero es el marcador más sensible de resistencia insulínica incipiente. Triglicéridos: por encima de 100 mg/dL en ayunas empieza a contarse la historia metabólica. PCR ultrasensible: el marcador de inflamación de bajo grado que los análisis convencionales omiten. Ferritina: frecuentemente interpretada solo como marcador de hierro, es también un reactante de fase aguda inflamatoria." },
      { type:"h2", text: "Por qué comer bien no es suficiente: el caso de las 800 calorías" },
      { type:"p", text: "Una clienta llegó a consulta después de meses comiendo lo mínimo. Había perdido algo al principio. Luego nada. Luego empezó a ganar. Lo que había ocurrido era predecible: al restringir tanto la ingesta calórica, su cuerpo entendió que se estaba acabando la comida. Entonces hizo lo que llevan haciendo nuestros ancestros durante miles de años: acumular todo lo que podía." },
      { type:"p", text: "Lo que se hizo fue aumentar gradualmente la densidad nutricional. Más proteína, alimento real, variedad. Su comentario semanas después fue este: \"¿Cómo es posible que comiendo casi el doble haya perdido 4 kilos?\" La respuesta era sencilla: su cuerpo ya no estaba en modo de conservación." },
      { type:"highlight", text: `"Comer bien no es suficiente si el cuerpo está gestionando una situación de escasez percibida. La calidad y el momento de lo que se come importa tanto como la cantidad — en muchos casos, más."` },
      { type:"h2", text: "Qué mejorar primero cuando el metabolismo se regula" },
      { type:"p", text: "El orden importa. Intentar cambiar la composición corporal sin regularizar primero la glucosa y la insulina es trabajar en contra de la fisiología. Intentar mejorar la energía sin entender el cortisol y el ritmo circadiano es tratar síntomas sin tocar la causa." },
      { type:"p", text: "El Método M.E.T.A. parte de ahí: primero el metabolismo, luego la energía, luego el timing y finalmente la adaptación física. En ese orden. Porque en ese orden es como el cuerpo está dispuesto a cambiar." },
    ]
  },
  {
    id: "art02", tag: "Resistencia insulínica", category: "Resistencia insulínica",
    title: "Resistencia a la insulina: los síntomas que llevas años ignorando y cómo mejorarla sin medicación",
    intro: "El marcador que casi nunca se solicita en una analítica estándar y que explica buena parte del cansancio, la grasa abdominal y la niebla mental que describes.",
    kw: "mejorar resistencia a la insulina sin medicación", read: "6 min", pilar: false,
    related: ["art01","art06"],
    content: [
      { type:"p", text: "La resistencia insulínica es, con casi toda probabilidad, el problema metabólico más infradiagnosticado de nuestra época. No porque sea difícil de detectar, sino porque normalmente no se busca hasta que ya hay una diabetes tipo 2 establecida. Para ese momento, el proceso lleva años activo." },
      { type:"p", text: "Cuando se solicita insulina en ayunas junto con la glucosa, los resultados son frecuentemente reveladores: personas con glucosa en rango normal pero con insulina elevada. Eso indica que el páncreas está trabajando mucho más de lo necesario para mantener esa glucosa estable. Eso es resistencia insulínica incipiente." },
      { type:"highlight", text: `"La resistencia insulínica no espera a que la glucosa suba. Se instala años antes, silenciosamente. La insulina elevada en ayunas es la señal de alarma temprana que los análisis estándar no recogen."` },
      { type:"h2", text: "Síntomas que casi nadie asocia con la insulina" },
      { type:"p", text: "El bajón de energía a media mañana o a media tarde. El hambre que aparece dos horas después de comer aunque la comida haya sido completa. La dificultad para concentrarse en las horas del post-almuerzo. La acumulación preferente de grasa en la zona abdominal. La necesidad de algo dulce bajo presión. Todos estos síntomas tienen un denominador común: la glucosa inestable y la respuesta insulínica desproporcionada que la acompaña." },
      { type:"h2", text: "El mecanismo: qué ocurre en el cuerpo" },
      { type:"p", text: "Cuando las células musculares y hepáticas pierden sensibilidad a la insulina, el páncreas produce cada vez más insulina para mantener la glucosa estable. Este proceso puede mantenerse durante años antes de que la glucosa en ayunas salga del rango normal. Sin embargo, durante todo ese tiempo el cuerpo está funcionando en un modo de mayor esfuerzo metabólico con menor eficiencia energética." },
      { type:"h2", text: "Cómo mejorarla sin medicación: lo que funciona" },
      { type:"p", text: "La resistencia insulínica es uno de los problemas metabólicos que mejor responde a cambios en la alimentación y el estilo de vida cuando se abordan en el orden correcto. La primera intervención no es eliminar los carbohidratos. Es mejorar la densidad nutricional, el timing de las comidas y el contexto metabólico en el que esas comidas ocurren." },
      { type:"p", text: "En 8 de cada 10 casos con este patrón, los primeros cambios visibles en la energía y en las analíticas aparecen entre la semana 3 y la semana 6. Sin medicación. Sin restricciones extremas." },
    ]
  },
  {
    id: "art03", tag: "Energía", category: "Energía",
    title: "Cómo recuperar la energía cuando ya has probado de todo y nada funciona",
    intro: "Ocho horas de sueño, alimentación razonable, algo de ejercicio y el cansancio persiste. El problema no está donde lo estás buscando.",
    kw: "cómo recuperar energía después de los 40", read: "6 min", pilar: false,
    related: ["art01","art08"],
    content: [
      { type:"p", text: "La fatiga crónica sin causa aparente es uno de los síntomas más frustrantes precisamente porque las soluciones evidentes no funcionan. Dormir más. Comer mejor. Hacer más ejercicio. Y sin embargo el cansancio persiste, o incluso se intensifica." },
      { type:"p", text: "Lo que ocurre en la mayoría de estos casos es que el cuerpo está produciendo energía de forma ineficiente, no insuficiente. La causa no es que se duerma poco — es que el cortisol cronificado impide que el sueño cumpla su función recuperadora. No es que se coma mal — es que el timing de las comidas desajusta la glucosa y genera picos y valles de energía que no tienen nada que ver con la calidad de lo que se come." },
      { type:"highlight", text: `"La energía no es un problema de cantidad de sueño ni de calidad de la alimentación cuando ambas son razonables. Es un problema de eficiencia metabólica. Y eso puede corregirse."` },
      { type:"h2", text: "El metabolismo como sistema de energía: lo que raramente se explica" },
      { type:"p", text: "Las mitocondrias, las organelas que producen energía en cada célula, funcionan de forma óptima dentro de una ventana metabólica estrecha: glucosa estable, inflamación baja, cortisol en ritmo circadiano normal. Cuando cualquiera de esas tres condiciones falla, la producción energética se vuelve errática." },
      { type:"p", text: "En los casos que presentan este patrón, la energía empieza a estabilizarse entre la semana 2 y la semana 3 al ajustar el timing de las comidas y regularizar la glucosa del post-almuerzo, antes de cualquier cambio en suplementación o protocolo de ejercicio." },
      { type:"h2", text: "Errores que perpetúan el cansancio" },
      { type:"p", text: "Compensar el cansancio con cafeína en exceso, saltarse el desayuno pensando que así se pierde peso, entrenar en ayunas sin haber estabilizado la glucosa primero o mantener una ingesta calórica muy baja son cuatro de los errores más frecuentes que alimentan el ciclo de fatiga." },
      { type:"p", text: "Ninguno de ellos es un problema de falta de disciplina. Son decisiones razonables tomadas con información incompleta sobre cómo funciona el sistema metabólico en un contexto de estrés crónico." },
    ]
  },
  {
    id: "art04", tag: "Composición corporal", category: "Composición corporal",
    title: "Composición corporal después de los 40: qué funciona cuando lo demás ya no responde",
    intro: "El cuerpo no ha dejado de responder. Ha cambiado las condiciones bajo las que responde. Y eso tiene solución, aunque no sea la misma que antes.",
    kw: "recomposición corporal después de los 40", read: "6 min", pilar: false,
    related: ["art08","art05"],
    content: [
      { type:"p", text: "A partir de los 40, la ecuación que funcionaba antes deja de ser válida. Entrenar más no produce los mismos resultados. Comer menos tampoco. Lo que ocurre fisiológicamente es una combinación de cambios hormonales, especialmente en cortisol, insulina y hormonas sexuales, que desplazan el equilibrio hacia la acumulación de grasa y la pérdida de masa muscular si no se aborda con el enfoque correcto." },
      { type:"highlight", text: `"La recomposición corporal después de los 40 no empieza en el gimnasio. Empieza en la regularización metabólica que permite que el ejercicio produzca el efecto que se supone que tiene que producir."` },
      { type:"h2", text: "Lo que realmente ocurre a partir de los 40" },
      { type:"p", text: "La resistencia insulínica incipiente hace que la glucosa después de las comidas permanezca elevada más tiempo, favoreciendo el almacenamiento de grasa. El cortisol cronificado por la carga laboral aumenta la acumulación de grasa abdominal y reduce la sensibilidad de los receptores musculares a la insulina. El resultado neto: más grasa, menos músculo, aunque el peso total no cambie." },
      { type:"p", text: "Los cambios en composición corporal son visibles a partir de la semana 6 a 8 del protocolo correcto, no de uno genérico, sino del que parte de la analítica y el contexto real de cada persona." },
      { type:"h2", text: "Qué funciona y qué no" },
      { type:"p", text: "Lo que no funciona es aumentar el déficit calórico cuando el metabolismo ya está en modo de conservación. Tampoco funciona añadir más horas de entrenamiento cuando la recuperación está comprometida por el cortisol elevado." },
      { type:"p", text: "Lo que funciona es regularizar la glucosa primero, mejorar la calidad y el timing de las proteínas, y coordinar la actividad física con el protocolo metabólico en lugar de añadirla como una capa independiente. En ese orden." },
    ]
  },
  {
    id: "art05", tag: "Antiaging", category: "Antiaging",
    title: "Antiaging real: qué ralentiza el envejecimiento de verdad (y qué solo vende bien)",
    intro: "El mercado del antiaging mueve miles de millones. La mayor parte de lo que vende no tiene evidencia sólida. Lo que sí funciona es, en cambio, sorprendentemente accesible.",
    kw: "antiaging real sin suplementos caros", read: "6 min", pilar: false,
    related: ["art08","art06"],
    content: [
      { type:"p", text: "Hay una industria construida sobre el deseo de envejecer bien que ofrece suplementos, dispositivos y protocolos con evidencia muy limitada. No siempre por deshonestidad, sino porque el envejecimiento es un proceso complejo y los atajos rara vez funcionan como se promete." },
      { type:"p", text: "Lo que tiene evidencia robusta, y que cualquier protocolo serio de optimización metabólica incluye, son cuatro pilares que no requieren ningún suplemento especial: control de la inflamación crónica, estabilización de la glucosa, calidad del sueño profundo y mantenimiento de la masa muscular." },
      { type:"highlight", text: `"El envejecimiento acelerado no es inevitable. Es, en buena parte, el resultado acumulado de inflamación crónica, glucosa inestable y cortisol elevado, los tres factores más modificables con la orientación correcta."` },
      { type:"h2", text: "Los cuatro pilares del envejecimiento bien estudiados" },
      { type:"p", text: "La inflamación crónica de bajo grado está directamente correlacionada con el envejecimiento acelerado. Reducirla es el primer objetivo. La glucosa inestable daña el colágeno y otras proteínas estructurales a través de un proceso llamado glicación, uno de los mecanismos centrales del envejecimiento visible. El sueño profundo es cuando se produce la mayor parte de la hormona de crecimiento y se reparan los tejidos dañados durante el día. Sin sueño de calidad no hay antiaging real. La masa muscular es el mayor depósito de glucosa del cuerpo y el tejido metabólicamente más activo: perderla acelera prácticamente todos los marcadores del envejecimiento." },
      { type:"h2", text: "Lo que no funciona aunque suene bien" },
      { type:"p", text: "Los suplementos de NMN, el ayuno de varios días sin preparación metabólica previa, las dietas muy restrictivas mantenidas de forma crónica o los protocolos de frío extremo sin base metabólica sólida tienen en común que abordan síntomas del envejecimiento sin corregir las causas raíz que lo aceleran." },
    ]
  },
  {
    id: "art06", tag: "Metabolismo", category: "Metabolismo",
    title: "Por qué no bajas de peso aunque comas poco: el mecanismo que nadie te explica",
    intro: "No es falta de disciplina. Es fisiología. Y entenderla cambia completamente el enfoque.",
    kw: "por qué no pierdo peso aunque coma poco · metabolismo lento", read: "6 min", pilar: false,
    related: ["art01","art03"],
    content: [
      { type:"p", text: "La adaptación metabólica es uno de los mecanismos más documentados en fisiología nutricional y, al mismo tiempo, uno de los más ignorados en la práctica cotidiana. En términos directos: cuando se reduce drásticamente la ingesta calórica durante un período prolongado, el cuerpo reduce su metabolismo basal para conservar energía." },
      { type:"p", text: "No es sabotaje. Es inteligencia biológica. El cuerpo entiende que se está acabando la comida y hace lo que llevan haciendo nuestros ancestros durante miles de años: acumular todo lo que puede y gastar lo mínimo posible." },
      { type:"highlight", text: `"Comer menos puede ser exactamente el problema. No porque las calorías no importen, sino porque el contexto en el que esas calorías llegan importa igual o más que su cantidad."` },
      { type:"h2", text: "El caso de las 800 calorías" },
      { type:"p", text: "Una clienta llegó a consulta después de meses comiendo alrededor de 800 calorías diarias. Había perdido 3 kilos al principio. Luego nada. Luego empezó a ganar peso a pesar de comer menos que nunca." },
      { type:"p", text: "Lo que se hizo fue aumentar gradualmente la densidad nutricional. Más proteína, más variedad, más alimento real. Comiendo casi el doble de calorías que antes. En 8 semanas había perdido 4 kilos. Su cuerpo ya no estaba en modo de conservación." },
      { type:"h2", text: "Qué funciona para salir del bloqueo metabólico" },
      { type:"p", text: "El primer paso no es comer menos sino comer mejor en el contexto metabólico correcto. Regularizar la glucosa. Reducir la inflamación. Restaurar la sensibilidad insulínica. Cuando el cuerpo vuelve a confiar en el suministro de energía, la pérdida de grasa ocurre de forma natural, sin restricciones extremas ni déficits insostenibles." },
      { type:"p", text: "Esto no significa comer sin criterio. Significa que la densidad nutricional, el timing y la variedad importan más que el número de calorías cuando el metabolismo está en modo adaptativo." },
    ]
  },
  {
    id: "art07", tag: "Inflamación crónica", category: "Inflamación crónica",
    title: "Inflamación crónica: los síntomas que parecen normales y cómo reducirla sin cambiar tu vida entera",
    intro: "La inflamación crónica de bajo grado es el factor silencioso que explica síntomas que llevas tiempo asumiendo como parte de tu rutina sin que lo sean.",
    kw: "inflamación crónica síntomas y cómo reducirla", read: "6 min", pilar: false,
    related: ["art01","art08"],
    content: [
      { type:"p", text: "La inflamación aguda es la que se conoce bien: el tobillo torcido que se hincha, la herida que enrojece. Tiene un inicio claro, una función protectora y un final. La inflamación crónica de bajo grado no funciona así. Es silenciosa, persistente y sus síntomas son tan graduales que se acaban considerando parte de la normalidad." },
      { type:"p", text: "Hinchazón abdominal frecuente. Cansancio que no desaparece con el descanso. Digestiones lentas. Dolores articulares leves que aparecen y desaparecen. Niebla mental. Piel que ha cambiado. Todos estos síntomas, cuando aparecen juntos, cuentan la misma historia: inflamación sistémica de bajo grado que lleva tiempo activa." },
      { type:"highlight", text: `"La inflamación crónica no espera a que aparezca ningún diagnóstico. Lleva años instalada antes de que los marcadores estándar la detecten. Sus síntomas son tan graduales que se normalizan."` },
      { type:"h2", text: "Cómo funciona la inflamación crónica en el cuerpo" },
      { type:"p", text: "Las citocinas inflamatorias, las moléculas mensajeras que orquestan la respuesta inflamatoria, cuando se mantienen elevadas de forma crónica empiezan a interferir con prácticamente todos los sistemas del cuerpo: el metabolismo energético, la regulación de la glucosa, la función cognitiva, la calidad del sueño y la composición corporal." },
      { type:"p", text: "En la mayoría de casos con este patrón, la hinchazón cede entre la semana 3 y 4 ajustando el timing y la selección de alimentos. Sin protocolos extremos. Sin eliminar grupos de alimentos enteros." },
      { type:"h2", text: "Errores comunes al intentar abordarla" },
      { type:"p", text: "Eliminar el gluten sin confirmación de sensibilidad, hacer ayunos agresivos sin preparación metabólica previa, o tomar antiinflamatorios de forma crónica son respuestas comprensibles pero que no tocan la causa raíz. El intestino, la microbiota y el eje intestino-cerebro son el punto de entrada correcto para abordar la inflamación sistémica de forma duradera." },
    ]
  },
  {
    id: "art08", tag: "Estilo de vida · Pilar práctico", category: "Hábitos",
    title: "Hábitos saludables cuando no tienes tiempo: el sistema que sí funciona",
    intro: "El problema no es el tiempo. Es el sistema. Un sistema mal diseñado garantiza el fracaso aunque la motivación sea máxima.",
    kw: "hábitos saludables cuando no tienes tiempo · cómo mantener hábitos con trabajo intenso", read: "7 min", pilar: false,
    related: ["art02","art01"],
    content: [
      { type:"p", text: "La mayoría de los intentos de mejorar la alimentación y los hábitos de vida fracasan por la misma razón: están diseñados para personas con tiempo libre, sin estrés crónico y con una agenda predecible. Es decir, para muy pocas personas de las que llegan a consulta." },
      { type:"p", text: "Lo que funciona no son los hábitos perfectos. Son los hábitos consistentes, adaptados al contexto real de cada persona. El secreto no está en hacerlo todo perfecto durante una temporada. Está en la sostenibilidad y el equilibrio, en la escala de grises en lugar del blanco o negro." },
      { type:"highlight", text: `"La constancia inteligente es el único milagro que existe. No la perfección puntual, sino la acción correcta repetida con suficiente frecuencia como para que el cuerpo se adapte."` },
      { type:"h2", text: "El sistema que sí funciona" },
      { type:"p", text: "Hay tres variables que determinan si un hábito se sostiene en una persona con una vida laboral exigente: la carga cognitiva que requiere, la resistencia que genera en el contexto real y el tiempo hasta los primeros resultados visibles." },
      { type:"p", text: "Un protocolo que requiere planificación diaria, preparación de comidas de una hora y eliminación de alimentos socialmente relevantes tiene una resistencia tan alta que fracasa incluso con máxima motivación. Por eso el primer paso del Método M.E.T.A. no es un cambio radical, es una reorganización del timing y la selección dentro de lo que ya existe." },
      { type:"h2", text: "Los hábitos con más impacto en menos tiempo" },
      { type:"p", text: "El timing del desayuno. La composición del almuerzo en términos de macronutrientes. El espacio entre la cena y el desayuno del día siguiente. Estos tres ajustes, correctamente aplicados al contexto de cada persona, producen más impacto metabólico que la mayoría de protocolos que exigen sacrificios mucho mayores." },
      { type:"p", text: "No porque sean soluciones mágicas, sino porque actúan directamente sobre los mecanismos que regulan la glucosa, el cortisol y la energía. Y lo hacen sin añadir carga cognitiva ni conflicto con la vida social." },
      { type:"h2", text: "Por qué los hábitos no se sostienen" },
      { type:"p", text: "Los hábitos se rompen cuando la resistencia supera la motivación. La motivación fluctúa. La resistencia, en cambio, permanece constante si no se diseña el sistema para reducirla. Reducir la fricción de los hábitos correctos y aumentar la fricción de los incorrectos es más efectivo que depender de la disciplina." },
    ]
  },
];

/* ── COMPONENTES ─────────────────────────────────────────────────── */
function Nav({ page, setPage, setArt }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (p) => { setPage(p); setArt(null); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => go("home")}>
          Álvaro Fernández Roberts
          <small>Nutricionista · Método M.E.T.A.</small>
        </div>
        <ul className="nav-links">
          <li><a onClick={() => go("servicios")} className={page === "servicios" ? "active" : ""}>Método</a></li>
          <li><a onClick={() => go("blog")} className={page === "blog" ? "active" : ""}>Blog</a></li>
          <li><a onClick={() => go("contacto")} className={page === "contacto" ? "active" : ""}>Contacto</a></li>
          <li><a href="https://tally.so/r/eq21oE" target="_blank" rel="noopener" className="nav-cta">Hacer el check</a></li>
        </ul>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            Álvaro Fernández Roberts
            <small>Nutricionista · Optimización metabólica · Método M.E.T.A.</small>
          </div>
          <div className="footer-links">
            <a href="mailto:alvaro.fernandez.nutricion@gmail.com" className="footer-link">
              <span className="footer-icon">@</span>
              alvaro.fernandez.nutricion@gmail.com
            </a>
            <a href="https://linkedin.com/in/alvarofernandezroberts" className="footer-link" target="_blank" rel="noopener">
              <span className="footer-icon">in</span>
              LinkedIn · Álvaro Fernández Roberts
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-legal">© 2026 Álvaro Fernández Roberts. Todos los derechos reservados.</span>
          <span className="footer-legal">Esta web no ofrece servicios médicos ni instrumentos de diagnóstico clínico.</span>
        </div>
      </div>
    </footer>
  );
}

/* ── PÁGINAS ─────────────────────────────────────────────────────── */
function HomePage({ setPage, setArt }) {
  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const goArt = (id) => { setArt(id); setPage("article"); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <p className="eyebrow hero-eyebrow">Optimización metabólica · Profesionales</p>
            <h1>Tu cuerpo está respondiendo a lo que no ve.<br /><span className="terra italic">La pregunta es qué.</span></h1>
            <p className="hero-lead">Cuando comes razonablemente bien, duermes lo que puedes y la energía sigue sin aparecer, el problema rara vez está donde lo estás buscando. Trabajo con profesionales para encontrar ese punto de entrada y corregirlo de forma estructurada.</p>
            <div className="hero-actions">
              <a href="https://tally.so/r/eq21oE" target="_blank" rel="noopener" className="btn btn-dark">Hacer el Check Metabólico</a>
              <a onClick={() => go("servicios")} className="btn btn-outline">Ver el método</a>
            </div>
            <p className="hero-micro">3 minutos · Gratuito · Orientación personalizada en tu correo</p>
          </div>
        </div>
      </section>

      {/* PARA QUIÉN */}
      <section style={{ padding: 0 }} className="bark-bg">
        <div className="container" style={{ paddingTop: 104, paddingBottom: 104 }}>
          <div className="sec-header">
            <p className="eyebrow">¿Alguna de estas frases describe tu situación?</p>
            <div className="divider-terra"></div>
            <h2 style={{ maxWidth: 560 }}>No es que no te esfuerces.<br />Es que el esfuerzo va en la dirección equivocada.</h2>
            <p>Reconocer el patrón es el primer paso. Si alguna de estas frases refleja lo que estás viviendo, el check metabólico es para ti.</p>
          </div>
          <div className="sit-grid">
            {[
              ["01", "Te levantas cansado aunque hayas dormido. La energía tarda en llegar y algunos días no llega."],
              ["02", "Comes razonablemente bien, no te obsesionas, y sin embargo tu cuerpo lleva meses sin responder."],
              ["03", "Notas hinchazón o malestar digestivo con una frecuencia que ya asumes como parte de tu rutina."],
              ["04", "Tu claridad mental ya no es la de antes. Mantener el foco durante una jornada completa es cada vez más costoso."],
              ["05", "Has ganado grasa abdominal que no responde al ejercicio ni a comer menos."],
              ["06", "Tus analíticas salen bien, no hay nada clínico, y aun así sientes que algo no funciona como debería."],
            ].map(([n, t]) => (
              <div key={n} className="sit-item">
                <div className="sit-num">{n}</div>
                <p>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTODO */}
      <section>
        <div className="container">
          <div className="sec-header" style={{ maxWidth: 640 }}>
            <p className="eyebrow">La metodología</p>
            <div className="divider-terra"></div>
            <h2>Metabolic Reset Protocol<br /><span className="terra italic">Método M.E.T.A.</span></h2>
            <p>Un proceso estructurado de 12 semanas que parte de la causa raíz. Cuando el metabolismo se regula, mejoran la energía, la composición corporal, el sueño y la claridad mental simultáneamente.</p>
          </div>
          <div className="meta-grid">
            {[
              ["M", "Metabolismo", "Semana 1–2", "Regularizar glucosa, insulina e inflamación de base. La fase que lo cambia todo."],
              ["E", "Energía", "Semana 3–4", "Suplementación adaptada a analítica y contexto. Los primeros cambios visibles."],
              ["T", "Timing", "Semana 5–8", "El cuándo importa tanto como el qué. Biorritmos y ritmo circadiano integrados."],
              ["A", "Adaptación", "Semana 9–12", "Actividad física en sinergia con el protocolo. Autonomía real sobre el propio cuerpo."],
            ].map(([l, n, w, d]) => (
              <div key={l} className="meta-cell">
                <div className="meta-letter">{l}</div>
                <div className="meta-name">{n}</div>
                <div className="meta-weeks">{w}</div>
                <p className="meta-desc">{d}</p>
              </div>
            ))}
          </div>
          <div className="meta-quote">
            <blockquote>"El resultado no es solo la mejora física. Es saber discernir lo que le suma a tu cuerpo de lo que le resta. Entender la nutrición como estilo de vida, no como proyecto temporal."</blockquote>
            <cite>Álvaro Fernández Roberts · Resultado al final del protocolo</cite>
          </div>
          <div style={{ textAlign: "center" }}>
            <a href="https://tally.so/r/eq21oE" target="_blank" rel="noopener" className="btn btn-dark">Descubre tu punto de entrada</a>
          </div>
        </div>
      </section>

      {/* PROCESO */}
      <section className="proceso-bg">
        <div className="container">
          <div className="sec-header">
            <p className="eyebrow">Cómo trabajo</p>
            <div className="divider-terra"></div>
            <h2 style={{ maxWidth: 480 }}>Un proceso en tres pasos.<br />Sin improvisación.</h2>
          </div>
          <div className="proceso-grid">
            {[
              ["Paso 01", "El check", "3 minutos para entender qué patrón está activo en tu caso. No es un formulario genérico: recibes una orientación metabólica personalizada en tu correo basada en lo que describes.", "Sabes exactamente qué está frenando tu energía."],
              ["Paso 02", "La conversación", "20 minutos para revisar tu caso. Sin presión. Te digo honestamente si tiene sentido trabajar juntos y cómo sería el proceso en tu situación concreta.", "Claridad sobre el punto de entrada y los primeros pasos."],
              ["Paso 03", "El protocolo", "12 semanas con acompañamiento bisemanal. Construido desde tu analítica, tu contexto y tus objetivos. No hay dos protocolos iguales porque no hay dos situaciones iguales.", "Cambio físico visible, energía estable y autonomía real."],
            ].map(([n, t, d, r]) => (
              <div key={n}>
                <div className="proceso-num">{n}</div>
                <h3 className="proceso-title">{t}</h3>
                <p className="proceso-desc">{d}</p>
                <p className="proceso-result">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <p className="eyebrow" style={{ color: "var(--terra)", display: "block", textAlign: "center" }}>Primer paso</p>
          <div className="divider-terra" style={{ margin: "22px auto" }}></div>
          <h2 style={{ color: "var(--cream)", maxWidth: 560, margin: "0 auto 22px", textAlign: "center" }}>¿Llevas tiempo sintiendo que algo no funciona como debería?</h2>
          <p className="cta-lead">El Check Metabólico es gratuito y tarda 3 minutos. No te pediremos que compres nada ni que tomes ninguna decisión. Recibirás una orientación honesta sobre qué está ocurriendo y por dónde empezar.</p>
          <a href="https://tally.so/r/eq21oE" target="_blank" rel="noopener" className="btn btn-terra">Hacer el Check Metabólico gratuito</a>
          <p className="cta-micro">Sin datos médicos · Sin compromiso · Orientación en tu correo en minutos</p>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section>
        <div className="container">
          <div className="sec-header blog-lead" style={{ maxWidth: 640 }}>
            <p className="eyebrow">Recursos</p>
            <div className="divider-terra"></div>
            <h2>Lo que nadie explica sobre la energía, el metabolismo y el cuerpo después de los 40.</h2>
            <p>Artículos escritos desde la consulta real. Sin sensacionalismo, sin restricciones absolutas. Con los datos que importan.</p>
          </div>
          <button className="pilar-card" onClick={() => goArt("art01")}>
            <div>
              <div className="pilar-tag">Lectura fundamental · Artículo pilar</div>
              <div className="pilar-title">Salud metabólica: qué es realmente y por qué afecta tu energía aunque comas bien</div>
              <div className="pilar-meta">salud metabólica · 8 min de lectura</div>
            </div>
            <div className="pilar-arrow">→</div>
          </button>
          <p className="arch-label">Artículos de profundización</p>
          <div className="cluster-grid">
            {ARTICLES.filter(a => !a.pilar).slice(0, 4).map(a => (
              <button key={a.id} className="cluster-card" onClick={() => goArt(a.id)}>
                <div className="card-tag">{a.category}</div>
                <h3 className="card-title">{a.title}</h3>
                <p className="card-desc">{a.intro}</p>
              </button>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <a onClick={() => go("blog")} className="btn btn-outline">Ver todos los artículos</a>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiciosPage({ setPage }) {
  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <>
      {/* Hero servicios */}
      <section style={{ paddingTop: 160, paddingBottom: 0, background: "var(--cream-md)", borderBottom: "1px solid var(--cream-dk)" }}>
        <div className="container-sm">
          <p className="eyebrow">Servicios y metodología</p>
          <div className="divider-terra"></div>
          <h1 style={{ marginBottom: 22 }}>El Metabolic Reset Protocol.<br /><span className="terra italic">Método M.E.T.A.</span></h1>
          <p style={{ fontSize: "1.08rem", maxWidth: "58ch", marginBottom: 60, color: "var(--bark-lt)" }}>Un proceso de 12 semanas que trabaja sobre la causa raíz. No sobre el síntoma. El resultado no es solo físico: es la comprensión de lo que le suma a tu cuerpo de lo que le resta.</p>
        </div>
      </section>

      {/* Método detallado */}
      <section>
        <div className="container">
          <div className="sec-header">
            <p className="eyebrow">Por qué este enfoque es diferente</p>
            <div className="divider-terra"></div>
            <h2 style={{ maxWidth: 520 }}>La nutrición convencional trata síntomas.<br />Este protocolo trabaja el origen.</h2>
          </div>
          <div className="meta-grid" style={{ marginBottom: 60 }}>
            {[
              ["M", "Metabolismo", "Semana 1–2", "Nuevos patrones de alimentación, timings y herramientas básicas para el día a día. La fase más intensa y la que más acompañamiento requiere. Si se supera, el proceso avanza."],
              ["E", "Energía", "Semana 3–4", "Protocolo de suplementación adaptado a analítica y contexto individual. Ajuste según la respuesta inicial. Los primeros cambios visibles empiezan a aparecer."],
              ["T", "Timing", "Semana 5–8", "Estilo de vida: biorritmos, sueño y relación con la comida sin culpa. Consolidación de hábitos. El cuerpo empieza a funcionar por comprensión, no por imposición."],
              ["A", "Adaptación", "Semana 9–12", "Actividad física integrada con el protocolo. Consolidación de la composición corporal. Autonomía real: el cliente aprende a escuchar su cuerpo."],
            ].map(([l, n, w, d]) => (
              <div key={l} className="meta-cell">
                <div className="meta-letter">{l}</div>
                <div className="meta-name">{n}</div>
                <div className="meta-weeks">{w}</div>
                <p className="meta-desc">{d}</p>
              </div>
            ))}
          </div>

          {/* Servicios */}
          <div className="sec-header">
            <p className="eyebrow">Formatos de trabajo</p>
            <div className="divider-terra"></div>
            <h2>Dos formas de empezar</h2>
          </div>

          <div className="servicio-item">
            <div className="servicio-tag">Programa principal</div>
            <h3 className="servicio-title">Wellness Ejecutivo Personalizado · Prime Health</h3>
            <p className="servicio-desc">El protocolo completo de 12 semanas. Incluye análisis del estado metabólico de partida, pauta de alimentación personalizada, protocolo de suplementación adaptado a analítica, integración de actividad física y acompañamiento bisemanal durante todo el proceso.</p>
            <div className="servicio-details">
              <div className="servicio-detail"><strong>Formato</strong>Videollamada y seguimiento por correo</div>
              <div className="servicio-detail"><strong>Duración</strong>12 semanas · Sesiones bisemanales</div>
              <div className="servicio-detail"><strong>Inversión</strong>Desde 180€ · Consultar modalidades</div>
              <div className="servicio-detail"><strong>Inicio</strong>Por el Check Metabólico gratuito</div>
            </div>
          </div>

          <div className="servicio-item">
            <div className="servicio-tag">Consultoría puntual</div>
            <h3 className="servicio-title">Consulta individual de orientación</h3>
            <p className="servicio-desc">Una sesión de 30 a 45 minutos para revisar una situación concreta. Indicada cuando se tiene ya un protocolo en marcha y se necesita ajustar algo específico, o para personas que quieren una primera orientación antes de decidir si tiene sentido un proceso completo.</p>
            <div className="servicio-details">
              <div className="servicio-detail"><strong>Formato</strong>Videollamada</div>
              <div className="servicio-detail"><strong>Duración</strong>30–45 minutos</div>
              <div className="servicio-detail"><strong>Inversión</strong>60–75€</div>
              <div className="servicio-detail"><strong>Reserva</strong>Por correo o a través del check</div>
            </div>
          </div>

          <div style={{ marginTop: 64, padding: "48px 40px", background: "var(--cream-md)", borderLeft: "3px solid var(--terra)" }}>
            <h3 style={{ marginBottom: 14 }}>¿No sabes por dónde empezar?</h3>
            <p style={{ marginBottom: 28, maxWidth: "58ch", color: "var(--bark-lt)" }}>El Check Metabólico es gratuito y tarda 3 minutos. Es el punto de partida natural antes de cualquier consulta: recibes una orientación personalizada sobre qué patrón está activo en tu caso y, si tiene sentido, podemos revisar tu situación juntos.</p>
            <a href="https://tally.so/r/eq21oE" target="_blank" rel="noopener" className="btn btn-terra">Hacer el Check Metabólico</a>
          </div>
        </div>
      </section>
    </>
  );
}

function BlogPage({ setPage, setArt }) {
  const goArt = (id) => { setArt(id); setPage("article"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <>
      <section style={{ paddingTop: 160, paddingBottom: 80, borderBottom: "1px solid var(--cream-dk)" }}>
        <div className="container-sm">
          <p className="eyebrow">Recursos</p>
          <div className="divider-terra"></div>
          <h1 style={{ marginBottom: 20 }}>Lo que funciona, explicado desde la consulta real.</h1>
          <p style={{ fontSize: "1.05rem", color: "var(--bark-lt)", maxWidth: "54ch" }}>Ocho artículos sobre metabolismo, energía y composición corporal. Sin sensacionalismo. Con los datos que importan y la perspectiva de alguien que trabaja con estos casos a diario.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <p className="arch-label" style={{ marginTop: 0 }}>Artículo pilar · Base de todo lo demás</p>
          <button className="pilar-card" onClick={() => goArt("art01")}>
            <div>
              <div className="pilar-tag">Lectura fundamental · Artículo pilar</div>
              <div className="pilar-title">Salud metabólica: qué es realmente y por qué afecta tu energía aunque comas bien</div>
              <div className="pilar-meta">Keyword principal: salud metabólica · 1.600 palabras · 8 min de lectura</div>
            </div>
            <div className="pilar-arrow">→</div>
          </button>

          <p className="arch-label">Artículos de profundización · Cluster temático</p>
          <div className="cluster-grid">
            {ARTICLES.filter(a => !a.pilar).map(a => (
              <button key={a.id} className="cluster-card" onClick={() => goArt(a.id)}>
                <div className="card-tag">{a.category}</div>
                <h3 className="card-title">{a.title}</h3>
                <p className="card-desc">{a.intro}</p>
                <div className="card-kw">{a.kw}</div>
              </button>
            ))}
          </div>

          <div style={{ marginTop: 72, padding: "48px 40px", background: "var(--bark)", textAlign: "center" }}>
            <h3 style={{ color: "var(--cream)", marginBottom: 14 }}>¿Algo de lo que has leído describe tu situación?</h3>
            <p style={{ color: "#C0B8B0", marginBottom: 28, maxWidth: "48ch", margin: "0 auto 28px" }}>El Check Metabólico te da una orientación personalizada sobre qué patrón está activo en tu caso. Es gratuito y tarda 3 minutos.</p>
            <a href="https://tally.so/r/eq21oE" target="_blank" rel="noopener" className="btn btn-terra">Hacer el Check Metabólico</a>
          </div>
        </div>
      </section>
    </>
  );
}

function ArticlePage({ artId, setPage, setArt }) {
  const art = ARTICLES.find(a => a.id === artId);
  const goArt = (id) => { setArt(id); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const goBack = () => { setPage("blog"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  if (!art) return null;

  const related = ARTICLES.filter(a => art.related.includes(a.id));

  return (
    <>
      <div className="art-hero" style={{ background: "var(--cream)" }}>
        <div className="container-sm">
          <a onClick={goBack} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: ".8rem", color: "var(--bark-xl)", cursor: "pointer", marginBottom: 32, transition: "color .2s" }}>← Volver al blog</a>
          <div className="art-meta">
            {art.pilar && <span className="art-tag" style={{ borderColor: "var(--terra)", color: "var(--terra)" }}>Artículo pilar</span>}
            <span className="art-tag">{art.category}</span>
            <span className="art-read">{art.read} de lectura</span>
          </div>
          <h1 style={{ marginBottom: 20 }}>{art.title}</h1>
          <p style={{ fontSize: "1.06rem", color: "var(--bark-lt)", maxWidth: "60ch" }}>{art.intro}</p>
        </div>
      </div>

      <div className="art-body">
        <div className="container-sm">
          <div className="art-content">
            {art.content.map((block, i) => {
              if (block.type === "p") return <p key={i}>{block.text}</p>;
              if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
              if (block.type === "h3") return <h3 key={i}>{block.text}</h3>;
              if (block.type === "highlight") return (
                <div key={i} className="art-highlight"><p>{block.text}</p></div>
              );
              return null;
            })}

            {/* FAQ genérico al final */}
            <h2>Preguntas frecuentes</h2>
            <h3>¿Necesito una analítica para empezar?</h3>
            <p>No es imprescindible, aunque sí recomendable. Si no tienes una reciente, en la primera consulta se indica qué solicitar al médico de cabecera. Con analítica el protocolo es más preciso desde el primer día.</p>
            <h3>¿Cuándo empiezan a notarse los resultados?</h3>
            <p>La energía suele mejorar en la semana 2 a 3. La composición corporal empieza a cambiar visiblemente a partir de la semana 6 a 8. Los cambios sostenibles se consolidan en la semana 12.</p>
            <h3>¿Este enfoque requiere eliminar grupos de alimentos?</h3>
            <p>No. El Método M.E.T.A. trabaja sobre la densidad nutricional, el timing y el contexto metabólico, no sobre la eliminación de alimentos. El objetivo es que el cuerpo funcione mejor con lo que ya existe, no añadir restricciones adicionales.</p>

            <div className="art-cta">
              <p>Si lo que has leído describe tu situación, el Check Metabólico te da una orientación personalizada sobre qué patrón está activo en tu caso.</p>
              <a href="https://tally.so/r/eq21oE" target="_blank" rel="noopener" className="btn btn-terra">Hacer el Check Metabólico gratuito</a>
            </div>
          </div>
        </div>
      </div>

      <div className="related">
        <div className="container-sm">
          <h3>Seguir leyendo</h3>
          <div className="related-grid">
            {related.map(a => (
              <button key={a.id} className="cluster-card" onClick={() => goArt(a.id)}>
                <div className="card-tag">{a.category}</div>
                <h3 className="card-title">{a.title}</h3>
                <p className="card-desc">{a.intro}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function ContactoPage() {
  return (
    <>
      <section style={{ paddingTop: 160, paddingBottom: 80, borderBottom: "1px solid var(--cream-dk)" }}>
        <div className="container-sm">
          <p className="eyebrow">Contacto</p>
          <div className="divider-terra"></div>
          <h1 style={{ marginBottom: 22 }}>¿Tienes dudas antes de dar el primer paso?</h1>
          <p style={{ fontSize: "1.05rem", color: "var(--bark-lt)", maxWidth: "52ch" }}>La forma más rápida de empezar es el Check Metabólico gratuito. Si prefieres escribir directamente, también puedes hacerlo desde aquí.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="contacto-grid">
            <div>
              <h3 style={{ marginBottom: 20 }}>Lo que más preguntan antes de empezar</h3>
              <p style={{ marginBottom: 32, color: "var(--bark-lt)" }}>Respuestas a las dudas más frecuentes de quienes están valorando si este proceso tiene sentido para ellos.</p>
              <div className="faq-item">
                <div className="faq-q">¿Esto funciona si no tengo tiempo para pensar en lo que como?</div>
                <div className="faq-a">El protocolo está diseñado para encajar en una agenda real. Las consultas son por videollamada o correo. Los cambios más importantes no requieren más tiempo, requieren una dirección diferente.</div>
              </div>
              <div className="faq-item">
                <div className="faq-q">¿Necesito analítica previa para empezar?</div>
                <div className="faq-a">No es obligatorio, aunque sí recomendable. Si no tienes una reciente, en la primera consulta se indica qué solicitar al médico de cabecera. Con analítica el protocolo es más preciso desde el primer día.</div>
              </div>
              <div className="faq-item">
                <div className="faq-q">¿En qué se diferencia esto de una pauta de alimentación convencional?</div>
                <div className="faq-a">Las pautas convencionales trabajan sobre el síntoma. Este protocolo trabaja sobre la causa. Los cambios son sostenibles porque el cuerpo ha cambiado su forma de funcionar, no solo su ingesta.</div>
              </div>
              <div className="faq-item">
                <div className="faq-q">¿Cuándo empiezan a notarse los resultados?</div>
                <div className="faq-a">La energía suele mejorar en la semana 2 a 3. La composición corporal empieza a cambiar visiblemente a partir de la semana 6 a 8. Los cambios sostenibles se consolidan en la semana 12.</div>
              </div>
              <div className="faq-item">
                <div className="faq-q">¿Trabajas solo con personas en España?</div>
                <div className="faq-a">El trabajo es completamente online, por lo que la ubicación no es una limitación. Las sesiones se hacen por videollamada y el seguimiento por correo o videollamada según preferencia.</div>
              </div>
            </div>
            <div>
              <div className="contact-box">
                <h4>Escríbeme directamente</h4>
                <div className="form-field">
                  <label className="form-label">Nombre</label>
                  <input type="text" className="form-input" placeholder="Tu nombre" />
                </div>
                <div className="form-field">
                  <label className="form-label">Correo electrónico</label>
                  <input type="email" className="form-input" placeholder="tu@correo.com" />
                </div>
                <div className="form-field">
                  <label className="form-label">Cuéntame tu situación</label>
                  <textarea className="form-textarea" placeholder="Describe brevemente lo que estás buscando..."></textarea>
                </div>
                <button className="form-submit">Enviar mensaje</button>
                <p className="form-note">O escríbeme directamente a<br /><a href="mailto:alvaro.fernandez.nutricion@gmail.com" style={{ color: "var(--terra)" }}>alvaro.fernandez.nutricion@gmail.com</a></p>
              </div>
              <div style={{ marginTop: 20, padding: "28px 32px", background: "var(--bark)", textAlign: "center" }}>
                <p style={{ color: "#C0B8B0", marginBottom: 16, fontSize: ".88rem" }}>La forma más directa de empezar es el Check Metabólico gratuito. Recibirás una orientación personalizada en tu correo en minutos.</p>
                <a href="https://tally.so/r/eq21oE" target="_blank" rel="noopener" className="btn btn-terra">Hacer el Check Metabólico</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── APP PRINCIPAL ────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("home");
  const [artId, setArt] = useState(null);

  const handleSetPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <GlobalStyles />
      <Nav page={page} setPage={handleSetPage} setArt={setArt} />
      <main style={{ paddingTop: 0 }}>
        {page === "home" && <HomePage setPage={handleSetPage} setArt={setArt} />}
        {page === "servicios" && <ServiciosPage setPage={handleSetPage} />}
        {page === "blog" && <BlogPage setPage={handleSetPage} setArt={setArt} />}
        {page === "article" && <ArticlePage artId={artId} setPage={handleSetPage} setArt={setArt} />}
        {page === "contacto" && <ContactoPage />}
      </main>
      <Footer />
    </>
  );
}
