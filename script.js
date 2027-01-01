/* =========================================================
   SURESHKRISHNA — PORTFOLIO INTERACTIVITY & CONTENT
   Edit PROFILE below to plug in your verified links & email.
   ========================================================= */

const PROFILE = {
  name: "SURESHKRISHNA",
  email: "", // e.g. "you@example.com"
  github: "https://github.com/Krishnakz", // e.g. "https://github.com/your-username"
  linkedin: "https://www.linkedin.com/in/suresh-krishna-b078a2388/", // e.g. "https://www.linkedin.com/in/your-handle"
  instagram: "https://www.instagram.com/nilavan._.kz/",
  resume: "", // e.g. "assets/Sureshkrishna_Resume.pdf"
};

const STACK_ROWS = [
  ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "MariaDB", "Python", "Flask", "Gunicorn", "REST APIs", "Responsive UI"],
  ["Machine Learning", "Naive Bayes", "TensorFlow", "PyTorch", "NLP", "Sentiment Analysis", "Scikit-learn", "Google Apps Script", "Brevo API"],
  ["Git", "GitHub", "XAMPP", "phpMyAdmin", "Render", "Vercel", "InfinityFree", "yt-dlp", "Discord.py", "VS Code", "PyCharm"],
];

const SERVICES = [
  {
    num: "01",
    title: "Full Stack Web Applications & E-Commerce",
    desc: "End-to-end responsive web platforms built with clean HTML, CSS, JavaScript, PHP, and MySQL—complete with admin dashboards, authentication, cart workflows, and secure database queries.",
    tags: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "XAMPP"],
  },
  {
    num: "02",
    title: "AI & Machine Learning Classification Systems",
    desc: "Practical machine learning applications powered by Python and Flask, including text classification and fake news analysis deployed on free-tier cloud infrastructure.",
    tags: ["Python", "Flask", "Naive Bayes", "Gunicorn", "Render"],
  },
  {
    num: "03",
    title: "Educational AI Assistants & Tools",
    desc: "Student-focused intelligent assistants such as campus helper bots, study companions, and resume analysis workflows designed for clarity, speed, and everyday usability.",
    tags: ["AI Assistants", "Web UI", "NLP", "Prototyping"],
  },
  {
    num: "04",
    title: "Workflow Automation & Certificate Pipelines",
    desc: "Automated Google Forms, Sheets, Drive, and email delivery systems using Apps Script and Brevo API to generate formatted PDF certificates with duplicate-send protection.",
    tags: ["Google Apps Script", "Brevo API", "PDF Automation", "Sheets"],
  },
  {
    num: "05",
    title: "Academic Research & Technical Analysis",
    desc: "Structured comparative studies across sentiment analysis methods, deep learning frameworks, campus navigation systems, exoplanet transit detection, and AI hardware accelerators.",
    tags: ["TensorFlow", "PyTorch", "Research", "Documentation"],
  },
];

const PROJECTS = [
  {
    "num": "01",
    "category": "E-COMMERCE",
    "title": "MD",
    "serif": "Frames",
    "lead": "Preview a personal photo in a frame before ordering.",
    "desc": "Shoppers can compare 66 designs, choose a size and send their order through WhatsApp. The admin dashboard tracks stock and lets the store restore deleted orders.",
    "tags": [
      "PHP",
      "MySQL",
      "JavaScript",
      "WhatsApp"
    ],
    "solid": "#eab478",
    "body": "<div class=\"frame\"><div></div></div><div><small>MD FRAMES</small><h4>Walnut frame</h4><p>12 × 18 in</p><div class=\"swatches\"><i></i><i></i><i></i></div><b>Preview photo</b></div>",
    "url": "https://md-frames.freehosting.dev/",
    "urlLabel": "Visit store",
    "secondaryUrl": "https://www.instagram.com/_md_frames_12/",
    "secondaryLabel": "Store Instagram"
  },
  {
    "num": "02",
    "category": "CAMPUS AI",
    "title": "NMSSVNC",
    "serif": "AI Assistant",
    "lead": "Ask about college courses in English or Tamil.",
    "desc": "Students can speak in Tamil or use the course menus to explore programmes at N.M.S.S.V.N. College, Madurai. Gemini powers the conversational responses.",
    "tags": [
      "Gemini",
      "JavaScript",
      "Voice input"
    ],
    "solid": "#bb9bff",
    "body": "<div><small>NMSSVNC &nbsp; / &nbsp; CAMPUS CHAT</small><p class=\"bubble\">What can I study?</p><p class=\"field\">Choose a programme to explore</p><b>UG courses</b> <b>PG courses</b></div>",
    "url": "https://krishnakz.github.io/nmssvnc-ai-assistant/",
    "urlLabel": "Live demo",
    "secondaryUrl": "https://github.com/Krishnakz/nmssvnc-ai-assistant",
    "secondaryLabel": "GitHub"
  },
  {
    "num": "03",
    "category": "EDUCATION",
    "title": "StudyMate",
    "serif": "AI",
    "lead": "A study assistant for topic-based revision.",
    "desc": "StudyMate explores how a student can break a subject into smaller concepts and revisit them during a study session.",
    "tags": [
      "AI",
      "Education",
      "Study tools"
    ],
    "solid": "#5de1b5",
    "body": "<div><small>STUDYMATE &nbsp; / &nbsp; REVISION</small><h4>Data structures</h4><p class=\"line\">✓ &nbsp; Arrays</p><p class=\"line\">✓ &nbsp; Linked lists</p><p class=\"line\">○ &nbsp; Trees</p></div>",
    "url": "https://github.com/Krishnakz/StudyMate-AI",
    "urlLabel": "GitHub",
    "secondaryUrl": "",
    "secondaryLabel": "GitHub"
  },
  {
    "num": "04",
    "category": "CAREER TOOLS",
    "title": "AI Resume",
    "serif": "Analyzer",
    "lead": "Get feedback on a PDF or Word résumé.",
    "desc": "The Flask app extracts document text and sends it to Gemini for analysis. A companion screening project compares multiple PDF résumés.",
    "tags": [
      "Python",
      "Flask",
      "Gemini",
      "PDF",
      "DOCX"
    ],
    "solid": "#ffbf55",
    "body": "<div class=\"paper\"><strong>CV</strong><hr><hr><hr><hr></div><div><small>RESUME REVIEW</small><h4>Skills found</h4><p>Python · SQL · Flask</p><b>View feedback</b></div>",
    "url": "https://github.com/Krishnakz/Ai-Resume-Analyize",
    "urlLabel": "Analyzer code",
    "secondaryUrl": "https://github.com/Krishnakz/ai-resume-screening",
    "secondaryLabel": "Screening code"
  },
  {
    "num": "05",
    "category": "AUTOMATION",
    "title": "Math Day",
    "serif": "2026",
    "lead": "From quiz submission to a personalised PDF certificate.",
    "desc": "Google Apps Script scores 25 answers, selects the right student or faculty template and sends qualifying participants their certificates through Brevo.",
    "tags": [
      "Apps Script",
      "Forms",
      "Sheets",
      "Brevo"
    ],
    "solid": "#f59ac7",
    "body": "<div class=\"cert\"><small>NATIONAL MATHEMATICS DAY</small><h4>Certificate of Merit</h4><p>National Level Mathematics Quiz</p><span>22 December 2026</span></div>",
    "url": "",
    "urlLabel": "GitHub",
    "secondaryUrl": "",
    "secondaryLabel": "GitHub"
  },
  {
    "num": "06",
    "category": "NEWS CLASSIFICATION",
    "title": "Fake News",
    "serif": "Detection",
    "lead": "Explore how a model classifies a news story.",
    "desc": "The Flask interface passes news text to a prediction function. The result is a model estimate and needs independent verification against original reporting.",
    "tags": [
      "Python",
      "Flask",
      "Machine learning"
    ],
    "solid": "#8ec4ff",
    "body": "<div><small>NEWS CLASSIFIER</small><h4>Review a story</h4><p class=\"field\">Paste article text here…</p><b>Analyse text</b></div>",
    "url": "https://github.com/Krishnakz/fake-news-detection",
    "urlLabel": "GitHub",
    "secondaryUrl": "",
    "secondaryLabel": "GitHub"
  },
  {
    "num": "07",
    "category": "RETAIL SOFTWARE",
    "title": "MK Games",
    "serif": "Billing",
    "lead": "A billing project for MK Games Store.",
    "desc": "The project brings game purchases into an itemised bill. The preview illustrates a sample transaction in Indian rupees.",
    "tags": [
      "Billing",
      "Game store",
      "INR"
    ],
    "solid": "#b4e966",
    "body": "<div><small>MK GAMES &nbsp; / &nbsp; SAMPLE BILL</small><p class=\"line\">Game A <em>₹499</em></p><p class=\"line\">Game B <em>₹299</em></p><h4>Total <em>₹798</em></h4></div>",
    "url": "https://github.com/Krishnakz/mk-game-store-billing",
    "urlLabel": "GitHub",
    "secondaryUrl": "",
    "secondaryLabel": "GitHub"
  }
];

