const projects = {
  meesho:{kicker:"DATA PIPELINE / GROWTH INTELLIGENCE",title:"Meesho Reseller Growth <i>& Monitoring Pipeline</i>",sections:[
    ["PROBLEM","Turn raw reseller orders into validated revenue metrics, MoM signals and prioritized business alerts."],
    ["DATA","24 resellers, 900 orders, April–June 2026, four regions and five categories. Total revenue: ₹12,62,066.92."],
    ["SQL ANALYTICS","Monthly category revenue, region totals, top resellers, zero-order reseller detection and June delivered-order AOV."],
    ["QUALITY","Missing category, missing revenue, non-numeric revenue and negative revenue are rejected before downstream calculations."],
    ["GROWTH ENGINE","MoM growth uses an 8% threshold; exactly 8% is a separate boundary state."],
    ["AGENT WORKFLOW","Flagged categories are sorted by absolute movement; only the top three are drafted, while remaining flagged categories are suppressed for manual review. Invalid feeds hard-stop the workflow."],
    ["RESULTS","May Ethnic Wear +77.10%. June Ethnic Wear −58.74%, Home & Kitchen +42.59%, Kids Wear +23.90%. June Beauty & Personal Care +5.67% is not flagged."],
    ["GITHUB","https://github.com/Sathya-2006/meesho-reseller"]
  ]},
  shelf:{kicker:"COMPUTER VISION / RETAIL INTELLIGENCE",title:"ShelfSense AI — <i>Retail Shelf Intelligence</i>",sections:[
    ["PROBLEM","Manual shelf audits are slow and difficult to scale across stores."],
    ["SOLUTION","Real-time CCTV processing detects shelf-stock gaps, converts detections into structured events and exposes them through a Flask REST API."],
    ["RESULT","Reduced manual stock-audit time by 70% while using existing CCTV infrastructure."],
    ["SYSTEM","Python processing → event records → JSON payloads → REST API → automated staff notifications."],
    ["SCALE","The ingestion-to-API design standardizes data collection and reporting for multi-store deployment."],
    ["STACK","Python, YOLOv8, OpenCV, Flask, Firebase, REST APIs"]
  ]},
  smartaid:{kicker:"AI / SOCIAL IMPACT / ANALYTICS",title:"SmartAid — <i>Social Intelligence Platform</i>",sections:[
    ["PROBLEM","Welfare operations can depend on fragmented manual records, making it difficult to match people with relevant support."],
    ["DATA PIPELINE","GPS/photo-based collection flows into structured beneficiary records, followed by transformation and validation."],
    ["ANALYTICS","Role-based dashboards and heatmap analytics support NGO and volunteer decision-making."],
    ["INTELLIGENCE","Gemini AI recommends relevant jobs, training and welfare schemes for profiles."],
    ["AUTOMATION","Downstream SMS/email reporting reduces manual reporting effort."],
    ["STACK","Python, Flask, Firebase, Gemini AI, analytics"]
  ]},
  intruder:{kicker:"REAL-TIME AI / ALERT PIPELINE",title:"Intruder Detection <i>& Smart Alerts</i>",sections:[
    ["PROBLEM","Turn video/audio signals into actionable alerts for visually impaired users."],
    ["PIPELINE","Video and audio inputs are ingested and processed into structured event data using Python-based analytics."],
    ["RESULT","89% accuracy at 20 FPS and approximately 80% lower manual alert delay."],
    ["DELIVERY","REST API delivery plus automated SMS alerts with GPS-based location tagging."],
    ["STACK","Python, YOLOv8, MediaPipe, Firebase, Twilio, REST APIs"]
  ]}
};

const cursor = document.querySelector('.cursor');
window.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('a,button,.project,.cap-card,.note').forEach(el=>{
  el.addEventListener('mouseenter',()=>cursor.style.transform='translate(-50%,-50%) scale(2.5)');
  el.addEventListener('mouseleave',()=>cursor.style.transform='translate(-50%,-50%) scale(1)');
});

const progress = document.querySelector('.progress');
window.addEventListener('scroll',()=>{
  const h=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(window.scrollY/h*100)+'%';
});

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add('visible')});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach((el,i)=>{
  el.style.transitionDelay=(i%4)*70+'ms';
  observer.observe(el);
});

const modal=document.getElementById('modal');
const modalContent=document.getElementById('modal-content');
document.querySelectorAll('.project').forEach(card=>{
  card.addEventListener('click',()=>{
    const p=projects[card.dataset.project];
    modalContent.innerHTML=`
      <div class="modal-kicker">${p.kicker}</div>
      <h2>${p.title}</h2>
      ${p.sections.map(s=>`<div class="modal-section"><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}
      <div class="modal-tags">${p.sections[p.sections.length-1][1].split(', ').map(x=>`<span>${x}</span>`).join('')}</div>
    `;
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  });
});
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelector('.modal-close').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal) closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeModal()});

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',()=>{
    if(a.getAttribute('href')==='#contact') setTimeout(()=>{},0);
  });
});

// Project-linked skill selector: keep the UI clean and only show relevant work.
const skillButtons = document.querySelectorAll('.skill-chip');
const skillCards = document.querySelectorAll('.skill-result');
skillButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.skill;
    skillButtons.forEach(b => b.classList.toggle('active', b === button));
    skillCards.forEach(card => {
      const matches = selected === 'all' || card.dataset.skills.split(' ').includes(selected);
      card.style.display = matches ? '' : 'none';
      card.classList.toggle('visible', matches);
    });
  });
});
