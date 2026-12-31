/* ============================================================
   SHIKSHAKUL — EDITABLE CONFIG
   Owner: change phone/WhatsApp, ERP portal link, timings,
   notice & reviews
   here only. Everything on the site updates automatically.
   ============================================================ */
/* ============================================================
   PROGRAMS & CURRICULUM — DRAFT FOR OWNER APPROVAL (editable)
   Daycare & Creche: ages 1-14. Classes: Playgroup to UKG (ages 2-6).
   Ages 3-6: NEP 2020 Foundational Stage,
   play/activity/inquiry based.
   Edit class names, ages, timings & curriculum text here only.
   No prices are shown on this public website.
   ============================================================ */
const PROGRAMS = [
  {
    "id": "daycare",
    "icon": "care",
    "name": "Daycare & Creche",
    "age": "1 – 14 years",
    "minAge": 1,
    "maxAge": 14,
    "timing": "Flexible daycare hours*",
    "stage": "Care & Early Stimulation (pre-preschool)",
    "accent": "#F68C34",
    "accentD": "#C95F0E",
    "desc": "A home-away-from-home for children aged 1–14 years, where every child feels safe, loved and well cared for.",
    "highlights": [
      "Warm attachment & settling",
      "Sensory & movement play",
      "Feeding, nap & care routines",
      "First words through songs & talk"
    ],
    "overview": "Daycare & Creche is available for children aged 1–14 years. The focus is care first: secure attachment, predictable routines and age-appropriate play, rest and supervised activities. For our youngest children this means sensory exploration and lots of talk, songs and cuddles — early stimulation and daycare, not formal schooling or NEP classroom instruction.",
    "domains": [
      {
        "title": "Physical & motor",
        "items": [
          "Tummy-to-standing, crawling, walking and climbing practice",
          "Push-pull toys, balls and soft obstacle play",
          "Grasping, stacking, pouring and finger foods"
        ]
      },
      {
        "title": "Language & first words",
        "items": [
          "Naming objects, body parts and people during routines",
          "Rhymes, action songs and peek-a-boo talk",
          "Picture books, pointing and responding to sounds"
        ]
      },
      {
        "title": "Cognitive & sensory",
        "items": [
          "Sensory trays — water, sand, textures and sounds",
          "Hide-and-find, cause-and-effect and stacking toys",
          "Colours, shapes and sorting through play"
        ]
      },
      {
        "title": "Socio-emotional",
        "items": [
          "One-to-one comfort and gentle settling from parents",
          "Parallel play beside other children",
          "Learning to signal needs, wait briefly and take turns with help"
        ]
      },
      {
        "title": "Aesthetic & cultural",
        "items": [
          "Finger painting, scribbling and messy play",
          "Music, clapping, swaying and simple dance",
          "Festival colours, greetings and family celebrations"
        ]
      },
      {
        "title": "Habits & independence",
        "items": [
          "Feeding, sleep and hygiene routines",
          "Holding a cup/spoon and self-feeding practice",
          "Putting toys back with adult help"
        ]
      }
    ],
    "day": [
      "Warm welcome and settling cuddles",
      "Free sensory and movement play",
      "Songs, rhymes and picture-book time",
      "Snack/meal and nap routine",
      "Outdoor or indoor active play",
      "Calm play and happy handover to parents"
    ],
    "outcomes": [
      "Feel secure with teachers and the daily routine",
      "Walk, climb and explore with growing confidence",
      "Use gestures and first words to communicate",
      "Enjoy songs, books and sensory play",
      "Begin self-feeding and simple independence"
    ],
    "progress": "Teachers observe milestones and share care updates — meals, sleep, mood and new skills — with parents regularly. No tests at this age."
  },
  {
    "id": "playgroup",
    "icon": "art",
    "name": "Playgroup",
    "age": "2 – 3 years",
    "minAge": 2,
    "maxAge": 3,
    "timing": "Morning program*",
    "stage": "Play Foundation (pre-preschool)",
    "accent": "#38A1F3",
    "accentD": "#146CAE",
    "desc": "First friendships, first rhymes and first masterpieces — a gentle, joyful start to school life.",
    "highlights": [
      "Settling & social play",
      "Language through stories & songs",
      "Motor skills & independence",
      "Art, music & movement"
    ],
    "overview": "Playgroup builds the bridge from home to school: settling happily, playing with friends, speaking in short sentences and becoming independent — all through play, songs, stories and art. This prepares children for the NEP Foundational Stage from age 3.",
    "domains": [
      {
        "title": "Physical & motor",
        "items": [
          "Running, jumping, balancing and ball play",
          "Threading, tearing, pasting and big crayons",
          "Climbing, riding toys and outdoor play"
        ]
      },
      {
        "title": "Language & literacy readiness",
        "items": [
          "Rhymes, action songs and story listening",
          "Naming, describing and answering simple questions",
          "Scribbling and recognising own name/photo"
        ]
      },
      {
        "title": "Cognitive & early numeracy",
        "items": [
          "Sorting by colour, size and shape",
          "Counting objects in play, one-to-one",
          "Puzzles, matching and simple patterns"
        ]
      },
      {
        "title": "Socio-emotional",
        "items": [
          "Sharing, turn-taking and playing in small groups",
          "Naming feelings — happy, sad, angry",
          "Gentle conflict solving with teacher support"
        ]
      },
      {
        "title": "Aesthetic & cultural",
        "items": [
          "Painting, clay, collage and dress-up play",
          "Music, dance and rhythm instruments",
          "Festivals, greetings and kindness themes"
        ]
      },
      {
        "title": "Habits & independence",
        "items": [
          "Toilet-readiness support and handwashing",
          "Eating, drinking and tidying up independently",
          "Bag, shoes and belongings routine"
        ]
      }
    ],
    "day": [
      "Welcome, circle time and rhymes",
      "Free play with blocks, kitchen and dress-up corners",
      "Story, art or sensory activity",
      "Snack and outdoor movement play",
      "Music, dance or puppet time",
      "Goodbye song and handover"
    ],
    "outcomes": [
      "Settle happily and play with friends",
      "Speak in short sentences and enjoy stories",
      "Share, wait and take turns with support",
      "Use crayons, glue and scissors with help",
      "Manage eating, washing and toilet routine with growing independence"
    ],
    "progress": "Progress is shared through observation, photos and parent interaction — what your child enjoyed, said and tried."
  },
  {
    "id": "nursery",
    "icon": "outdoor",
    "name": "Nursery",
    "age": "3 – 4 years",
    "minAge": 3,
    "maxAge": 4,
    "timing": "Morning program*",
    "stage": "NEP Foundational Stage · Year 1",
    "accent": "#57B83A",
    "accentD": "#2E6B1E",
    "desc": "The first NEP preschool year — curiosity, language and confidence through play-based learning.",
    "highlights": [
      "NEP play-based curriculum",
      "Phonics & story language",
      "Numbers through hands-on play",
      "Confidence & classroom habits"
    ],
    "overview": "Nursery is the first year of the NEP 2020 Foundational Stage. Learning is play-, activity- and inquiry-based across physical, socio-emotional, cognitive, language, aesthetic and habit domains — no rote pressure.",
    "domains": [
      {
        "title": "Physical development",
        "items": [
          "Outdoor play, obstacle courses and yoga movements",
          "Cutting, tracing, threading and clay for finger strength",
          "Healthy food, hygiene and body awareness"
        ]
      },
      {
        "title": "Language & literacy",
        "items": [
          "Listening to stories, rhymes and conversations",
          "Sound play and early phonics awareness",
          "Picture talk, scribble-writing and letter shapes in play"
        ]
      },
      {
        "title": "Cognitive & numeracy",
        "items": [
          "Counting, comparing more/less and number songs",
          "Shapes, colours, patterns and sorting",
          "Simple experiments — float/sink, magnets, shadows"
        ]
      },
      {
        "title": "Socio-emotional & ethical",
        "items": [
          "Friendship, sharing and empathy stories",
          "Classroom rules made together",
          "Helping, thanking and caring for nature"
        ]
      },
      {
        "title": "Aesthetic & cultural",
        "items": [
          "Drawing, painting, craft and clay modelling",
          "Songs, dance, drama and role play",
          "Festivals and celebrations of India"
        ]
      },
      {
        "title": "Positive learning habits",
        "items": [
          "Listening, waiting and finishing a task",
          "Tidying up and caring for materials",
          "Asking questions and trying again"
        ]
      }
    ],
    "day": [
      "Circle time — greetings, calendar talk and rhymes",
      "Play corners and guided activity",
      "Story and language play",
      "Snack, outdoor play and movement",
      "Art, music or exploration activity",
      "Reflection circle and goodbye"
    ],
    "outcomes": [
      "Speak confidently in sentences and retell simple stories",
      "Recognise sounds, shapes, colours and numbers in play",
      "Count and compare small groups of objects",
      "Play cooperatively and follow classroom routines",
      "Hold crayons/pencils and create with control"
    ],
    "progress": "Teachers observe and record learning through activity samples, photos and a simple portfolio, shared with parents."
  },
  {
    "id": "lkg",
    "icon": "reading",
    "name": "LKG",
    "age": "4 – 5 years",
    "minAge": 4,
    "maxAge": 5,
    "timing": "Morning program*",
    "stage": "NEP Foundational Stage · Year 2",
    "accent": "#B993FF",
    "accentD": "#6D3FC4",
    "desc": "Sounds become words and play becomes problem-solving — a confident second preschool year.",
    "highlights": [
      "Phonics & early reading readiness",
      "Number sense & patterns",
      "Speaking, drama & expression",
      "Independence & responsibility"
    ],
    "overview": "LKG is the second NEP Foundational Stage year. Children deepen language, early literacy and numeracy through stories, games, projects and inquiry — building readiness without turning preschool into formal schooling.",
    "domains": [
      {
        "title": "Physical development",
        "items": [
          "Coordination games, balance and team play",
          "Pencil grip, cutting on lines and craft skills",
          "Yoga, dance and healthy habits"
        ]
      },
      {
        "title": "Language & literacy",
        "items": [
          "Phonics — letter sounds and blending in play",
          "Story sequencing, rhymes and show-and-tell",
          "Name writing and early letter formation"
        ]
      },
      {
        "title": "Cognitive & numeracy",
        "items": [
          "Numbers, counting forwards/backwards in games",
          "Addition/subtraction stories with objects",
          "Patterns, measurement play and simple reasoning"
        ]
      },
      {
        "title": "Socio-emotional & ethical",
        "items": [
          "Teamwork, leadership in small tasks",
          "Understanding feelings and resolving conflicts",
          "Respect, honesty and care for community"
        ]
      },
      {
        "title": "Aesthetic & cultural",
        "items": [
          "Art techniques, craft and clay projects",
          "Music, dance, skits and stage confidence",
          "Indian festivals, folk tales and traditions"
        ]
      },
      {
        "title": "Positive learning habits",
        "items": [
          "Planning, focusing and completing work",
          "Organising bag, books and workspace",
          "Curiosity projects — ask, observe, share"
        ]
      }
    ],
    "day": [
      "Circle time and news sharing",
      "Phonics and language games",
      "Numeracy through manipulatives and play",
      "Snack and outdoor team play",
      "Project, art or drama activity",
      "Story time and reflection"
    ],
    "outcomes": [
      "Blend sounds and show early reading readiness",
      "Write own name and form letters with control",
      "Count, compare and solve simple number stories",
      "Express ideas clearly in speaking and drama",
      "Work independently and in teams"
    ],
    "progress": "Observation, work samples and portfolio sharing with parents — strengths and next steps, not marks."
  },
  {
    "id": "ukg",
    "icon": "classroom",
    "name": "UKG",
    "age": "5 – 6 years",
    "minAge": 5,
    "maxAge": 6,
    "timing": "Morning program*",
    "stage": "NEP Foundational Stage · Year 3 · Class 1 readiness",
    "accent": "#E85D9E",
    "accentD": "#B02A67",
    "desc": "The final preschool year — reading, number confidence and independence for a smooth Class 1 start.",
    "highlights": [
      "Early reading & writing",
      "Number fluency through play",
      "Inquiry projects & presentation",
      "Class 1 readiness & confidence"
    ],
    "overview": "UKG is the final NEP Foundational Stage preschool year for children who have turned 5. It bridges play-based learning with Class 1 readiness — early reading, writing and numeracy — while keeping curiosity, creativity and confidence at the centre.",
    "domains": [
      {
        "title": "Physical development",
        "items": [
          "Sports skills, coordination and endurance play",
          "Neat handwriting posture and fine-motor control",
          "Health, safety and self-care habits"
        ]
      },
      {
        "title": "Language & literacy",
        "items": [
          "Reading simple words, sentences and picture books",
          "Writing words and short sentences",
          "Listening comprehension, narration and presentation"
        ]
      },
      {
        "title": "Cognitive & numeracy",
        "items": [
          "Number sense, place value play and mental maths games",
          "Addition/subtraction with understanding",
          "Time, money, measurement and data in real-life play"
        ]
      },
      {
        "title": "Socio-emotional & ethical",
        "items": [
          "Confidence, resilience and growth mindset",
          "Collaboration, fairness and responsibility",
          "Caring for environment and community"
        ]
      },
      {
        "title": "Aesthetic & cultural",
        "items": [
          "Art, craft, music and theatre projects",
          "Cultural celebrations and stage performance",
          "Creative expression in many forms"
        ]
      },
      {
        "title": "Positive learning habits",
        "items": [
          "Independent work and time awareness",
          "Homework-readiness routines without pressure",
          "Goal setting — try, reflect, improve"
        ]
      }
    ],
    "day": [
      "Circle time and calendar/number talk",
      "Reading and writing workshop",
      "Numeracy games and problem-solving",
      "Snack and outdoor sports play",
      "Inquiry project, art or drama",
      "Sharing circle and goodbye"
    ],
    "outcomes": [
      "Read simple sentences with understanding",
      "Write words and short sentences independently",
      "Use numbers confidently in everyday problems",
      "Present ideas and work in a team",
      "Start Class 1 confident, curious and independent"
    ],
    "progress": "Portfolio, observation and parent meetings show readiness across domains. Assessment stays play- and observation-based."
  }
];