const RESEARCH = [
  {
    tag: "GERMANY",
    title: "AI-Powered Opinion Mining: A Comparison of Lexicon-Based and Machine Learning-Based Approaches",
    desc: "XI International Congress on Global Practice of Multidisciplinary Scientific Studies",
    kind: "International research paper presentation",
  },
  {
    tag: "DUBAI, UAE",
    title: "AI-Trained Spam Email Detection: Comparative Analysis of Spam Email Detection using NLP Techniques",
    desc: "ISPEC 14th International Conference on Social Science & Humanities",
    kind: "International research paper presentation",
  },
  {
    tag: "İZMİR, TÜRKİYE",
    title: "If Buying Isn't Owning, Then Piracy Isn't Stealing: A Debate on Digital Rights",
    desc: "4th International Iyonya Scientific Research Congress",
    kind: "International research paper presentation",
  },
];

const RESEARCH_TOPICS = [
  {
    num: "02",
    title: "TensorFlow vs PyTorch",
    desc: "Framework comparison examining ergonomics, ecosystem strengths, and deep learning workflows.",
    tag: "DEEP LEARNING",
  },
  {
    num: "03",
    title: "Mobile-Based Campus Navigation System",
    desc: "Design exploration for intuitive mobile wayfinding inside academic campus environments.",
    tag: "MOBILE SYSTEMS",
  },
  {
    num: "04",
    title: "Exoplanet Detection Using the Transit Method",
    desc: "Analytical study of brightness-dip signatures used to identify orbiting exoplanets.",
    tag: "DATA SCIENCE",
  },
  {
    num: "05",
    title: "AI Hardware Accelerators",
    desc: "Architectural overview comparing GPUs, TPUs, and FPGAs for modern AI workloads.",
    tag: "ARCHITECTURE",
  },
];

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   HELPERS
   ========================================================= */
function samplePortraitPoints(img, maxCols = 112) {
  // Keep the exact photo. Only sample its silhouette for the two particle canvases.
  const aspect = 616 / 543;
  const cols = maxCols;
  const rows = Math.round(cols * aspect);
  const off = document.createElement("canvas");
  off.width = cols;
  off.height = rows;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  ctx.imageSmoothingQuality="high";
  ctx.scale(cols/543,rows/616);
  ctx.translate(0,-108);
  ctx.clip(new Path2D("M 1 627 Q 4 619 18 615 L 159 550 Q 182 529 198 503 L 198 454 L 185 436 Q 165 449 159 411 Q 151 379 169 382 L 166 372 Q 144 328 140 304 Q 115 279 140 245 Q 146 225 168 215 L 203 192 Q 216 193 234 181 Q 255 169 287 178 L 312 188 Q 340 175 359 209 L 386 250 Q 411 274 395 305 L 372 354 Q 390 363 377 403 Q 370 423 355 416 L 349 439 L 354 494 Q 373 516 391 534 L 543 600 L 543 725 L 0 725 Z"));
  ctx.drawImage(img,0,0,543,724);
  const data = ctx.getImageData(0, 0, cols, rows).data;
  const pts = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      if(data[i+3]<180)continue;
      const u=(x+.5)*543/cols, v=108+(y+.5)*616/rows;
      const gray=(.42*data[i]+.49*data[i+1]+.09*data[i+2])/255;
      const hairline=257+(u-266)**2*.0025+(u>287?(u-287)*.31:0);
      const hair=v<hairline || (v<351 && (u<168 || u>353));
      const mark = Math.abs(u-246)<10 && Math.abs(v-294.5+(u-246)*.10)<2.5;
      if(!mark && v<490 && data[i+2]>215 && data[i]-data[i+2]<22)continue;
      let lum=hair ? Math.min(.41,.14+gray*.88) : Math.min(1,.09+gray*1.13);
      // Lift the dark blue tailoring while keeping the shirt below peak brightness.
      if(v>466){
        const navy = data[i+2]-data[i]>6 && gray<.46;
        if(navy) lum=Math.min(.72,.10+gray*2.60);
        else if(data[i+2]>170 && data[i]-data[i+2]<30) lum=Math.min(.99,1.06*gray);
        else lum*=1-.30*Math.min(1,(v-466)/110);
      }
      lum*=Math.min(1,(rows-y)/15,x/10,(cols-x)/10);
      // Subtle side lighting and a soft shadow just beneath the jaw.
      if(!hair){
        const side=Math.max(0,Math.min(1,(u-228)/158));
        const jaw=480-.003*(u-262)**2;
        const underChin=Math.exp(-(((v-jaw)/20)**2 + ((u-267)/87)**2));
        lum *= 1-.068*side*side*(3-2*side)-.085*underChin;
      }
      if(mark) lum=1;
      if (lum > 0.065) {
        pts.push({
          nx: x / cols - 0.5,
          ny: y / rows - 0.5,
          lum,
          seed: Math.random() * Math.PI * 2,
          sx: (Math.random() - 0.5) * 1.9,
          sy: (Math.random() - 0.5) * 1.6,
        });
      }
    }
  }
  return { pts, cols, rows, aspect };
}

