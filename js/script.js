'use strict';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
document.documentElement.classList.add('js');

/* ---------- Langues (FR par défaut · EN · AR) ---------- */
const DICT = {"en": {"Compétences": "Skills", "Aller au contenu": "Skip to content", "Accueil": "Home", "Projets": "Projects", "Expérience": "Experience", "Formation": "Education", "Certifications": "Certifications", "Services": "Services", "Contact": "Contact", "Génie Digital & Intelligence Artificielle": "Digital Engineering & Artificial Intelligence", "Passionnée par la technologie et l’innovation, je conçois des applications full-stack et des modèles de machine learning pour transformer la prise en charge des soins.": "Passionate about technology and innovation, I build full-stack applications and machine learning models to transform patient care.", "Télécharger mon CV": "Download my CV", "Copier l’e-mail": "Copy email", "À propos": "About", "Profil": "Profile", "Ingénieure orientée résultats, en cycle ingénieur à SUPTECH (Génie Digital & Intelligence Artificielle), je combine le développement web full-stack (Django, React), la gestion de bases de données et la data science appliquée au médical. Je conçois des applications de A à Z et des algorithmes prédictifs pour optimiser la prise en charge des soins et automatiser la gestion des équipements.": "Results-driven engineer, currently in the engineering cycle at SUPTECH (Digital Engineering & Artificial Intelligence), I combine full-stack web development (Django, React), database management and data science applied to medicine. I design applications end to end, and predictive machine learning algorithms to optimize patient care and automate equipment management.", "21 ans": "21 years old", "Maroc": "Morocco", "Arabe · Français · Anglais": "Arabic · French · English", "Projets académiques & IA": "Academic & AI projects", "Projet professionnel GMAO": "Professional CMMS project", "Équipements médicaux suivis": "Medical devices tracked", "Certifications Microsoft": "Microsoft certifications", "Développement web": "Web development", "Data & IA": "Data & AI", "Signal ECG": "ECG signal", "Bases de données & outils": "Databases & tools", "Stagiaire développeuse web full-stack & GMAO": "Full-stack web developer intern & CMMS", "(Hôpital Privé de Mohammedia)": "(Mohammedia Private Hospital)", "Juin – Juillet 2026": "June – July 2026", "Application web de GMAO pour +100 équipements médicaux (Django, MySQL, Tailwind CSS), alertes de maintenance automatisées et modélisation de la base de données.": "CMMS web application for 100+ medical devices (Django, MySQL, Tailwind CSS), automated maintenance alerts and database modeling.", "Chargée de projet Tech & Innovation": "Tech & Innovation Project Officer", "Depuis octobre 2026 · temps partiel, hybride": "Since October 2026 · part-time, hybrid", "Membre active de la Cellule Tech & Innovation : conception de projets digitaux et de solutions technologiques.": "Active member of the Tech & Innovation Unit: designing digital projects and technology solutions.", "Vie associative & bénévolat": "Community life & volunteering", "Projets collaboratifs en IA, cybersécurité et transformation digitale ; organisatrice bénévole du Marathon International de Casablanca (13ᵉ édition).": "Collaborative projects in AI, cybersecurity and digital transformation; volunteer organizer of the Casablanca International Marathon (13th edition).", "Cycle ingénieur en Génie Digital & IA (Santé)": "Engineering degree in Digital Engineering & AI (Health)", "Septembre 2025 – Présent": "September 2025 – Present", "Traitement des signaux biophysiques, data science, machine learning médical, big data et bases de données relationnelles.": "Biophysical signal processing, data science, medical machine learning, big data and relational databases.", "DEUG en Génie Industriel & Logistique": "DEUG in Industrial Engineering & Logistics", "Septembre 2023 – Juillet 2025": "September 2023 – July 2025", "Modélisation de flux, optimisation des systèmes et programmation orientée objet.": "Flow modeling, systems optimization and object-oriented programming.", "Bien démarrer avec Microsoft Foundry (AI-900)": "Getting started with Microsoft Foundry (AI-900)", "Avril 2026": "April 2026", "Développement web & applications médicales": "Web development & medical applications", "Plateformes web sur mesure (Django, React, FastAPI) pour les établissements de soins et la maintenance biomédicale (GMAO/CMMS).": "Custom web platforms (Django, React, FastAPI) for care facilities and biomedical maintenance (CMMS).", "Signal & données médicales": "Signals & medical data", "Algorithmes et modèles pour le traitement de signaux biomédicaux (ex. ECG) et la prédiction d’alertes médicales.": "Algorithms and models for biomedical signal processing (e.g. ECG) and medical alert prediction.", "Modélisation & bases de données": "Modeling & databases", "Conception, optimisation et structuration de bases relationnelles (MySQL, MERISE) pour des systèmes complexes.": "Design, optimization and structuring of relational databases (MySQL, MERISE) for complex systems.", "Construisons quelque chose de significatif ensemble.": "Let’s build something meaningful together.", "kaoutharelazzab92@gmail.com · Maroc": "kaoutharelazzab92@gmail.com · Morocco", "Envoyer le message": "Send message", "Kaouthar El Azzab — Tous droits réservés": "Kaouthar El Azzab — All rights reserved", "Navigation principale": "Main navigation", "E-mail": "Email", "Portrait de Kaouthar El Azzab": "Portrait of Kaouthar El Azzab", "Filtrer les projets par domaine": "Filter projects by field", "Nom complet": "Full name", "Adresse e-mail": "Email address", "Numéro de mobile": "Mobile number", "Votre message": "Your message", "Fermer": "Close", "Image précédente": "Previous image", "Image suivante": "Next image", "Langue": "Language", "Tous": "All", "IA & Data": "AI & Data", "Web & IoT": "Web & IoT", "Gestion de maintenance pour un parc de +100 équipements médicaux : suivi préventif et correctif, ordres de travail, alertes et traçabilité.": "Maintenance management for a fleet of 100+ medical devices: preventive and corrective tracking, work orders, alerts and traceability.", "Télémesure biophysique prédictive : machine learning, traitement des signaux ECG et interface médicale avec alertes prédictives.": "Predictive biophysical telemetry: machine learning, ECG signal processing and a medical interface with predictive alerts.", "Signalement d'une panne d'équipement": "Reporting an equipment failure", "Statistiques globales du parc": "Overall fleet statistics", "Tableau de bord administrateur : validation des comptes": "Administrator dashboard: account validation", "Connexion — espace médecin": "Login — doctor portal", "Saisie des constantes vitales et des symptômes": "Entering vital signs and symptoms", "Espace patient : suivi cardiaque en ligne": "Patient portal: online cardiac monitoring", "Connexion — espace patient": "Login — patient portal", "Tracé ECG joint au dossier": "ECG trace attached to the file", "Supervision ML : pré-diagnostics et alertes patients": "ML supervision: pre-diagnoses and patient alerts"}, "ar": {"Compétences": "المهارات", "Aller au contenu": "تخطي إلى المحتوى", "Accueil": "الرئيسية", "Projets": "المشاريع", "Expérience": "الخبرة", "Formation": "التكوين", "Certifications": "الشهادات", "Services": "الخدمات", "Contact": "تواصل", "Digital Engineering & AI": "هندسة رقمية وذكاء اصطناعي", "Kaouthar": "كوثر", "El Azzab": "العزاب", "Génie Digital & Intelligence Artificielle": "الهندسة الرقمية والذكاء الاصطناعي", "Passionnée par la technologie et l’innovation, je conçois des applications full-stack et des modèles de machine learning pour transformer la prise en charge des soins.": "شغوفة بالتكنولوجيا والابتكار، أصمّم تطبيقات ويب متكاملة (Full-Stack) ونماذج للتعلّم الآلي لتحويل التكفّل بالرعاية.", "Télécharger mon CV": "تحميل سيرتي الذاتية", "Copier l’e-mail": "نسخ البريد الإلكتروني", "À propos": "نبذة عني", "Profil": "الملف الشخصي", "Ingénieure orientée résultats, en cycle ingénieur à SUPTECH (Génie Digital & Intelligence Artificielle), je combine le développement web full-stack (Django, React), la gestion de bases de données et la data science appliquée au médical. Je conçois des applications de A à Z et des algorithmes prédictifs pour optimiser la prise en charge des soins et automatiser la gestion des équipements.": "مهندسة تركّز على النتائج، أتابع دراستي في سلك المهندسين بمدرسة SUPTECH (الهندسة الرقمية والذكاء الاصطناعي)، وأجمع بين تطوير الويب المتكامل (Django وReact) وإدارة قواعد البيانات وعلم البيانات المطبّق على المجال الطبي. أصمّم التطبيقات من الألف إلى الياء، وخوارزميات تنبؤية للتعلّم الآلي لتحسين التكفّل بالرعاية وأتمتة تدبير المعدات.", "21 ans": "21 سنة", "Maroc": "المغرب", "Arabe · Français · Anglais": "العربية · الفرنسية · الإنجليزية", "Projets académiques & IA": "مشاريع أكاديمية وذكاء اصطناعي", "Projet professionnel GMAO": "مشروع مهني (GMAO)", "Équipements médicaux suivis": "معدات طبية قيد المتابعة", "Certifications Microsoft": "شهادات مايكروسوفت", "Développement web": "تطوير الويب", "Data & IA": "البيانات والذكاء الاصطناعي", "Data Science": "علم البيانات", "Machine Learning": "التعلّم الآلي", "Signal ECG": "إشارة ECG", "Bases de données & outils": "قواعد البيانات والأدوات", "Stagiaire développeuse web full-stack & GMAO": "متدرّبة مطوّرة ويب متكاملة وGMAO", "(Hôpital Privé de Mohammedia)": "(المستشفى الخاص بالمحمدية)", "Juin – Juillet 2026": "يونيو – يوليوز 2026", "Application web de GMAO pour +100 équipements médicaux (Django, MySQL, Tailwind CSS), alertes de maintenance automatisées et modélisation de la base de données.": "تطبيق ويب لتدبير الصيانة (GMAO) لأكثر من 100 جهاز طبي (Django وMySQL وTailwind CSS)، مع تنبيهات صيانة آلية وتصميم قاعدة البيانات.", "Chargée de projet Tech & Innovation": "مكلّفة بمشاريع التكنولوجيا والابتكار", ", Casablanca": "، الدار البيضاء", "Depuis octobre 2026 · temps partiel, hybride": "منذ أكتوبر 2026 · دوام جزئي، عمل هجين", "Membre active de la Cellule Tech & Innovation : conception de projets digitaux et de solutions technologiques.": "عضوة نشطة في خلية التكنولوجيا والابتكار: تصميم مشاريع رقمية وحلول تكنولوجية.", "Vie associative & bénévolat": "الحياة الجمعوية والتطوع", "Projets collaboratifs en IA, cybersécurité et transformation digitale ; organisatrice bénévole du Marathon International de Casablanca (13ᵉ édition).": "مشاريع تعاونية في الذكاء الاصطناعي والأمن السيبراني والتحول الرقمي؛ منظّمة متطوعة في الماراثون الدولي للدار البيضاء (الدورة 13).", "Cycle ingénieur en Génie Digital & IA (Santé)": "سلك المهندسين في الهندسة الرقمية والذكاء الاصطناعي (الصحة)", ", Mohammedia": "، المحمدية", "Septembre 2025 – Présent": "شتنبر 2025 – الآن", "Traitement des signaux biophysiques, data science, machine learning médical, big data et bases de données relationnelles.": "معالجة الإشارات الحيوية الفيزيائية، علم البيانات، التعلّم الآلي الطبي، البيانات الضخمة وقواعد البيانات العلائقية.", "DEUG en Génie Industriel & Logistique": "دبلوم الدراسات الجامعية العامة (DEUG) في الهندسة الصناعية واللوجستيك", "Septembre 2023 – Juillet 2025": "شتنبر 2023 – يوليوز 2025", "Modélisation de flux, optimisation des systèmes et programmation orientée objet.": "نمذجة التدفقات، تحسين الأنظمة والبرمجة كائنية التوجّه.", "Bien démarrer avec Microsoft Foundry (AI-900)": "الانطلاقة مع Microsoft Foundry (AI-900)", "Avril 2026": "أبريل 2026", "Développement web & applications médicales": "تطوير الويب والتطبيقات الطبية", "Plateformes web sur mesure (Django, React, FastAPI) pour les établissements de soins et la maintenance biomédicale (GMAO/CMMS).": "منصات ويب مخصّصة (Django وReact وFastAPI) للمؤسسات الاستشفائية وصيانة المعدات الطبية الحيوية (GMAO/CMMS).", "Signal & données médicales": "الإشارات والبيانات الطبية", "Algorithmes et modèles pour le traitement de signaux biomédicaux (ex. ECG) et la prédiction d’alertes médicales.": "خوارزميات ونماذج لمعالجة الإشارات الطبية الحيوية (مثل تخطيط القلب ECG) والتنبؤ بالإنذارات الطبية.", "Modélisation & bases de données": "النمذجة وقواعد البيانات", "Conception, optimisation et structuration de bases relationnelles (MySQL, MERISE) pour des systèmes complexes.": "تصميم وتحسين وهيكلة قواعد البيانات العلائقية (MySQL وMERISE) للأنظمة المعقدة.", "Construisons quelque chose de significatif ensemble.": "لنبنِ معًا شيئًا ذا معنى.", "kaoutharelazzab92@gmail.com · Maroc": "kaoutharelazzab92@gmail.com · المغرب", "Envoyer le message": "إرسال الرسالة", "Kaouthar El Azzab — Tous droits réservés": "كوثر العزاب — جميع الحقوق محفوظة", "Navigation principale": "التنقل الرئيسي", "E-mail": "البريد الإلكتروني", "Portrait de Kaouthar El Azzab": "صورة كوثر العزاب", "Filtrer les projets par domaine": "تصفية المشاريع حسب المجال", "Nom complet": "الاسم الكامل", "Adresse e-mail": "عنوان البريد الإلكتروني", "Numéro de mobile": "رقم الهاتف", "Votre message": "رسالتك", "Fermer": "إغلاق", "Image précédente": "الصورة السابقة", "Image suivante": "الصورة التالية", "Langue": "اللغة", "Tous": "الكل", "IA & Data": "الذكاء الاصطناعي والبيانات", "Web & IoT": "ويب وإنترنت الأشياء", "Gestion de maintenance pour un parc de +100 équipements médicaux : suivi préventif et correctif, ordres de travail, alertes et traçabilité.": "تدبير الصيانة لأسطول من أكثر من 100 جهاز طبي: صيانة وقائية وإصلاحية، أوامر عمل، تنبيهات وتتبّع.", "Télémesure biophysique prédictive : machine learning, traitement des signaux ECG et interface médicale avec alertes prédictives.": "قياس حيوي فيزيائي عن بُعد تنبؤي: تعلّم آلي، معالجة إشارات ECG وواجهة طبية بتنبيهات استباقية.", "Signalement d'une panne d'équipement": "الإبلاغ عن عطل في جهاز", "Statistiques globales du parc": "إحصائيات عامة عن المعدات", "Tableau de bord administrateur : validation des comptes": "لوحة تحكم المسؤول: المصادقة على الحسابات", "Connexion — espace médecin": "تسجيل الدخول — فضاء الطبيب", "Saisie des constantes vitales et des symptômes": "إدخال العلامات الحيوية والأعراض", "Espace patient : suivi cardiaque en ligne": "فضاء المريض: المتابعة القلبية عبر الإنترنت", "Connexion — espace patient": "تسجيل الدخول — فضاء المريض", "Tracé ECG joint au dossier": "مخطط ECG مرفق بالملف", "Supervision ML : pré-diagnostics et alertes patients": "مراقبة التعلّم الآلي: التشخيصات الأولية وتنبيهات المرضى"}};
const UI = {
  fr: { view: 'Voir la galerie', photos: n => `${n} photo${n > 1 ? 's' : ''}`, count: (i, n) => `Photo ${i} sur ${n}`,
        open: (t, p) => `Ouvrir la galerie : ${t} (${p})`, show: c => `Afficher : ${c}`, none: 'Aucun projet avec images à afficher pour le moment.',
        copied: 'E-mail copié dans le presse-papiers ✓', copyFail: 'Copie impossible :',
        invalid: 'Renseignez votre nom, un e-mail valide et un message.', sent: "Votre application e-mail s'ouvre pour envoyer le message." },
  en: { view: 'View gallery', photos: n => `${n} photo${n > 1 ? 's' : ''}`, count: (i, n) => `Photo ${i} of ${n}`,
        open: (t, p) => `Open gallery: ${t} (${p})`, show: c => `Show: ${c}`, none: 'No projects with images to display yet.',
        copied: 'Email copied to clipboard ✓', copyFail: 'Copy failed:',
        invalid: 'Please enter your name, a valid email and a message.', sent: 'Your email app is opening to send the message.' },
  ar: { view: 'عرض المعرض', photos: n => n === 1 ? 'صورة واحدة' : n === 2 ? 'صورتان' : n <= 10 ? `${n} صور` : `${n} صورة`, count: (i, n) => `الصورة ${i} من ${n}`,
        open: (t, p) => `فتح المعرض: ${t} (${p})`, show: c => `عرض: ${c}`, none: 'لا توجد مشاريع بصور لعرضها حاليًا.',
        copied: 'تم نسخ البريد الإلكتروني ✓', copyFail: 'تعذّر النسخ:',
        invalid: 'يرجى إدخال اسمك وبريد إلكتروني صالح ورسالة.', sent: 'سيُفتح تطبيق البريد لإرسال الرسالة.' },
};
let lang = 'fr';
try { const s = localStorage.getItem('lang'); if (s in UI) lang = s; } catch {}