const SCHOOL_CONFIG = {
  schoolName: "SHIKSHAKUL Daycare & School",
  whatsappNumber: "919310456968",          // school owner WhatsApp number (country code + number, no + or spaces)
  phoneDisplay: "+91 93104 56968",         // display phone number
  erpPortalUrl: "",                        // <-- PASTE ERP PORTAL LINK HERE (e.g. "https://portal.shikshakul.in")
  notice: "Admissions Open — Book a campus visit for your little one",
  address: "Plot No. 633, Opposite HUDA Market, Sector 64, Faridabad, Ballabhgarh",
  programs: PROGRAMS,
  // Sample reviews for design only — replace with real parent reviews (with permission).
  reviews: [
    { text:"My daughter runs to school every morning. The teachers know every child personally and share regular updates with us.", who:"Parent", tag:"Playgroup", icon:"care", bg:"#FFE7D2" },
    { text:"Clean, safe and so colourful. We shifted our son here for daycare and the care feels just like home.", who:"Parent", tag:"Daycare", icon:"classroom", bg:"#DFF1FE" },
    { text:"Festivals, assemblies, Mother's Day — the school makes families part of every celebration. Lovely experience.", who:"Parent", tag:"Nursery", icon:"sports", bg:"#EFE7FF" }
  ],
  faqs: [
    { q:"What age can my child join?", a:"Daycare & Creche is for 1–14 years, Playgroup for 2–3 years, Nursery for 3–4 years, LKG for 4–5 years and UKG for 5–6 years. Ages 3–6 follow the NEP Foundational Stage play-based curriculum. Message us on WhatsApp and we'll suggest the right program for your child." },
    { q:"How do I take admission?", a:"Simply send the admission enquiry form on this page or message us on WhatsApp. We'll invite you for a campus visit, help you choose the program and complete enrolment." },
    { q:"How can I pay the fees?", a:"Existing parents can pay through our ERP Parent Portal using the link in the Parent Portal section on this page, logging in with their registered mobile number. Fees are not paid on this public website. If you have not received your login details, please contact the school office on WhatsApp." },
    { q:"Can I visit the campus before admission?", a:"Yes, absolutely. Walk-ins are welcome during school hours, or book a guided visit slot on WhatsApp so a teacher can show you around." },
    { q:"Where is the school located?", a:"Plot No. 633, Opposite HUDA Market, Sector 64, Faridabad, Ballabhgarh. Tap 'Get Directions' in the Visit Us section for Google Maps navigation." }
  ],
  gallery: [
    { src:"assets/annual-school-arch.webp", cat:"school", cap:"Welcome to Shikshakul" },
    { src:"assets/annual-building-arch.webp", cat:"school", cap:"Our campus, dressed for celebration" },
    { src:"assets/annual-stage-kids.webp", cat:"school", cap:"Our little stars on stage" },
    { src:"assets/annual-dance-stars.webp", cat:"school", cap:"Dancing with confidence" },
    { src:"assets/annual-stage-group.webp", cat:"school", cap:"The whole school on stage" },
    { src:"assets/annual-dance-performance.webp", cat:"school", cap:"Little dancers, big energy" },
    { src:"assets/annual-costumes.webp", cat:"school", cap:"Costumes and characters" },
    { src:"assets/annual-toddlers-dance.webp", cat:"school", cap:"Our youngest performers" },
    { src:"assets/annual-dance-families.webp", cat:"school", cap:"Celebrating together" },
    { src:"assets/annual-big-group.webp", cat:"school", cap:"The whole Shikshakul family" },
    { src:"assets/annual-costume-duo.webp", cat:"school", cap:"Ready for their moment" },
    { src:"assets/annual-cultural-lamp.webp", cat:"school", cap:"Traditions honoured together" },
    { src:"assets/annual-cake-celebration.webp", cat:"school", cap:"A sweet celebration" },
    { src:"assets/annual-teachers-arch.webp", cat:"school", cap:"Our caring teachers" },
    { src:"assets/annual-flags.webp", cat:"school", cap:"Celebrating with pride" },
    { src:"assets/annual-hall-wide.webp", cat:"school", cap:"Annual Day celebrations" },
    { src:"assets/annual-hall-celebration.webp", cat:"school", cap:"A hall full of joy" },
    { src:"assets/annual-hall-audience.webp", cat:"school", cap:"Proud families watching" },
    { src:"assets/annual-audience-clapping.webp", cat:"school", cap:"Big applause for little stars" },
    { src:"assets/annual-family-celebration.webp", cat:"school", cap:"Families celebrating together" },
    { src:"assets/annual-family-portrait.webp", cat:"school", cap:"Family moments to treasure" },
    { src:"assets/annual-parent-child.webp", cat:"school", cap:"" },
    { src:"assets/annual-proud-mom.webp", cat:"school", cap:"Proud moms, happy hearts" },
    { src:"assets/annual-kindergarten-backdrop.webp", cat:"school", cap:"Kindergarten celebrations" },
    { src:"assets/annual-congratulations.webp", cat:"school", cap:"Congratulations, little achiever" },
    { src:"assets/annual-turns-two-stage.webp", cat:"school", cap:"Shikshakul turns two" },
    { src:"assets/children-classroom-group.webp", cat:"school", cap:"Our happy classroom family" },
    { src:"assets/children-classroom-wide.webp", cat:"school", cap:"Bright, colourful classrooms" },
    { src:"assets/children-classroom-lineup.webp", cat:"school", cap:"Friends and classmates" },
    { src:"assets/children-classroom.webp", cat:"school", cap:"Learning spaces made for children" },
    { src:"assets/children-aeroplane-classroom.webp", cat:"school", cap:"Imagination takes flight" },
    { src:"assets/children-newspaper-activity.webp", cat:"school", cap:"Creating together" },
    { src:"assets/children-teacher-activity.webp", cat:"school", cap:"Guided with care" },
    { src:"assets/children-red-crate.webp", cat:"school", cap:"Busy little hands" },
    { src:"assets/annual-welcome-sign.webp", cat:"school", cap:"A warm welcome awaits" },
    { src:"assets/annual-signboard.webp", cat:"school", cap:"SHIKSHAKUL Daycare & School" },
    { src:"assets/children-girl-portrait.webp", cat:"children", cap:"Smiles that say it all" },
    { src:"assets/children-student-smile.webp", cat:"children", cap:"Happy and confident" },
    { src:"assets/children-playing-toys.webp", cat:"children", cap:"Learning through play" },
    { src:"assets/children-student-girl.webp", cat:"children", cap:"Ready to learn" },
    { src:"assets/children-aeroplane-window.webp", cat:"children", cap:"Ready for take-off" },
    { src:"assets/children-student-boy.webp", cat:"children", cap:"A smile for the camera" },
    { src:"assets/children-student-young.webp", cat:"children", cap:"Little learner, big dreams" },
    { src:"assets/children-activity-boy.webp", cat:"children", cap:"Focused and curious" },
    { src:"assets/children-traditional-portrait.webp", cat:"children", cap:"Dressed for celebration" }
  ]
};