/* =========================================================
   1. RENDER DYNAMIC CONTENT
   ========================================================= */
function renderContent() {
  // Stack Marquee
  const marquee = document.getElementById("stack-marquee");
  STACK_ROWS.forEach((items, idx) => {
    const row = document.createElement("div");
    row.className = idx % 2 === 1 ? "marquee-row reverse" : "marquee-row";
    const full = [...items, ...items];
    full.forEach((label) => {
      const pill = document.createElement("span");
      pill.className = "stack-pill";
      pill.textContent = label;
      row.appendChild(pill);
    });
    marquee.appendChild(row);
  });

  // Services Accordion
  const servicesList = document.getElementById("services-list");
  SERVICES.forEach((item, index) => {
    const wrap = document.createElement("article");
    wrap.className = "service-item reveal" + (index === 0 ? " is-open" : "");
    wrap.setAttribute("role", "listitem");

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "service-trigger";
    trigger.setAttribute("aria-expanded", index === 0 ? "true" : "false");
    trigger.innerHTML = `
      <span class="service-num">${item.num}</span>
      <span class="service-name">${item.title}</span>
      <svg class="service-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M7 7l10 10M17 7v10H7" />
      </svg>
    `;

    const panel = document.createElement("div");
    panel.className = "service-panel";
    panel.innerHTML = `
      <div class="service-panel-inner">
        <p>${item.desc}</p>
        <div class="service-tags">${item.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}</div>
      </div>
    `;

    trigger.addEventListener("click", () => {
      const isOpen = wrap.classList.contains("is-open");
      servicesList.querySelectorAll(".service-item").forEach((el) => {
        el.classList.remove("is-open");
        el.querySelector(".service-trigger").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        wrap.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });

    wrap.append(trigger, panel);
    servicesList.appendChild(wrap);
  });

  // Featured Projects
  const projList = document.getElementById("projects-list");
  PROJECTS.forEach((p, idx) => {
    const row = document.createElement("article");
    row.className = "project-row reveal" + (idx % 2 === 1 ? " is-reverse" : "");

    const links = [];
    if (p.url) {
      links.push(`<a class="proj-btn primary" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.urlLabel || "Live Site"} <span aria-hidden="true">↗</span></a>`);
    }
    if (p.secondaryUrl) {
      links.push(`<a class="proj-btn" href="${p.secondaryUrl}" target="_blank" rel="noopener noreferrer">${p.secondaryLabel || "More"} <span aria-hidden="true">↗</span></a>`);
    }

    if(!links.length)links.push('<a class="proj-btn" href="#contact">Ask about this project ↓</a>');
    row.innerHTML = `
      <div class="project-visual" style="--ink:${p.solid}" role="img" aria-label="${p.title} ${p.serif} interface concept">
        <div class="window"><div class="bar"><span>● ● ●</span> UI PREVIEW</div>
        <div class="sample">${p.body}</div></div>
      </div>
      <div class="project-info">
        <div class="project-index"><strong>/ ${p.num}</strong> — ${p.category}</div>
        <h3 class="project-name">${p.title} <span class="serif-tail">${p.serif}</span></h3>
        <p class="project-lead">${p.lead}</p>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tags">${p.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}</div>
        ${links.length ? `<div class="project-links">${links.join("")}</div>` : ""}
      </div>
    `;
    projList.appendChild(row);
  });

  // Research presentations and additional research topics
  function renderResearchGrid(id, entries) {
    const grid = document.getElementById(id);
    entries.forEach((r) => {
      const card = document.createElement("article");
      card.className = "research-card reveal";
      card.innerHTML = `
        <div>
          <span class="research-num">${r.tag}</span>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
          ${r.kind ? `<p class="research-presentation-type">${r.kind}</p>` : ""}
        </div>
      `;
      grid.appendChild(card);
    });
  }
  renderResearchGrid("research-grid", RESEARCH);
  renderResearchGrid("research-topics-grid", RESEARCH_TOPICS);

  // Contact Configuration
  const infoEmail = document.getElementById("info-email");
  const ctaEmail = document.getElementById("cta-email");
  const ctaCopy = document.getElementById("cta-copy");
  const copyLabel = document.getElementById("copy-label");
  const hint = document.getElementById("contact-hint");

  if (PROFILE.email) {
    infoEmail.textContent = PROFILE.email;
    ctaEmail.href = `mailto:${PROFILE.email}`;
    ctaCopy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        copyLabel.textContent = "Copied!";
        setTimeout(() => (copyLabel.textContent = "Copy email"), 1800);
      } catch {
        copyLabel.textContent = PROFILE.email;
      }
    });
  } else {
    ctaEmail.href=PROFILE.linkedin;
    ctaEmail.target="_blank";
    ctaEmail.rel="noopener noreferrer";
    ctaEmail.textContent="Connect on LinkedIn ↗";
    ctaCopy.remove();
    infoEmail.parentElement.querySelector(".info-label").textContent="GITHUB";
    const link=document.createElement("a");
    link.href=PROFILE.github;link.className="info-value";link.textContent="@Krishnakz ↗";
    link.target="_blank";link.rel="noopener noreferrer";
    infoEmail.replaceWith(link);
  }

  const socialItems = [
    {
      label: "GitHub",
      url: PROFILE.github,
      svg: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>`,
    },
    {
      label: "LinkedIn",
      url: PROFILE.linkedin,
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4V9z"/></svg>`,
    },
    {
      label: "Instagram",
      url: PROFILE.instagram,
      svg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor"></circle></svg>`,
    },
  ];
  socialItems.push({label:"Discord",url:"https://discord.com/users/653530809508167701",svg:""});
  const socialRow = document.getElementById("social-row");
  socialItems.forEach((s) => {
    const a = document.createElement("a");
    a.className = "social-btn" + (s.url ? "" : " is-pending");
    a.setAttribute("aria-label", s.url ? s.label : `${s.label} (link not configured yet)`);
    if (s.url) {
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.href = "#contact";
    }
    a.innerHTML = s.svg + s.label;
    socialRow.appendChild(a);
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Split bio into words for scroll brightness reveal
  const bio = document.getElementById("about-bio");
  const words = bio.textContent.trim().split(/\s+/);
  bio.innerHTML = words.map((w) => `<span class="bio-word">${w}</span>`).join(" ");
}

/* =========================================================
   2. CINEMATIC INTRO & LIVE HALFTONE HERO PORTRAIT
   ========================================================= */
let portraitData = null;
let introInstance = null;

function portraitFrame(W,H,aspect){
  const title = document.querySelector('.hero-title').getBoundingClientRect();
  const top = document.querySelector('.navbar').offsetHeight + 8;
  const bottom = title.top + window.scrollY + title.height*.35;
  const width = Math.min(W*.96, Math.max(H*.42,bottom-top)*543/552,760);
  const height = width*aspect;
  const center = W<640 ? H*.42 : H*.44;
  return { drawW:width, cy:Math.max(top+height*.395,Math.min(center,bottom-height*.5)) };
}
function initHeroPortrait() {
  const hero = document.getElementById("home");
  const canvas = document.getElementById("hero-canvas");
  const ctx = canvas.getContext("2d");
  let cache,patch,ox,oy;
  const glow = hero.querySelector(".hero-glow");
  // Keep the moving light on a composited layer, outside the dot bitmap.
  glow.style.background = "radial-gradient(ellipse 46% 52% at 50% 34%,#ffffff17,#ffffff05 45%,transparent 72%)";
  const light = document.createElement("div");
  light.style.cssText = "position:absolute;width:580px;height:580px;left:-290px;top:-290px;pointer-events:none;background:radial-gradient(circle,#ffffff0f,transparent 70%);will-change:transform";
  glow.append(light);
  if (!REDUCED_MOTION) canvas.animate?.([{opacity:1},{opacity:.965}],{duration:1800,iterations:Infinity,direction:'alternate'});
  const pad = document.createElement("div");
  pad.setAttribute("aria-hidden","true");
  pad.style.cssText = "position:absolute;z-index:2;touch-action:pinch-zoom;user-select:none;-webkit-user-select:none;clip-path:polygon(23% 7%,77% 7%,80% 34%,71% 62%,66% 69%,88% 82%,88% 100%,12% 100%,12% 82%,34% 69%,29% 62%,20% 34%)";
  hero.append(pad);
  let W,H,dpr,cx,cy,w,h,R,points,rows,frame=0,dirty=true,previous=null;
  let pointer=null,held=null,offsetX=0,offsetY=0,scattered=false;
  // A sparse sample of the portrait continues past the hero into the margins.
  const sky=document.createElement('div');
  sky.id='portrait-stars';
  sky.setAttribute('aria-hidden','true');
  sky.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:5;display:none';
  document.body.append(sky);
  let stars=[],lastSpread=-1;
  function prepareStars(){
    const count=Math.max(32,Math.min(100,Math.round(innerWidth*innerHeight/14500)));
    if(!points.length)return;
    while(stars.length>count)stars.pop().el.remove();
    while(stars.length<count){
      const el=document.createElement('i');
      const size=1+Math.random()*.85;
      el.style.cssText='position:absolute;top:0;left:0;border-radius:50%;background:#d6e3ff;box-shadow:0 0 3px #accfff55;width:'+size+'px;height:'+size+'px';
      sky.append(el);
      const period=3800+Math.random()*6100;
      const peak=.34+Math.random()*.25;
      const phase=.2+Math.random()*.6;
      if(!REDUCED_MOTION && el.animate){
        el.animate([{opacity:.13},{opacity:.07,offset:phase-.14},
          {opacity:peak,offset:phase},{opacity:.12,offset:phase+.14},{opacity:.13}],
          {duration:period,delay:-Math.random()*period,iterations:Infinity,easing:'linear'});
      }else el.style.opacity='.22';
      stars.push({el,u:Math.random(),v:Math.random(),seed:Math.random()});
    }
    stars.forEach((s,i)=>{
      s.p=points[Math.floor(s.seed*points.length)];
      const inset=.012+Math.pow(s.u,1.55)*(W<640?.12:.19);
      s.x=W*(i%2?1-inset:inset);
      s.y=innerHeight*(.055+.935*(Math.floor(i/2)+s.v)/Math.ceil(count/2));
    });
    lastSpread=-1;
  }
  function updateStars(top){
    const progress=Math.min(1,Math.max(0,-top/H*1.55));
    if(progress===lastSpread)return;
    lastSpread=progress;
    if(progress<.18){sky.style.display='none';return}
    sky.style.display='block';
    const fade=progress*progress*(3-2*progress);
    const t=Math.max(0,(progress-.26)/.74);
    const settle=REDUCED_MOTION?1:t*t*(3-2*t);
    sky.style.opacity=String(Math.min(1,(progress-.18)*1.75));
    for(const s of stars){
      const x=s.p.x+fade*fade*s.p.dx;
      const y=top+s.p.y+fade*fade*s.p.dy;
      const px=x+(s.x-x)*settle,py=y+(s.y-y)*settle;
      s.el.style.transform='translate3d('+px+'px,'+py+'px,0)';
    }
  }
  function schedule() {
    if (!frame && !document.hidden) frame=requestAnimationFrame(paint);
  }
  function invalidate(){ dirty=true; schedule(); }
  function layout() {
    W=canvas.clientWidth; H=canvas.clientHeight;
    if (!W || !H) return;
    const data=portraitData;
    const box=portraitFrame(W,H,data.aspect);
    w=box.drawW; h=w*data.aspect; cx=W/2; cy=box.cy;
    R=Math.min(120,Math.max(50,W*.14));
    dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(3500000/(W*H)));
    canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
    ox=Math.floor((cx-w/2-8)*dpr); oy=Math.floor((cy-h/2-8)*dpr);
    cache=ctx.createImageData(Math.ceil((w+16)*dpr),Math.ceil((h+16)*dpr));
    const side=Math.ceil((2*R+14)*dpr);
    patch=ctx.createImageData(side,side);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    Object.assign(pad.style,{left:cx-w/2+'px',top:cy-h/2+'px',width:w+'px',height:h+'px'});
    const maxR=Math.max(1.15,w/data.cols*.49);
    rows=Array.from({length:data.rows},()=>[]);
    points=data.pts.map(p=>{
      const x=cx+p.nx*w, y=cy+p.ny*h;
      const r=(.45+p.lum*(maxR-.35))*.92;
      const a=(.16+p.lum*.84)*.92;
      const dot={x,y,r,bright:p.lum>.68,alpha:Math.round(a*(p.lum>.68?255:224)),bin:Math.round(p.lum*48),dx:p.sx*W*.48+p.sinSeed*26,dy:p.sy*H*.75+p.cosSeed*30};
      rows[Math.round((p.ny+.5)*data.rows)].push(dot);
      return dot;
    });
    // Cache the resting portrait once. Only a small rectangle changes on hover.
    for(const p of points) raster(cache,p,p.x*dpr-ox,p.y*dpr-oy,p.r*dpr);

    const shade=hero.querySelector('.portrait-shadow')||document.createElement('div');
    shade.className='portrait-shadow';
    shade.style.cssText='position:absolute;pointer-events:none;background:radial-gradient(ellipse closest-side,#0005 18%,#0003 66%,transparent);width:'+w*.78+'px;height:'+h*1.04+'px;left:'+(cx-w*.357)+'px;top:'+(cy-h*.48)+'px';
    glow.append(shade);
    prepareStars();
    dirty=false;previous=null;scattered=true;
  }
  // Rasterize at device resolution into reusable buffers. No per-dot canvas calls.
  function raster(image,p,x,y,r){
    const pixels=image.data,width=image.width,outer=r+.5;
    const x0=Math.max(0,Math.floor(x-outer)),x1=Math.min(width,Math.ceil(x+outer));
    const y0=Math.max(0,Math.floor(y-outer)),y1=Math.min(image.height,Math.ceil(y+outer));
    for(let j=y0;j<y1;j++){
      const dy=j+.5-y;
      for(let i=x0;i<x1;i++){
        const dx=i+.5-x,dist=dx*dx+dy*dy;
        if(dist>=outer*outer)continue;
        const a=p.alpha*Math.min(1,outer-Math.sqrt(dist));
        const k=(j*width+i)*4;
        pixels[k]=p.bright?255:206;pixels[k+1]=p.bright?255:212;pixels[k+2]=p.bright?255:224;
        pixels[k+3]+=a*(1-pixels[k+3]/255);
      }
    }
  }
  function move(e){
    if(!e.isPrimary || (e.pointerType!=='mouse' && held!==e.pointerId))return;
    pointer={x:e.clientX,y:e.clientY};schedule();
  }
  function release(e){
    if(!e.isPrimary || (held!==null && e.pointerId!==held))return;
    held=null;pointer=null;schedule();
  }
  pad.addEventListener('pointerdown',e=>{
    if(!e.isPrimary)return;
    if(e.pointerType!=='mouse'){
      held=e.pointerId;
      if(pad.hasPointerCapture?.(held)===false && e.isTrusted)pad.setPointerCapture(held);
    }
    move(e);
  });
  hero.addEventListener('pointermove',move,{passive:true});
  hero.addEventListener('pointerleave',e=>{if(held===null)release(e)});
  hero.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')release(e)});
  hero.addEventListener('pointercancel',release);
  pad.addEventListener('lostpointercapture',e=>{if(e.pointerId===held)release(e)});
  window.addEventListener('blur',()=>{held=null;pointer=null;schedule()});
  function paint(){
    frame=0;
    if(!portraitData || document.body.classList.contains('intro-active')){sky.style.display='none';lastSpread=-1;return}
    const rect=hero.getBoundingClientRect();
    if(dirty)layout();
    if(!W||!H)return;
    updateStars(rect.top);
    if(rect.bottom<=0 || rect.top>=innerHeight)return;
    const f=REDUCED_MOTION?0:Math.min(1,Math.max(0,-rect.top/H*1.55));
    const fade=f*f*(3-2*f);
    const mx=pointer?pointer.x-rect.left:W*.5,my=pointer?pointer.y-rect.top:H*.38;
    const tx=pointer&&!REDUCED_MOTION?(mx/W-.5)*14:0,ty=pointer&&!REDUCED_MOTION?(my/H-.4)*10:0;
    if(tx!==offsetX||ty!==offsetY){
      offsetX=tx; offsetY=ty;canvas.style.transform='translate3d('+tx+'px,'+ty+'px,0)';
    }
    light.style.transform='translate3d('+mx+'px,'+my+'px,0)';
    const x=mx-tx,y=my-ty;
    if(fade>0){
      previous=null;scattered=true;ctx.clearRect(0,0,W,H);
      if(fade===1)return;
      const s=fade*fade;
      ctx.globalAlpha=1-fade;
      for(const p of points){
        const px=p.x+s*p.dx,py=p.y+s*p.dy;
        if(py< -rect.top-5 || py>H+5 || px< -5 || px>W+5)continue;
        repel(p,px,py,x,y);
      }
      flush();ctx.globalAlpha=1;return;
    }
    if(scattered){
      ctx.clearRect(0,0,W,H);ctx.putImageData(cache,ox,oy);scattered=false;
    }else if(previous){
      ctx.putImageData(cache,ox,oy,previous.x-ox,previous.y-oy,patch.width,patch.height);
    }
    previous=null;
    if(!pointer || Math.abs(x-cx)>w/2+R || Math.abs(y-cy)>h/2+R)return;
    const u=Math.floor((x-R-6)*dpr),v=Math.floor((y-R-6)*dpr);
    const left=u/dpr,top=v/dpr,side=patch.width/dpr;
    previous={x:u,y:v};
    patch.data.fill(0);
    const start=Math.max(0,Math.floor(((top-6-cy)/h+.5)*rows.length));
    const end=Math.min(rows.length,Math.ceil(((top+side+6-cy)/h+.5)*rows.length));
    for(let j=start;j<end;j++){
      for(const p of rows[j]){
        if(p.x<left-6)continue;
        if(p.x>left+side+6)break;
        const dx=p.x-x,dy=p.y-y,d2=dx*dx+dy*dy;
        let push=0,k=0;
        if(d2<R*R&&d2>.01){
          const d=Math.sqrt(d2);k=1-d/R;push=k*k*24/d;
        }
        raster(patch,p,(p.x+dx*push)*dpr-u,(p.y+dy*push)*dpr-v,p.r*dpr*(1+k*.45));
      }
    }
    ctx.putImageData(patch,u,v);
  }
  // Batch equal-luminance dots so the browser submits at most 49 fills.
  const palette=Array.from({length:49},(_,i)=>{
    const a=(.16+i/48*.84)*.92;
    return i/48>.68?'rgba(255,255,255,'+a+')':'rgba(206,212,224,'+a*.88+')';
  });
  const paths=new Array(49);
  function flush(){
    for(let i=0;i<paths.length;i++){
      if(!paths[i])continue;
      ctx.fillStyle=palette[i];ctx.fill(paths[i]);paths[i]=null;
    }
  }
  function repel(p,px,py,x,y){
    const dx=px-x,dy=py-y,d2=dx*dx+dy*dy;
    let r=p.r;
    if(pointer&&d2<R*R&&d2>.01){
      const d=Math.sqrt(d2),k=1-d/R,push=k*k*24/d;
      px+=dx*push;py+=dy*push;r*=1+k*.45;
    }
    const path=paths[p.bin]||(paths[p.bin]=new Path2D());
    path.moveTo(px+r,py);path.arc(px,py,r,0,Math.PI*2);
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',invalidate,{passive:true});
  document.addEventListener('visibilitychange',schedule);
  if(window.ResizeObserver){
    const observer=new ResizeObserver(invalidate);
    observer.observe(hero);observer.observe(hero.querySelector('.hero-title'));
  }
  new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.fonts?.ready.then(invalidate);
  return invalidate;
}
function playIntro() {
  const overlay = document.getElementById("intro");
  const canvas = document.getElementById("intro-canvas");
  const ctx = canvas.getContext("2d");


  const sub = document.getElementById("intro-sub");
  const skipBtn = document.getElementById("skip-intro");

  if (REDUCED_MOTION) {
    overlay.hidden = true;
    document.body.classList.remove("intro-active");
    return;
  }

  if (introInstance) introInstance.cancel();

  overlay.hidden = false;
  overlay.classList.remove("is-hidden");
  document.body.classList.add("intro-active");


  sub.className = "intro-sub";

  let W = 0;
  let H = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let stopped = false;
  let raf = 0;

  function resize() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const glyphPool = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const fromWord = "SURESHKRISHNA";
  const toWord = "PORTFOLIO";

  const c=ctx, title=toWord, nameText=fromWord;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const S=x=>(x=clamp(x),x*x*(3-2*x));
  const mix=(a,b,x)=>a+(b-a)*x;
  const sum=arr=>arr.reduce((a,b)=>a+b,0);
  function halo(x,y,r,alpha){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(203,210,255,'+alpha+')');g.addColorStop(1,'rgba(50,60,99,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function glyph(ch,x,y,h,angle=0,alpha=1,sy=1){
 if(alpha<=0||!ch)return;c.save();c.translate(x,y);c.rotate(angle);c.scale(1,sy);c.globalAlpha=alpha;
 c.font='700 '+h+'px "Space Grotesk",sans-serif';c.textAlign='center';c.textBaseline='alphabetic';
 let g=c.createLinearGradient(0,-h*.36,0,h*.36);g.addColorStop(0,'#fff');g.addColorStop(.5,'#f5f5fa');g.addColorStop(.86,'#a9aebb');g.addColorStop(1,'#c9cbd6');c.fillStyle=g;c.fillText(ch,0,h*.35);c.restore()
}

  function drawBounce(t){
    const mid=W/2,h=Math.min(W*.16,H*.22),base=H/2+h*.37;
     let x=clamp(t/.73),squash=Math.exp(-(((t-.73)*19)**2)),y=mix(-h,base,x*x)-h*.35*Math.abs(Math.sin(clamp((t-.73)/1.03)*Math.PI*2))*(1-clamp((t-.73)/1.03));
 let a=S((t-1.64)/.49),rot=-1.24*S((t-2.27)/.52)+2.42*S((t-2.94)/.57)-1.18*S((t-3.66)/.64);
 c.globalAlpha=1-S((t-2.74)/.44);halo(mid,y,h*1.7,.21);halo(mid,y,h*.34,.39);
 c.fillStyle='white';c.beginPath();c.ellipse(mid,y,h*.076*(1+squash),h*.076*(1-.5*squash+.7*(1-x)),0,0,7);c.fill();
 c.save();c.translate(mid,y);c.rotate(rot);c.scale(1,a*(1-S((t-2.56)/.56)));c.fillRect(-h*.054,-h*.86,h*.108,h*.67);c.restore();c.globalAlpha=1;
 }

  function letters(elapsed){
    const mid=W/2;
    c.font='700 100px "Space Grotesk",sans-serif';
    const measure=(word,tracking)=>[...word].map(ch=>c.measureText(ch).width/100+tracking);
    const A=measure(nameText,.04), B=measure(title,-.03);
    const ns=Math.min(W*.92/sum(A),H*.20,108);
    const ts=Math.min(W*.93/sum(B),W*.138,198,H*.23);
    if(elapsed<4.6){
      const step=Math.min(A.length,Math.floor((elapsed-3.1)/.055));
      const length=Math.min(A.length,step+2);
      let x=mid-sum(A.slice(0,length))*ns/2;
      for(let i=0;i<length;i++){
        const ch=i<step?nameText[i]:glyphPool[(step*7+i*11)%26];
        glyph(ch,x+A[i]*ns/2,H*.5,ns);
        x+=A[i]*ns;
      }
      return;
    }
    const t=elapsed-4.6+6.42;
    const heading=document.querySelector(".hero-title").getBoundingClientRect();
    const finalY=heading.top+window.scrollY+heading.height/2;
    const Y=mix(H*.5,finalY,S((elapsed-6.48)/.83));
    sub.style.top=(finalY+ts*.54)+"px";
     let widths=A.map((v,i)=>mix(v*ns,(B[i]||0)*ts,S((t-6.42-i*.124)/.38)));
 let left=mid-sum(widths)/2;
 for(let i=0;i<A.length;i++){
 let pos=left+widths[i]/2;left+=widths[i];
 const m=S((t-6.42-i*.124)/.38);
 if(m===1){glyph(title[i],pos,Y,ts)}else if(!m)glyph(nameText[i],pos,Y,ns);
 else{
 let sz=mix(ns,ts,m);c.save();c.beginPath();c.rect(pos-widths[i]*.56,Y-sz*.39,widths[i]*1.12,sz*.78);c.clip();
 glyph(nameText[i],pos,Y-sz*.78*m,sz,0,1-m*m,1-.45*m);
 glyph(title[i],pos,Y+sz*.78*(1-m),sz,0,(1-(1-m)**2),.55+.45*m);c.restore()
 }
 }
}

    const start = performance.now();
  function render(now) {
    if (stopped) return;
    const t = (now - start) / 1000;
    ctx.clearRect(0, 0, W, H);

    if(t<3.2)drawBounce(t);
    if (portraitData && t > 6.4) {
      const { pts, cols, aspect } = portraitData;
      const progress = Math.min(1, (t - 6.4) / 2.6);
      const ease = 1 - Math.pow(1 - progress, 3);
      const {drawW,cy}=portraitFrame(W,H,aspect);
      const drawH = drawW * aspect;
      const cx = W * 0.5;

      const cell = drawW / cols;
      const maxR = Math.max(1.15, cell * 0.49);

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const tx = cx + p.nx * drawW;
        const ty = cy + p.ny * drawH;
        const sx = cx + p.sx * drawW;
        const sy = cy + p.sy * drawH;
        const jitter = (1 - ease) * 16;
        const x = sx + (tx - sx) * ease + Math.sin(t * 4.5 + p.seed) * jitter;
        const y = sy + (ty - sy) * ease + Math.cos(t * 3.8 + p.seed) * jitter;
        const r = Math.max(0.5, 0.45 + p.lum * (maxR - 0.35));
        const a = Math.min(1, (0.16 + p.lum * 0.84) * Math.min(1, progress * 1.4));

        ctx.fillStyle = p.lum > 0.68
          ? `rgba(255,255,255,${a.toFixed(2)})`
          : `rgba(210,216,228,${(a * 0.88).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if(t>=3.1)letters(t);
    if(t>=7.3)sub.classList.add("show");
    if (t > 9.1) {
      finish();
      return;
    }
    raf = requestAnimationFrame(render);
  }
  raf = requestAnimationFrame(render);

  function finish() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("keydown",onKey);
    window.removeEventListener("resize", resize);
    overlay.classList.add("is-hidden");
    document.body.classList.remove("intro-active");
    setTimeout(() => {
      if (overlay.classList.contains("is-hidden")) overlay.hidden = true;
    }, 900);
  }

  skipBtn.onclick = finish;
  const onKey = (e) => {
    if (e.key === "Escape") finish();
  };
  window.addEventListener("keydown", onKey);

  introInstance = { cancel: finish };
}

/* =========================================================
   3. SCROLL EFFECTS, BIO WORD HIGHLIGHT & NAV
   ========================================================= */
function initScrollAndNav() {
  const toggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const progress = document.getElementById("nav-progress");
  const links = [...navLinks.querySelectorAll("a[data-section]")];
  const sections = links.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);
  const bioWords = [...document.querySelectorAll("#about-bio .bio-word")];
  const aboutCard = document.querySelector(".about-card");

  toggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  links.forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // Reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !REDUCED_MOTION) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  function onScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    // Active section highlight
    let current = sections[0]?.id || "home";
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.36) current = sec.id;
    }
    links.forEach((a) => a.classList.toggle("active", a.dataset.section === current));

    // Bio word-by-word highlight reveal
    if (aboutCard && bioWords.length) {
      const rect = aboutCard.getBoundingClientRect();
      const start = window.innerHeight * 0.92;
      const end = window.innerHeight * 0.25;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const litCount = Math.round(p * bioWords.length);
      bioWords.forEach((w, i) => w.classList.toggle("lit", i < litCount));
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* =========================================================
   4. PLAYABLE 5x7 ASCII BITMAP BRICK-BREAKER GAME
   ========================================================= */
const FONT_5X7 = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

function initArcade() {
  const canvas = document.getElementById("arcade-canvas");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("game-score");
  const ballsEl = document.getElementById("game-balls");
  const resetBtn = document.getElementById("game-reset");
  const restartBtn = document.getElementById("arcade-restart");
  const overlay = document.getElementById("arcade-overlay");
  const statusEl = document.getElementById("arcade-status");

  const W = canvas.width;
  const H = canvas.height;
  const LINES = ["CODE BY", "K Z"];

  let bricks = [];
  let sparks = [];
  let score = 0;
  let lives = 3;
  let running = true;
  let started = false;
  let inView = false;
  let paddleX = W / 2;
  const paddleW = 148;
  const paddleH = 12;
  const paddleY = H - 34;

  const ball = { x: W / 2, y: paddleY - 22, r: 7, vx: 4.1, vy: -4.6 };
  const keys = { left: false, right: false };

  function buildBricks() {
    bricks = [];
    const blockSize = 11;
    const gap = 3;
    const step = blockSize + gap;
    const letterGap = 14;
    const lineGap = 24;
    const startY = 44;

    LINES.forEach((line, rowIdx) => {
      let lineW = 0;
      for (const ch of line) {
        const g = FONT_5X7[ch] || FONT_5X7[" "];
        lineW += g[0].length * step + letterGap;
      }
      lineW -= letterGap;
      let cursorX = (W - lineW) / 2;
      const baseY = startY + rowIdx * (7 * step + lineGap);

      for (const ch of line) {
        const g = FONT_5X7[ch] || FONT_5X7[" "];
        for (let r = 0; r < g.length; r++) {
          for (let c = 0; c < g[r].length; c++) {
            if (g[r][c] === "1") {
              bricks.push({
                x: cursorX + c * step,
                y: baseY + r * step,
                w: blockSize,
                h: blockSize,
                alive: true,
              });
            }
          }
        }
        cursorX += g[0].length * step + letterGap;
      }
    });
  }

  function updateHud() {
    scoreEl.textContent = String(score);
    ballsEl.innerHTML = Array.from({ length: 3 }, (_, i) => `<i class="${i < lives ? "" : "lost"}"></i>`).join("");
    ballsEl.setAttribute("aria-label", `${lives} balls remaining`);
  }

  function resetBall() {
    ball.x = paddleX;
    ball.y = paddleY - 20;
    ball.vx = (Math.random() > 0.5 ? 1 : -1) * (3.8 + Math.random() * 1.1);
    ball.vy = -4.8;
  }

  function resetGame(autoStart = false) {
    score = 0;
    lives = 3;
    running = true;
    started = autoStart;
    sparks = [];
    overlay.hidden = true;
    buildBricks();
    resetBall();
    updateHud();
  }

  function spawnSparks(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.2 + Math.random() * 3.8;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
    }
  }

  function pointerToX(clientX) {
    const r = canvas.getBoundingClientRect();
    const scaled = ((clientX - r.left) / r.width) * W;
    paddleX = Math.max(paddleW / 2 + 12, Math.min(W - paddleW / 2 - 12, scaled));
  }

  canvas.addEventListener("pointermove", (e) => {
    pointerToX(e.clientX);
    if (running && inView) started = true;
  });
  canvas.addEventListener("pointerdown", (e) => {
    pointerToX(e.clientX);
    if (running) started = true;
  });
  canvas.addEventListener("touchmove", (e) => {
    if (e.touches[0]) {
      pointerToX(e.touches[0].clientX);
      if (running) started = true;
    }
  }, { passive: true });

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      keys.left = true;
      if (running && inView) started = true;
    }
    if (e.key === "ArrowRight") {
      keys.right = true;
      if (running && inView) started = true;
    }
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft") keys.left = false;
    if (e.key === "ArrowRight") keys.right = false;
  });

  resetBtn.addEventListener("click", () => resetGame(true));
  restartBtn.addEventListener("click", () => resetGame(true));

  if ("IntersectionObserver" in window) {
    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
        });
      },
      { threshold: 0.35 }
    );
    playObserver.observe(canvas);
  } else {
    inView = true;
  }

  resetGame(false);

  function tick() {
    if (!inView || document.hidden) { requestAnimationFrame(tick); return; }
    ctx.fillStyle = "#030305";
    ctx.fillRect(0, 0, W, H);

    // Subtle grid backdrop
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    for (let gx = 48; gx < W; gx += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }

    if (running && started && inView) {
      if (keys.left) paddleX -= 9;
      if (keys.right) paddleX += 9;
      paddleX = Math.max(paddleW / 2 + 12, Math.min(W - paddleW / 2 - 12, paddleX));

      ball.x += ball.vx;
      ball.y += ball.vy;

      // Walls
      if (ball.x - ball.r < 0) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); }
      if (ball.x + ball.r > W) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); }
      if (ball.y - ball.r < 0) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }

      // Paddle bounce
      if (
        ball.vy > 0 &&
        ball.y + ball.r >= paddleY &&
        ball.y - ball.r <= paddleY + paddleH &&
        ball.x >= paddleX - paddleW / 2 - 6 &&
        ball.x <= paddleX + paddleW / 2 + 6
      ) {
        const hit = (ball.x - paddleX) / (paddleW / 2);
        const speed = Math.min(8.2, Math.hypot(ball.vx, ball.vy) * 1.015);
        const angle = hit * 1.1;
        ball.vx = Math.sin(angle) * speed;
        ball.vy = -Math.cos(angle) * speed;
        ball.y = paddleY - ball.r;
        spawnSparks(ball.x, paddleY, "#ff5f38", 6);
      }

      // Brick collision
      let remaining = 0;
      for (const b of bricks) {
        if (!b.alive) continue;
        remaining++;
        if (
          ball.x + ball.r > b.x &&
          ball.x - ball.r < b.x + b.w &&
          ball.y + ball.r > b.y &&
          ball.y - ball.r < b.y + b.h
        ) {
          b.alive = false;
          remaining--;
          score += 10;
          updateHud();
          spawnSparks(b.x + b.w / 2, b.y + b.h / 2, "#ffffff", 7);

          const overlapX = Math.min(ball.x + ball.r - b.x, b.x + b.w - (ball.x - ball.r));
          const overlapY = Math.min(ball.y + ball.r - b.y, b.y + b.h - (ball.y - ball.r));
          if (overlapX < overlapY) ball.vx = -ball.vx;
          else ball.vy = -ball.vy;
          break;
        }
      }

      if (remaining === 0) {
        running = false;
        statusEl.textContent = "SYSTEM SHATTERED — YOU WIN!";
        overlay.hidden = false;
      }

      // Miss
      if (ball.y - ball.r > H) {
        lives--;
        updateHud();
        if (lives <= 0) {
          running = false;
          statusEl.textContent = `GAME OVER · SCORE ${score}`;
          overlay.hidden = false;
        } else {
          resetBall();
        }
      }
    }

    // Draw bricks
    for (const b of bricks) {
      if (!b.alive) continue;
      ctx.fillStyle = "#f2f4f8";
      ctx.fillRect(b.x, b.y, b.w, b.h);
    }

    // Subtle launch hint before first input
    if (running && !started) {
      ctx.fillStyle = "rgba(255,255,255,0.52)";
      ctx.font = "500 13px 'JetBrains Mono', ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText("MOVE OR TAP TO LAUNCH", W / 2, H - 84);
    }

    // Draw paddle
    const px = paddleX - paddleW / 2;
    ctx.save();
    ctx.shadowColor = "rgba(255,69,38,0.65)";
    ctx.shadowBlur = 16;
    ctx.fillStyle = "#ff4526";
    ctx.beginPath();
    ctx.roundRect(px, paddleY, paddleW, paddleH, 6);
    ctx.fill();
    ctx.restore();

    // Draw ball
    ctx.save();
    ctx.shadowColor = "rgba(255,95,56,0.9)";
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#ff6b3d";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Draw shatter sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.035;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x, s.y, 3, 3);
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* =========================================================
   BOOT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderContent();
  initScrollAndNav();
  const refreshPortrait = initHeroPortrait();
  initArcade();

  document.getElementById("replay-intro").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    playIntro();
  });

  // Load processed portrait (embedded base64 avoids CORS on file://)
  const img = new Image();
  img.onload = () => {
    portraitData = samplePortraitPoints(img, 144);
    for (const p of portraitData.pts) { p.sinSeed = Math.sin(p.seed); p.cosSeed = Math.cos(p.seed); }
    refreshPortrait();
  };
  img.src = window.PORTRAIT_DATA_URI || "assets/portrait.png";

  playIntro();
});