/* Traduit une chaîne française (inchangée si aucune traduction) */
const tr = s => {
  if (lang === 'fr') return s;
  if (DICT[lang][s]) return DICT[lang][s];
  const m = s.match(/^(.*) — aperçu (\d+)$/);
  return m ? `${m[1]} — ${lang === 'en' ? 'preview' : 'معاينة'} ${m[2]}` : s;
};

/* Traduction du contenu statique : textes et attributs, d'après le français d'origine */
const origText = new WeakMap(), origAttr = new WeakMap();
const SKIP = 'script,style,#projects,#filters,#modal,#toast,#status,.orbit';
function applyStatic() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => !n.nodeValue.trim() || n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  for (let n; (n = walker.nextNode());) {
    if (!origText.has(n)) origText.set(n, n.nodeValue);
    const fr = origText.get(n), key = fr.trim();
    n.nodeValue = fr.replace(key, () => tr(key));
  }
  $$('[placeholder],[aria-label],[alt]').forEach(el => {
    if (el.closest('#projects')) return;
    const saved = origAttr.get(el) || {};
    ['placeholder', 'aria-label', 'alt'].forEach(a => {
      if (!el.hasAttribute(a)) return;
      if (!(a in saved)) saved[a] = el.getAttribute(a);
      el.setAttribute(a, tr(saved[a]));
    });
    origAttr.set(el, saved);
  });
}
function setLang(l) {
  lang = l;
  try { localStorage.setItem('lang', l); } catch {}
  const root = document.documentElement;
  root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
  applyStatic();
  syncOrbits();
  renderProjects();
$$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
}