/* ---------- helpers ---------- */
const $  = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];
function openWhatsApp(message){
  window.open(`https://wa.me/${SCHOOL_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}
function setError(form, msg){ const e = $(".form-error", form); if(e) e.textContent = msg || ""; }
const validPhone = v => /^[6-9]\d{9}$/.test(v.replace(/[\s+()-]/g,"").replace(/^91/,""));

/* ---------- config-driven bits ---------- */
$("#noticeText").textContent = SCHOOL_CONFIG.notice;
$("#year").textContent = new Date().getFullYear();
$$("[data-phone-display]").forEach(el => el.textContent = SCHOOL_CONFIG.phoneDisplay);
["headerCall","footerCall","mobileCall"].forEach(id => { const el=document.getElementById(id); if(el) el.href = "tel:+" + SCHOOL_CONFIG.whatsappNumber; });
$$("[data-wa]").forEach(el => el.addEventListener("click", () => openWhatsApp(el.dataset.wa)));

/* ERP Parent Portal link (paste future portal URL in SCHOOL_CONFIG.erpPortalUrl) */
const erpBtn = $("#erpPortalBtn"), erpNote = $("#erpPortalNote");
if (erpBtn) {
  const url = (SCHOOL_CONFIG.erpPortalUrl || "").trim();
  if (url && url !== "#") {
    erpBtn.href = url;
    erpBtn.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#ic-lock"/></svg> Open Parent Portal';
    erpBtn.classList.remove("is-disabled");
    erpBtn.removeAttribute("aria-disabled");
    erpBtn.target = "_blank"; erpBtn.rel = "noopener";
    if (erpNote) erpNote.textContent = "Log in with your registered mobile number. If you have not received your login details, please contact the school office on WhatsApp.";
  } else {
    erpBtn.addEventListener("click", e => e.preventDefault());
  }
}


/* icon-sheet helper: curriculum domain -> icon */
function domainIcon(title){
  const t = title.toLowerCase();
  const name = t.includes("physical") ? "sports" : t.includes("language") ? "reading"
    : t.includes("cognitive") ? "block" : t.includes("socio") ? "care"
    : t.includes("aesthetic") ? "art" : "outdoor";
  return `<svg class="ic" aria-hidden="true"><use href="#ic-${name}"/></svg>`;
}

/* programs + curriculum detail */
$("#programGrid").innerHTML = PROGRAMS.map(p => `
  <article class="program-card" style="--accent:${p.accent};--accent-d:${p.accentD}">
    <span class="program-icon" aria-hidden="true"><svg class="ic" aria-hidden="true"><use href="#ic-${p.icon}"/></svg></span>
    <p class="program-stage">${p.stage}</p>
    <h3>${p.name}</h3><p class="program-age">Age ${p.age}</p><p>${p.desc}</p>
    <ul class="program-highlights">${p.highlights.map(h=>`<li>${h}</li>`).join("")}</ul>
    <div class="program-meta">
      <div><strong>${p.age}</strong><span>Age group</span></div>
      <div><strong>${p.timing}</strong><span>Timing*</span></div>
    </div>
    <div class="program-actions">
      <button class="btn btn-primary btn-block" data-curriculum="${p.id}" aria-haspopup="dialog"><svg class="ic" aria-hidden="true"><use href="#ic-reading"/></svg> View Curriculum</button>
      <button class="btn btn-ghost btn-block" data-enquire="${p.name}">Enquire on WhatsApp</button>
    </div>
  </article>`).join("");
$$("[data-enquire]").forEach(b => b.addEventListener("click", () =>
  openWhatsApp(`Hello SHIKSHAKUL! I want admission details for the ${b.dataset.enquire} program. Please share program details, timings and visit slots.`)));

/* curriculum modal */
const curModal = $("#curriculumModal"), curBody = $("#curriculumBody");
let curLastFocus = null;
function openCurriculum(id){
  const p = PROGRAMS.find(x => x.id === id); if(!p) return;
  curLastFocus = document.activeElement;
  curBody.innerHTML = `
    <div class="cur-head" style="--accent:${p.accent};--accent-d:${p.accentD}">
      <span class="program-icon" aria-hidden="true"><svg class="ic" aria-hidden="true"><use href="#ic-${p.icon}"/></svg></span>
      <div><p class="program-stage">${p.stage}</p><h3 id="curriculumTitle">${p.name}</h3>
      <p class="program-age">Age ${p.age} · ${p.timing}</p></div>
    </div>
    <p class="cur-overview">${p.overview}</p>
    <h4>What children learn</h4>
    <div class="cur-domains">${p.domains.map(d=>`
      <section class="cur-domain"><h5>${domainIcon(d.title)} ${d.title}</h5><ul>${d.items.map(i=>`<li>${i}</li>`).join("")}</ul></section>`).join("")}
    </div>
    <div class="cur-cols">
      <section><h4>A typical day includes</h4><ol class="cur-day">${p.day.map(i=>`<li>${i}</li>`).join("")}</ol></section>
      <section><h4>By the end of the year, your child will be able to…</h4><ul class="cur-outcomes">${p.outcomes.map(i=>`<li>${i}</li>`).join("")}</ul></section>
    </div>
    <p class="cur-progress"><strong>How progress is shared:</strong> ${p.progress}</p>
    <p class="cur-note">*Timings are indicative — please confirm the latest timings with the school. Curriculum shown is our NEP-aligned draft outline and may be refined with the school.</p>
    <div class="cur-actions">
      <button class="btn btn-whatsapp btn-lg" id="curEnquire"><svg class="ic" aria-hidden="true"><use href="#ic-chat"/></svg> Enquire for ${p.name}</button>
      <button class="btn btn-ghost btn-lg" id="curCloseBtn">Close</button>
    </div>`;
  curModal.hidden = false; document.body.style.overflow = "hidden";
  curModal.scrollTop = 0; $(".cur-panel", curModal).scrollTop = 0;
  $("#curCloseBtn").addEventListener("click", closeCurriculum);
  $("#curEnquire").addEventListener("click", () =>
    openWhatsApp(`Hello SHIKSHAKUL! I want admission details for the ${p.name} program (age ${p.age}). Please share program details, timings and visit slots.`));
  $(".cur-close", curModal).focus();
}
function closeCurriculum(){
  curModal.hidden = true; document.body.style.overflow = "";
  if(curLastFocus) curLastFocus.focus();
}
$$("[data-curriculum]").forEach(b => b.addEventListener("click", () => openCurriculum(b.dataset.curriculum)));
$(".cur-close", curModal).addEventListener("click", closeCurriculum);
curModal.addEventListener("click", e => { if(e.target === curModal) closeCurriculum(); });
document.addEventListener("keydown", e => {
  if(!curModal.hidden && e.key === "Escape") closeCurriculum();
});

const programOptions = PROGRAMS.map(p => `<option value="${p.id}">${p.name}</option>`).join("");
$("#admissionProgram").innerHTML = programOptions;

/* reviews + faqs + gallery */
$("#reviewGrid").innerHTML = SCHOOL_CONFIG.reviews.map(r => `
  <article class="review-card"><span class="stars" aria-label="5 star rating">★★★★★</span>
    <p>“${r.text}”</p>
    <div class="review-who"><span class="avatar" style="background:${r.bg}" aria-hidden="true"><svg class="ic" aria-hidden="true"><use href="#ic-${r.icon}"/></svg></span>
    <div><strong>${r.who}</strong><span>${r.tag} parent</span></div></div></article>`).join("");

$("#faqList").innerHTML = SCHOOL_CONFIG.faqs.map((f,i) => `
  <div class="acc-item"><button class="acc-btn" aria-expanded="false" aria-controls="faq-${i}">${f.q}<span class="chev">▾</span></button>
  <div class="acc-panel" id="faq-${i}"><p>${f.a}</p></div></div>`).join("");
$$(".acc-item").forEach(item => {
  const btn = $(".acc-btn", item), panel = $(".acc-panel", item);
  btn.addEventListener("click", () => {
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
  });
});

$("#galleryGrid").innerHTML = SCHOOL_CONFIG.gallery.map((g,i) => `
  <button class="gallery-item hide" data-cat="${g.cat}" data-i="${i}" aria-label="View photo${g.cap ? ": " + g.cap : " at SHIKSHAKUL"}">
    <figure><img src="${g.src}" alt="${g.cap ? g.cap + " at SHIKSHAKUL" : "SHIKSHAKUL celebration"}" loading="lazy">${g.cap ? `<figcaption>${g.cap}</figcaption>` : ""}</figure>
  </button>`).join("");

/* Gallery: Our School / Our Children, first 3 rows shown, View More expands */
let galleryFilter = "school";
let galleryExpanded = false;
const GALLERY_ROWS = 3;
function galleryColumns(){ return window.innerWidth > 900 ? 4 : 2; }
function applyGallery(){
  const limit = galleryColumns() * GALLERY_ROWS;
  let shownInCat = 0, totalInCat = 0;
  $$(".gallery-item").forEach(item => {
    if(item.dataset.cat !== galleryFilter){ item.classList.add("hide"); return; }
    totalInCat++;
    const visible = galleryExpanded || shownInCat < limit;
    item.classList.toggle("hide", !visible);
    if(visible) shownInCat++;
  });
  const remaining = totalInCat - limit;
  const wrap = $("#galleryMoreWrap"), btn = $("#galleryMoreBtn");
  wrap.style.display = remaining > 0 ? "" : "none";
  btn.textContent = galleryExpanded ? "View Less" : `View More Photos (${remaining} more)`;
  btn.setAttribute("aria-expanded", galleryExpanded);
}
$$(".filter-row .chip").forEach(chip => chip.addEventListener("click", () => {
  $$(".filter-row .chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  galleryFilter = chip.dataset.filter;
  galleryExpanded = false;
  applyGallery();
}));
$("#galleryMoreBtn").addEventListener("click", () => {
  galleryExpanded = !galleryExpanded;
  applyGallery();
  if(!galleryExpanded) $("#gallery").scrollIntoView({ behavior:"smooth" });
});
let galleryResizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(galleryResizeTimer);
  galleryResizeTimer = setTimeout(applyGallery, 150);
});
applyGallery();

/* lightbox (stays inside the open gallery section) */
const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
let lbList = [], lbPos = 0;
function renderLb(){
  const g = SCHOOL_CONFIG.gallery[lbList[lbPos]];
  lbImg.src = g.src; lbImg.alt = g.cap ? g.cap + " at SHIKSHAKUL" : "SHIKSHAKUL celebration"; lbCap.textContent = g.cap; lbCap.style.display = g.cap ? "" : "none";
  lb.hidden = false; document.body.style.overflow = "hidden";
}
function showLb(i){
  lbList = SCHOOL_CONFIG.gallery.map((g,idx) => g.cat === galleryFilter ? idx : -1).filter(idx => idx >= 0);
  lbPos = Math.max(0, lbList.indexOf(i));
  renderLb();
}
function stepLb(dir){
  lbPos = (lbPos + dir + lbList.length) % lbList.length;
  renderLb();
}
function closeLb(){ lb.hidden = true; document.body.style.overflow = ""; }
$$(".gallery-item").forEach(item => item.addEventListener("click", () => showLb(+item.dataset.i)));
$(".lb-close", lb).addEventListener("click", closeLb);
$(".lb-prev", lb).addEventListener("click", () => stepLb(-1));
$(".lb-next", lb).addEventListener("click", () => stepLb(1));
lb.addEventListener("click", e => { if(e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if(lb.hidden) return;
  if(e.key === "Escape") closeLb();
  if(e.key === "ArrowLeft") stepLb(-1);
  if(e.key === "ArrowRight") stepLb(1);
});

/* mobile menu */
const menuBtn = $("#menuBtn"), nav = $("#mainNav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$("a", nav).forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

/* program finder */
$("#finderForm").addEventListener("submit", e => {
  e.preventDefault();
  const age = parseFloat($("#finderAge").value), out = $("#finderResult");
  if(isNaN(age) || age < 0){ out.textContent = "Please enter your child's age in years."; return; }
  /* Daycare (1-14) is a care service alongside classes (Playgroup-UKG, 2-6):
     suggest the class by age, and daycare outside class ages. */
  const daycare = PROGRAMS.find(p => p.id === "daycare");
  const classFit = PROGRAMS.filter(p => p.id !== "daycare")
    .find(p => age >= p.minAge && (age < p.maxAge || age === 6));
  const fit = classFit || (age >= 1 && age <= 14 ? daycare : null);
  if(!fit){ out.textContent = age < 1
    ? "Your little one is a bit young yet — our Daycare & Creche starts at 1 year. Message us on WhatsApp and we'll guide you on the right time to join."
    : "Our Daycare & Creche is available up to age 14 — message us on WhatsApp and we'll happily guide you."; return; }
  const daycareNote = classFit ? " Daycare & Creche (ages 1–14 years) is also available." : "";
  out.innerHTML = `<svg class="ic" aria-hidden="true"><use href="#ic-sports"/></svg> <strong>${fit.name}</strong> (age ${fit.age}) looks right for age ${age}.${daycareNote} <button type="button" class="finder-cur-btn" data-finder-cur="${fit.id}">View Curriculum</button> · <a href="#admissions">Send an enquiry →</a>`;
  $("#admissionProgram").value = fit.id;
  const fb = $("[data-finder-cur]", out);
  if(fb) fb.addEventListener("click", () => openCurriculum(fb.dataset.finderCur));
});

/* admission form -> WhatsApp */
$("#admissionForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, d = new FormData(f);
  const parent = d.get("parent").trim(), phone = d.get("phone").trim(), age = d.get("age").trim();
  const program = PROGRAMS.find(p => p.id === d.get("program"));
  if(!parent || !age) return setError(f, "Please fill parent name and child's age.");
  if(!validPhone(phone)) return setError(f, "Please enter a valid 10-digit mobile number.");
  setError(f, "");
  const lines = ["*Admission Enquiry — SHIKSHAKUL*", "",
    `Parent: ${parent}`, `Phone: ${phone}`, `Child's age: ${age}`,
    `Program: ${program ? program.name : ""}`];
  const msg = d.get("message").trim();
  if(msg) lines.push(`Message: ${msg}`);
  lines.push("", "Please share program details, timings and a campus visit slot. Thank you!");
  openWhatsApp(lines.join("\n"));
});

/* quick query -> WhatsApp */
$$("#queryChips .chip").forEach(chip => chip.addEventListener("click", () => {
  $("#queryText").value = chip.dataset.q; $("#queryText").focus();
}));
$("#queryForm").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("#queryText").value.trim();
  if(!q) return setError(e.target, "Please type your question first.");
  setError(e.target, "");
  openWhatsApp(`Hello SHIKSHAKUL! ${q}`);
});

/* reveal on scroll */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries =>
    entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } }),
    { threshold: .08 });
  $$(".reveal").forEach(el => io.observe(el));
} else {
  $$(".reveal").forEach(el => el.classList.add("in"));
}
