// script.js (place in same folder)
const LANGS = {
  en: {
    heroTitle: 'ARWA ELREIDY',
    heroSub: 'Professional digital marketing for enterprise brands — AI content, growth & media buying.',
    cta: 'Get Free Consultation',
    services: [
      {title:'Documentation & Page Specs', desc:'Wireframes, UX flows, SEO meta & content structure.'},
      {title:'AI Video & Image Production', desc:'Short, scalable promotional videos and ad imagery using AI.'},
      {title:'Engagement & Growth', desc:'Organic strategies, community activation, follower growth.'},
      {title:'Graphic Design', desc:'Branding, ad creatives, social templates and print-ready designs.'},
      {title:'Cybersecurity', desc:'Website hardening, backups, SSL and monitoring.'},
      {title:'Website Development', desc:'Full-stack responsive websites and CMS integration.'},
      {title:'Mobile Applications', desc:'iOS & Android apps, PWAs and store deployment.'},
      {title:'Page Management', desc:'Posting calendar, moderation and analytics reporting.'},
      {title:'Media Buying', desc:'Paid strategy and campaign optimization (FB, Google, LinkedIn).'}
    ],
    contactTitle:'Contact Us',
    contactDesc:'Fill the form — we\'ll reply within 24 hours.'
  },
  ar: {
    heroTitle: 'أروى الرحيم',
    heroSub: 'تسويق رقمي احترافي للشركات الكبيرة — محتوى ذكاء اصطناعي، زيادة نمو وشراء ميديا.',
    cta: 'احجز استشارة مجانية',
    services: [
      {title:'توثيق الصفحات والمواصفات', desc:'وايرفريم، تدفق المستخدم، ميتا SEO وهيكل المحتوى.'},
      {title:'فيديوهات وصور بالذكاء الاصطناعي', desc:'إنتاج سريع للفيديوهات والإعلانات المصورة.'},
      {title:'زيادة التفاعل والمتابعين', desc:'استراتيجيات نمو عضوية وتنشيط المجتمع.'},
      {title:'تصميم جرافيك', desc:'بناء هوية بصرية وتصاميم إعلانية جاهزة.'},
      {title:'أمن سيبراني', desc:'تأمين الموقع، نسخ احتياطية، ومراقبة.'},
      {title:'إنشاء مواقع', desc:'مواقع متجاوبة وربط بنظم CMS.'},
      {title:'تطبيقات موبايل', desc:'تطبيقات iOS & Android وPWA.'},
      {title:'إدارة صفحات', desc:'جدول نشر، مراقبة، وتقارير أداء.'},
      {title:'ميديا باير', desc:'إدارة حملات مدفوعة وتحسين الأداء.'}
    ],
    contactTitle:'تواصل معنا',
    contactDesc:'عبي الفورم وفريقنا هيرد خلال 24 ساعة.'
  }
};

let lang = 'en';
const langToggle = document.getElementById('langToggle');
const modeToggle = document.getElementById('modeToggle');

function renderLang() {
  const s = LANGS[lang];
  document.documentElement.lang = (lang === 'en') ? 'en' : 'ar';
  document.documentElement.dir = (lang === 'en') ? 'ltr' : 'rtl';
  document.getElementById('heroTitle').textContent = s.heroTitle;
  document.getElementById('heroSub').textContent = s.heroSub;
  document.getElementById('ctaBtn').textContent = s.cta;
  document.getElementById('servicesTitle').textContent = (lang === 'en') ? 'Our Services' : 'خدماتنا';
  document.getElementById('contactTitle').textContent = s.contactTitle;
  document.getElementById('contactDesc').textContent = s.contactDesc;

  const container = document.getElementById('servicesList');
  container.innerHTML = '';
  s.services.forEach(it=>{
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<h4>${it.title}</h4><p>${it.desc}</p><div style="margin-top:10px"><a class="btn outline" href="#contact">${lang==='en'?'Get Quote':'اطلب عرض'}</a></div>`;
    container.appendChild(div);
  });

  const pgrid = document.getElementById('portfolioGrid');
  pgrid.innerHTML = '';
  for(let i=1;i<=6;i++){
    const c = document.createElement('div');
    c.className='card port-card';
    c.innerHTML = `<img src="portfolio-${i}.jpg" alt="Project ${i}" onerror="this.style.opacity=.2"><div class="p-3"><h5>${lang==='en'? 'Project':'مشروع'} ${i}</h5><p>${lang==='en'?'Short project description.':'وصف مختصر للمشروع.'}</p></div>`;
    pgrid.appendChild(c);
  }

  langToggle.textContent = (lang === 'en') ? 'AR' : 'EN';
}
langToggle.addEventListener('click', ()=>{ lang = (lang === 'en') ? 'ar' : 'en'; renderLang(); });
modeToggle.addEventListener('click', ()=>{ document.body.classList.toggle('dark'); modeToggle.textContent = document.body.classList.contains('dark') ? 'Light' : 'Dark'; });

renderLang();

// AJAX submit (no page reload)
const form = document.getElementById('contactForm');
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const msgBox = document.getElementById('formMsg');
  const submitBtn = document.getElementById('sendBtn');
  submitBtn.disabled = true;
  submitBtn.textContent = lang==='en' ? 'Sending...' : 'جارٍ الإرسال...';
  msgBox.textContent = '';

  const fd = new FormData(form);
  try {
    const resp = await fetch('contact.php', { method: 'POST', body: fd });
    const text = await resp.text();
    if(resp.ok) {
      msgBox.innerHTML = '<strong style="color:green">'+(lang==='en'?'Thanks! We will contact you soon.':'تم الإرسال! فريقنا سيتواصل معك قريباً.')+'</strong>';
      form.reset();
    } else {
      msgBox.innerHTML = '<strong style="color:red">'+text+'</strong>';
    }
  } catch (err) {
    msgBox.innerHTML = '<strong style="color:red">'+(lang==='en'?'Network error. Please try again.':'حدث خطأ في الشبكة. حاول مرة أخرى.')+'</strong>';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = lang==='en' ? 'Send Message' : 'إرسال';
  }
});