/* ---------- Données ----------
   Un projet sans image valide est retiré automatiquement.
   Pour afficher un projet : ajoutez ses images dans "images" ([fichier, légende]). */
const CATEGORIES = { ia: 'IA & Data', web: 'Web & IoT' };
const numbered = (prefix, ext, n, label) =>
  Array.from({ length: n }, (_, i) => [`${prefix}${i + 1}.${ext}`, `${label} — aperçu ${i + 1}`]);

const PROJECTS = [
  {
    id: 'gmao', cat: 'web', tint: '#d6e6fb', glow: '#3b82f6', title: 'Akdital CMMS / GMAO',
    desc: 'Gestion de maintenance pour un parc de +100 équipements médicaux : suivi préventif et correctif, ordres de travail, alertes et traçabilité.',
    tags: ['Django', 'MySQL', 'Tailwind CSS', 'React'],
    images: [
      ...numbered('images/gmao', 'png', 8, 'Akdital GMAO'),
      ['images/gmao9.png', "Signalement d'une panne d'équipement"],
      ['images/gmao10.png', 'Statistiques globales du parc'],
      ['images/gmao11.png', 'Tableau de bord administrateur : validation des comptes'],
    ],
  },
  {
    id: 'telecardio', cat: 'ia', tint: '#fbd5da', glow: '#dc3545', title: 'PulseCore Med / TeleCardio ML',
    desc: 'Télémesure biophysique prédictive : machine learning, traitement des signaux ECG et interface médicale avec alertes prédictives.',
    tags: ['Python', 'FastAPI', 'Machine Learning', 'OpenCV'],
    images: [
      ['images/TC1.jpg', 'Connexion — espace médecin'],
      ['images/TC2.jpg', 'Saisie des constantes vitales et des symptômes'],
      ['images/TC3.jpg', 'Espace patient : suivi cardiaque en ligne'],
      ['images/TC4.jpg', 'Connexion — espace patient'],
      ['images/TC5.jpg', 'Tracé ECG joint au dossier'],
      ['images/TC6.jpg', 'Supervision ML : pré-diagnostics et alertes patients'],
    ],
  },
  { id: 'giro', cat: 'web', title: 'GiroTremor AI', desc: 'Diagnostic moteur par capteurs mobiles : filtrage des signaux et modélisation statistique des fréquences.', tags: ['IoT', 'Signal', 'Web'], images: [] },
  { id: 'bioguard', cat: 'ia', title: 'BioGuard AI', desc: "IA médicale pour la surveillance automatisée des métriques biomédicales et la détection d'anomalies cliniques.", tags: ['IA médicale', 'Anomalies'], images: [] },
  { id: 'chariot', cat: 'web', title: 'Chariot Intelligent', desc: "Véhicule autonome pour le transport sécurisé de matériel médical : planification technique et analyse des risques.", tags: ['Robotique', 'Logistique'], images: [] },
  { id: 'flux', cat: 'ia', title: 'Optimisation de flux hospitaliers', desc: "Modélisation des parcours patients sous FlexSim et Arena pour réduire les temps d'attente aux urgences.", tags: ['FlexSim', 'Arena', 'Simulation'], images: [] },
];

/* ---------- Utilitaires ---------- */
const probe = src => new Promise(res => {
  const img = new Image();
  img.onload = () => res(true);
  img.onerror = () => res(false);
  img.src = src;
});

/* ---------- Notification ---------- */
const toastEl = $('#toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ---------- Copier l'e-mail ---------- */
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }
}
$$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
  const ok = await copyText(btn.dataset.copy);
  toast(ok ? UI[lang].copied : `${UI[lang].copyFail} ${btn.dataset.copy}`);
}));

/* ---------- Défilement : progression + lien actif ---------- */
const bar = $('#progress');
const navEl = $('#nav');
const navLinks = $$('#nav a');
let lastActive = null;
const tracked = navLinks.map(a => $(a.getAttribute('href')));
let ticking = false;
function onScroll() {
  const root = document.documentElement;
  const max = root.scrollHeight - root.clientHeight;
  root.style.setProperty('--p', Math.min(1, root.scrollTop / innerHeight).toFixed(3));
  bar.style.transform = `scaleX(${max > 0 ? root.scrollTop / max : 0})`;
  let current = tracked[0];
  tracked.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s; });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current.id));
  const act = navLinks.find(l => l.classList.contains('active'));
  if (act && act !== lastActive) {
    lastActive = act;
    navEl.scrollTo({ left: act.offsetLeft - navEl.clientWidth / 2 + act.clientWidth / 2, behavior: 'auto' });
  }
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- Apparition au défilement + compteurs ---------- */
function countUp(el) {
  const target = +el.dataset.n, suffix = el.dataset.p || '';
  if (reduceMotion || target <= 5) { el.textContent = target + suffix; return; }
  const start = performance.now(), dur = 1200;
  (function step(now) {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + (t === 1 ? suffix : '');
    if (t < 1) requestAnimationFrame(step);
  })(start);
}
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-n]', e.target).forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
const observe = root => $$('.reveal', root).forEach(el => io.observe(el));
observe();

/* ---------- Effet 3D au survol (délégation) ---------- */
if (canHover && !reduceMotion) {
  document.addEventListener('pointermove', e => {
    const t = e.target.closest('.tilt');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
    t.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 8 + 'deg');
    t.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 8 + 'deg');
  });
  document.addEventListener('pointerout', e => {
    const t = e.target.closest('.tilt');
    if (t && !t.contains(e.relatedTarget)) { t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); }
  });
}

/* ---------- Modale (lightbox) ---------- */
const modal = $('#modal'), mImg = $('#m-img'), mCap = $('#m-cap');
const mTitle = $('#m-title'), mCount = $('#m-count'), mThumbs = $('#m-thumbs');
let images = [], index = 0, lastFocus = null;

function show(i) {
  index = (i + images.length) % images.length;
  const [src, caption] = images[index];
  mImg.classList.add('fade');
  setTimeout(() => {
    const c = tr(caption); mImg.src = src; mImg.alt = c; mCap.textContent = c;
    mImg.classList.remove('fade');
  }, reduceMotion ? 0 : 150);
  mCount.textContent = UI[lang].count(index + 1, images.length);
  $$('button', mThumbs).forEach((b, k) => {
    b.classList.toggle('active', k === index);
    b.setAttribute('aria-current', k === index);
    if (k === index) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  });
}
function openModal(project, trigger) {
  lastFocus = trigger;
  images = project.images;
  mTitle.textContent = project.title;
  modal.style.setProperty('--glow', project.glow || '#2dd4bf');
  modal.style.setProperty('--tint', project.tint || '#cfefe6');
  mThumbs.replaceChildren(...images.map(([src, caption], k) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', UI[lang].show(tr(caption)));
    b.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
    b.addEventListener('click', () => show(k));
    return b;
  }));
  show(0);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  $('#m-close').focus();
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
  lastFocus?.focus();
}
$('#m-close').addEventListener('click', closeModal);
$('#m-prev').addEventListener('click', () => show(index - 1));
$('#m-next').addEventListener('click', () => show(index + 1));
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
addEventListener('keydown', e => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  else if (e.key === 'ArrowLeft') show(index + (lang === 'ar' ? 1 : -1));
  else if (e.key === 'ArrowRight') show(index + (lang === 'ar' ? -1 : 1));
});

/* ---------- Projets : filtrage des images valides, cartes, filtres ---------- */
function projectCard(p) {
  const u = UI[lang], n = p.images.length;
  const card = document.createElement('article');
  card.className = 'pcard tilt reveal';
  card.dataset.cat = p.cat;
  card.style.setProperty('--tint', p.tint || '#cfefe6');
  card.style.setProperty('--glow', p.glow || '#2dd4bf');
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-haspopup', 'dialog');
  card.setAttribute('aria-label', u.open(p.title, u.photos(n)));
  card.innerHTML = `
    <div class="cover"><img src="${p.images[0][0]}" alt="" loading="lazy"><span class="badge">${u.photos(n)}</span></div>
    <h3>${p.title}</h3><p>${tr(p.desc)}</p>
    <div class="chips">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    <span class="more">${u.view}</span>`;
  const open = () => openModal(p, card);
  card.addEventListener('click', open);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  return card;
}

let validProjects = null;
function renderProjects() {
  if (!validProjects) return;
  const grid = $('#projects'), filters = $('#filters');
  grid.removeAttribute('aria-busy');
  if (!validProjects.length) { grid.innerHTML = `<p class="card">${UI[lang].none}</p>`; return; }
  grid.replaceChildren(...validProjects.map(projectCard));
  observe(grid);

  const cats = ['all', ...Object.keys(CATEGORIES).filter(c => validProjects.some(p => p.cat === c))];
  if (cats.length > 2) {
    filters.hidden = false;
    filters.replaceChildren(...cats.map(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = c === 'all' ? tr('Tous') : tr(CATEGORIES[c]);
      b.setAttribute('aria-pressed', c === 'all');
      b.addEventListener('click', () => {
        $$('button', filters).forEach(x => x.setAttribute('aria-pressed', x === b));
        $$('.pcard', grid).forEach(card => { card.hidden = c !== 'all' && card.dataset.cat !== c; });
      });
      return b;
    }));
  } else filters.hidden = true;
}

async function initProjects() {
  const checked = await Promise.all(PROJECTS.map(async p => {
    const ok = await Promise.all(p.images.map(([src]) => probe(src)));
    return { ...p, images: p.images.filter((_, i) => ok[i]) };
  }));
  validProjects = checked.filter(p => p.images.length > 0);
  renderProjects();
}
initProjects();

/* ---------- Formulaire ---------- */
/* ---------- Formulaire : envoi direct dans votre boîte e-mail (Web3Forms) ---------- */
const WEB3FORMS_KEY = '0e81f8d2-d9df-48fc-b251-3663c59a39ae'; // ← collez ici votre clé d'accès Web3Forms (entre les guillemets)
const MSG = {
  fr: { sending: 'Envoi en cours…', ok: 'Message envoyé ✓ Merci, je vous répondrai rapidement.', fail: "Échec de l'envoi. Réessayez ou écrivez-moi directement par e-mail." },
  en: { sending: 'Sending…', ok: "Message sent ✓ Thank you, I'll reply shortly.", fail: 'Sending failed. Please try again or email me directly.' },
  ar: { sending: 'جارٍ الإرسال…', ok: 'تم إرسال الرسالة ✓ شكرًا لك، سأردّ عليك قريبًا.', fail: 'تعذّر الإرسال. حاول مرة أخرى أو راسلني مباشرة عبر البريد الإلكتروني.' },
};
const form = $('#form'), status = $('#status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(form);
  const name = f.get('name').trim(), email = f.get('email').trim();
  const phone = f.get('phone').trim(), msg = f.get('msg').trim();
  const checks = { name: !!name, email: /^\S+@\S+\.\S+$/.test(email), msg: !!msg };
  Object.entries(checks).forEach(([id, ok]) => $('#' + id).classList.toggle('err', !ok));
  if (!Object.values(checks).every(Boolean)) {
    status.style.color = 'var(--accent)';
    status.textContent = UI[lang].invalid;
    return;
  }

  /* Tant que la clé n'est pas renseignée : ancienne méthode (ouverture de l'application e-mail) */
  if (WEB3FORMS_KEY.startsWith('COLLEZ')) {
    const subject = encodeURIComponent('Contact portfolio – ' + name);
    const body = encodeURIComponent(`${msg}\n\n${name} (${email}${phone ? ' · ' + phone : ''})`);
    location.href = `mailto:kaoutharelazzab92@gmail.com?subject=${subject}&body=${body}`;
    status.style.color = 'var(--accent2)';
    status.textContent = UI[lang].sent;
    form.reset();
    return;
  }

  const btn = $('button[type="submit"]', form);
  btn.disabled = true;
  status.style.color = 'var(--muted)';
  status.textContent = MSG[lang].sending;
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: 'Contact portfolio – ' + name,
        from_name: name, name, email, phone, message: msg,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'send failed');
    status.style.color = 'var(--accent2)';
    status.textContent = MSG[lang].ok;
    form.reset();
  } catch {
    status.style.color = 'var(--accent)';
    status.textContent = MSG[lang].fail;
  } finally {
    btn.disabled = false;
  }
});

$('#year').textContent = new Date().getFullYear();

/* ---------- Sélecteur de langue ---------- */
/* ---------- Compétences : orbite (une compétence à la fois au centre, dans l'ordre) ---------- */
const ORBITS = [];
function syncOrbits() {
  ORBITS.forEach(o => {
    o.planets.forEach((p, k) => { p.textContent = o.items[k].textContent; });
    o.span.textContent = o.items[o.i].textContent;
  });
}
function showSkill(o, i) {
  o.i = i;
  o.planets.forEach((p, k) => p.classList.toggle('on', k === i));
  o.sun.classList.add('swap');
  setTimeout(() => { o.span.textContent = o.items[i].textContent; o.sun.classList.remove('swap'); }, 220);
}
{
  const skillsGrid = $('#competences .grid');
  $$('.card', skillsGrid).forEach(card => {
    const chips = $('.chips', card);
    const items = [...chips.children];
    chips.classList.add('sr-only'); /* la liste reste lisible par les lecteurs d'écran */
    const orbit = document.createElement('div');
    orbit.className = 'orbit';
    orbit.setAttribute('aria-hidden', 'true');
    orbit.innerHTML = `<div class="ring">${items.map((_, k) =>
      `<div class="slot" style="--a:${(k / items.length) * 360}deg"><span class="planet"></span></div>`).join('')}</div>
      <div class="sun"><span></span></div>`;
    card.append(orbit);
    const sun = $('.sun', orbit);
    ORBITS.push({ card, items, planets: $$('.planet', orbit), sun, span: $('span', sun), i: 0 });
  });
  ORBITS.forEach(o => showSkill(o, 0));
  setInterval(() => {
    if (document.hidden) return;
    ORBITS.forEach(o => { if (!o.card.matches(':hover')) showSkill(o, (o.i + 1) % o.items.length); });
  }, 2600);
}

/* ---------- Logo de l'école : essaie plusieurs extensions, masque l'image si le fichier est absent ---------- */
$$('img[data-img]').forEach(img => {
  const exts = ['png', 'jpg', 'jpeg', 'webp', 'svg'];
  let i = 0;
  const next = () => { if (i < exts.length) img.src = `images/${img.dataset.img}.${exts[i++]}`; else img.remove(); };
  img.addEventListener('error', next);
  next();
});

$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
setLang(lang);
