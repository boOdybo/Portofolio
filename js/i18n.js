/**
 * Bilingual Translation & Localization Engine (EN / AR)
 * Seamlessly manages state, RTL layout direction, and dynamic DOM updates.
 */

const I18N_DICTIONARY = {
  en: {
    nav: {
      about: "About",
      highlights: "Distinction",
      projects: "Projects",
      skills: "Skills",
      fabLab: "Fab Lab",
      malaz: "Malaz Academy",
      tronicshub: "TronicsHub",
      cv: "Interactive CV",
      contact: "Contact",
      talkCta: "Let's Talk"
    },
    hero: {
      status: "Available for Embedded & Hardware Engineering Roles",
      greeting: "Hello, I am",
      fullName: "Abdelrahman Fathi Abodaif Ibrahim",
      signalMode: "Signal / Interface",
      scopeDisclaimer: "Illustrative signal patterns and interface examples — not an exhaustive list of technical capabilities.",
      bio: "Electronics & Embedded Systems Developer and Founder of TronicsHub. Dedicated to engineering robust hardware-software architectures, sensor acquisition, PCB design, robotics, and applied higher mathematics.",
      viewProjectsBtn: "Explore Projects",
      viewCvBtn: "Interactive Resume / CV",
      contactBtn: "Quick Contact",
      oscTitle: "Hardware Signal Monitor",
      freq: "Frequency",
      voltage: "Voltage Level",
      busProtocol: "Bus Protocol"
    },
    sections: {
      distinctionEyebrow: "Key Distinctions",
      distinctionTitle: "Academic Excellence & National Recognition",
      distinctionDesc: "Academic achievement, project distinction, and participation in innovation competitions.",
      projectsEyebrow: "Engineering Portfolio",
      projectsTitle: "Selected Technical Projects & Prototypes",
      projectsDesc: "A cross-section of embedded devices, robotics, assistive concepts, monitoring systems, and prototype development.",
      skillsEyebrow: "Technical Expertise",
      skillsTitle: "Hardware, Firmware & Analytical Capabilities",
      skillsDesc: "Embedded firmware, electronics, communication interfaces, prototyping, and technical problem-solving, organized by practical domain.",
      protocolEyebrow: "Communication & Interfaces",
      protocolTitle: "Selected Communication Interfaces & Technologies",
      protocolDesc: "Selected examples represented in documented projects. This is a portfolio snapshot, not a complete inventory of technical knowledge or capabilities.",
      fabEyebrow: "Digital Fabrication & Lab Readiness",
      fabTitle: "From Digital Design to Physical Prototypes",
      fabDesc: "A transparent view of current exposure, working knowledge, and the practical machine-operation skills being developed.",
      trainingEyebrow: "Technical Education & Knowledge Transfer",
      trainingTitle: "Teaching Technology Through Practical Projects",
      trainingDesc: "A training approach that connects core concepts, guided experimentation, troubleshooting, and complete project outcomes.",
      malazEyebrow: "Educational Dissemination",
      malazTitle: "Malaz Academy — 262 Educational Lectures",
      malazDesc: "Author and instructor of a comprehensive digital university library covering Calculus, Control Theory, Intel 8085 Assembly, and Electronics.",
      tronicshubEyebrow: "Hardware Lab & Innovation",
      tronicshubTitle: "TronicsHub Prototyping & Services",
      tronicshubDesc: "An applied electronics and prototyping initiative covering embedded devices, PCB design, robotics training, technical troubleshooting, and project mentoring.",
      cvEyebrow: "Career & Experience",
      cvTitle: "Interactive ATS Master CV Workstation",
      cvDesc: "Select your target role to filter qualifications, project evidence, and export a clean ATS-friendly resume.",
      contactEyebrow: "Get In Touch",
      contactTitle: "Initiate Direct Technical Contact",
      contactDesc: "Open to technical roles involving embedded systems, electronics prototyping, technical training, and supervised digital-fabrication workflows."
    },
    modal: {
      architectureFlow: "System Architecture & Data Flow",
      technicalSpecs: "Hardware & Technical Specifications",
      keyHighlights: "Key Implementation Highlights",
      closeBtn: "Close Window"
    },
    cv: {
      exportPdf: "Print / Save ATS PDF",
      copyText: "Copy Plaintext CV",
      targetRole: "Target Role View:",
      fabLabRole: "Fab Lab Manager / Technical Supervisor"
    },
    protocols: {
      peripheralTitle: "Peripheral & Hardware Interfaces",
      peripheralNote: "Sensor, display, storage, audio, and actuator interfacing. Protocols are listed only where supported by project records.",
      networkTitle: "Wireless & Network Integration",
      networkNote: "Device connectivity, local-network data exchange, and application/server integration.",
      identificationTitle: "Identification & Data Storage",
      identificationNote: "Contactless identification and removable-storage workflows. FAT32 is a file system, not a communication protocol.",
      integrityNote: "Each item should be traceable to a project, implementation evidence, and the actual role performed."
    },
    training: {
      embeddedTitle: "Embedded Electronics",
      embeddedDesc: "Arduino, ESP32, microcontrollers, sensor interfacing, basic electronics, and firmware fundamentals.",
      roboticsTitle: "Robotics & Project-Based Learning",
      roboticsDesc: "Mechanical/electronic integration, motor drivers, sensing, control logic, debugging, and staged project delivery.",
      mentoringTitle: "Technical Mentoring",
      mentoringDesc: "Helping learners structure requirements, choose components, integrate subsystems, test prototypes, and explain design decisions.",
      experienceNote: "Teaching and technical education experience: approximately six years, alongside the Malaz Academy content archive and TronicsHub activities."
    },
    fab: {
      statusExposure: "Limited practical exposure",
      statusLearning: "Practical machine training required",
      fdmTitle: "FDM 3D Printing",
      fdmDesc: "Basic familiarity with the additive workflow, printed-part constraints, and prototype enclosure use. Further machine practice and documented sample parts are needed.",
      laserTitle: "CO₂ Laser Cutting & Engraving",
      laserDesc: "Learning path: vector preparation, material suitability, kerf and focus concepts, power/speed settings, extraction, fire prevention, and machine-specific operating procedures.",
      millingTitle: "CNC Milling",
      millingDesc: "Learning path: workholding, tool selection, coordinate setup, feeds and speeds, toolpaths, simulation, chip/dust control, and supervised machine operation.",
      workflowEyebrow: "Prototype Workflow",
      workflowTitle: "A Repeatable Build-and-Validate Process",
      step1: "Requirements", step2: "CAD / Circuit Design", step3: "CAM / Fabrication Plan", step4: "Build & Assembly", step5: "Test & Iterate",
      workflowNote: "Machine access, material selection, risk assessment, extraction, PPE, supervision, and machine-specific SOPs must be addressed before any fabrication job is released."
    },
    contact: {
      phoneTitle: "Phone & WhatsApp",
      emailTitle: "Professional Email",
      linkedinTitle: "LinkedIn Profile",
      githubTitle: "GitHub Repository",
      youtubeTitle: "YouTube Channel",
      locationTitle: "Location",
      copySuccess: "Copied to clipboard!"
    },
    footer: {
      builtWith: "Engineered with precision. All rights reserved."
    }
  },

  ar: {
    nav: {
      about: "عن المطور",
      highlights: "التميز والجوائز",
      projects: "المشاريع",
      skills: "المهارات",
      fabLab: "التصنيع الرقمي",
      malaz: "قناة ملاذ",
      tronicshub: "ترونكس هب",
      cv: "السيرة الذاتية (CV)",
      contact: "تواصل معي",
      talkCta: "ابدأ محادثة"
    },
    hero: {
      status: "الأنظمة المدمجة • النماذج الأولية • التدريب التقني",
      greeting: "مرحباً، أنا",
      fullName: "عبدالرحمن فتحي أبوضيف إبراهيم",
      signalMode: "الإشارة / الواجهة",
      scopeDisclaimer: "أمثلة توضيحية لأشكال الإشارات وواجهات الاتصال، وليست حصرًا لقدراتك التقنية.",
      bio: "مطور أنظمة مدمجة ومدرب تقني ومؤسس TronicsHub، أركز على تحويل الأفكار إلى نماذج عملية عبر الإلكترونيات والبرمجيات المدمجة والروبوتات وتكامل الأنظمة والتدريب التطبيقي.",
      viewProjectsBtn: "استعراض المشاريع",
      viewCvBtn: "السيرة الذاتية التفاعلية",
      contactBtn: "تواصل مباشر",
      oscTitle: "راسم الإشارات الرقمية الحي",
      freq: "التردد",
      voltage: "مستوى الجهد",
      busProtocol: "بروتوكول الناقل"
    },
    sections: {
      distinctionEyebrow: "التميز والريادة",
      distinctionTitle: "التفوق الأكاديمي والجوائز الوطنية",
      distinctionDesc: "التميز الأكاديمي ومشروع التخرج والإنجازات في مسابقات الابتكار.",
      projectsEyebrow: "معرض المشروعات الهندسية",
      projectsTitle: "مشروعات تقنية ونماذج أولية مختارة",
      projectsDesc: "نماذج ومشروعات في الأنظمة المدمجة والروبوتات والتقنيات المساعدة والقياس والمراقبة وتطوير النماذج الأولية.",
      skillsEyebrow: "المصفوفة التقنية",
      skillsTitle: "العتاد، الفيرموير، والقدرات التحليلية",
      skillsDesc: "البرمجيات المدمجة والإلكترونيات وواجهات الاتصال والنماذج الأولية وحل المشكلات التقنية، مصنفة حسب المجال التطبيقي.",
      protocolEyebrow: "الاتصالات والواجهات",
      protocolTitle: "نماذج من واجهات الاتصال والتقنيات",
      protocolDesc: "أمثلة مختارة من الواجهات والتقنيات الظاهرة في بعض المشروعات الموثقة؛ وليست قائمة حصرية بكل ما تتعامل معه تقنيًا.",
      fabEyebrow: "التصنيع الرقمي والاستعداد المعملي",
      fabTitle: "من التصميم الرقمي إلى النموذج المادي",
      fabDesc: "عرض واضح لمستوى الخبرة الحالية والمعرفة العملية والمهارات التي يجري تطويرها لتشغيل معدات التصنيع.",
      trainingEyebrow: "التعليم التقني ونقل المعرفة",
      trainingTitle: "تعليم التكنولوجيا من خلال المشروعات العملية",
      trainingDesc: "منهج تدريبي يربط المفاهيم الأساسية بالتجربة الموجهة واستكشاف الأعطال وتنفيذ المشروعات المتكاملة.",
      malazEyebrow: "المحتوى التعليمي",
      malazTitle: "أكاديمية ملاذ — 262 محاضرة جامعية مصورة",
      malazDesc: "مكتبة علمية شاملة تضم شروحات تفصيلية في التفاضل والتكامل، نظريات التحكم، لغة تجميع 8085، والدوائر الكهربائية.",
      tronicshubEyebrow: "معمل الابتكار والعتاد",
      tronicshubTitle: "خدمات وحلول TronicsHub التقنية",
      tronicshubDesc: "مبادرة تطبيقية للإلكترونيات والنماذج الأولية تشمل الأجهزة المدمجة وتصميم الدوائر المطبوعة وتدريب الروبوتات والدعم الفني وإرشاد المشروعات.",
      cvEyebrow: "المسار المهني",
      cvTitle: "محطة السيرة الذاتية التفاعلية (ATS Master CV)",
      cvDesc: "اختر المسار المستهدف لتصفية المؤهلات والمشاريع وطباعة نسخة مطابقة لمعايير أنظمة التوظيف ATS.",
      contactEyebrow: "قنوات التواصل",
      contactTitle: "تواصل مهني مباشر وسريع",
      contactDesc: "متاح لمناقشة فرص تطوير الأنظمة المدمجة والنماذج الإلكترونية الأولية والتدريب التقني وسير عمل التصنيع الرقمي تحت الإشراف."
    },
    modal: {
      architectureFlow: "معمارية النظام وسلسلة تدفق البيانات",
      technicalSpecs: "المواصفات الفنية والعتادية",
      keyHighlights: "أبرز إنجازات وتحديات التنفيذ",
      closeBtn: "إغلاق النافذة"
    },
    cv: {
      exportPdf: "طباعة / حفظ كـ PDF (ATS)",
      copyText: "نسخ النص كاملاً",
      targetRole: "المسار الوظيفي المستهدف:",
      fabLabRole: "مدير معمل تصنيع رقمي / مشرف تقني"
    },
    protocols: {
      peripheralTitle: "واجهات المكونات والعتاد",
      peripheralNote: "ربط الحساسات والشاشات ووحدات التخزين والصوت والمشغلات. تُذكر الواجهات وفق ما تدعمه سجلات المشروعات.",
      networkTitle: "الاتصال اللاسلكي والشبكي",
      networkNote: "اتصال الأجهزة وتبادل البيانات داخل الشبكات المحلية والتكامل مع التطبيقات والخوادم.",
      identificationTitle: "التعريف وتخزين البيانات",
      identificationNote: "التعريف اللا تلامسي وسير العمل مع وحدات التخزين القابلة للإزالة. FAT32 نظام ملفات وليس بروتوكول اتصال.",
      integrityNote: "هذه أمثلة موثقة ضمن سجل المشروعات وليست حصرًا لمجالات المعرفة أو الأدوات التي يمكن التعامل معها."
    },
    training: {
      embeddedTitle: "الإلكترونيات والأنظمة المدمجة",
      embeddedDesc: "الأردوينو وESP32 والمتحكمات الدقيقة وواجهات الحساسات وأساسيات الإلكترونيات والبرمجيات المدمجة.",
      roboticsTitle: "الروبوتات والتعلم القائم على المشروعات",
      roboticsDesc: "تكامل الميكانيكا والإلكترونيات ومشغلات المحركات والاستشعار ومنطق التحكم وتصحيح الأخطاء وتنفيذ المشروع على مراحل.",
      mentoringTitle: "الإرشاد التقني",
      mentoringDesc: "مساعدة المتعلمين على تحديد المتطلبات واختيار المكونات ودمج الأنظمة الفرعية واختبار النماذج وشرح قرارات التصميم.",
      experienceNote: "خبرة في التدريس والتعليم التقني تقارب ست سنوات، إلى جانب المحتوى التعليمي في Malaz Academy وأنشطة TronicsHub."
    },
    fab: {
      statusExposure: "خبرة عملية محدودة",
      statusLearning: "يتطلب تدريبًا عمليًا على الماكينة",
      fdmTitle: "الطباعة ثلاثية الأبعاد بتقنية FDM",
      fdmDesc: "معرفة أساسية بسير عمل التصنيع بالإضافة وقيود الأجزاء المطبوعة واستخدامها في أغلفة النماذج الأولية. يلزم مزيد من الممارسة وتوثيق عينات عملية.",
      laserTitle: "القطع والحفر بليزر CO₂",
      laserDesc: "مسار التعلم: تجهيز ملفات Vector، ملاءمة الخامات، مفاهيم Kerf وFocus، إعدادات القدرة والسرعة، شفط الأبخرة، الوقاية من الحريق، وإجراءات التشغيل الخاصة بالماكينة.",
      millingTitle: "التفريز باستخدام CNC",
      millingDesc: "مسار التعلم: تثبيت الخامة، اختيار الأداة، ضبط الإحداثيات، سرعات القطع والتغذية، مسارات التشغيل، المحاكاة، التحكم في الرايش والغبار، والتشغيل تحت الإشراف.",
      workflowEyebrow: "سير عمل النموذج الأولي",
      workflowTitle: "عملية قابلة للتكرار من التصميم إلى التحقق",
      step1: "تحديد المتطلبات", step2: "تصميم CAD والدوائر", step3: "خطة CAM والتصنيع", step4: "التصنيع والتجميع", step5: "الاختبار والتحسين",
      workflowNote: "يجب تقييم الماكينة والخامة والمخاطر والشفط ووسائل الوقاية والإشراف وإجراءات التشغيل الخاصة قبل بدء أي عملية تصنيع."
    },
    contact: {
      phoneTitle: "الهاتف والواتساب",
      emailTitle: "البريد الإلكتروني المهني",
      linkedinTitle: "حساب LinkedIn",
      githubTitle: "مستودع GitHub",
      youtubeTitle: "قناة YouTube",
      locationTitle: "الموقع الجغرافي",
      copySuccess: "تم النسخ إلى الحافظة بنجاح!"
    },
    footer: {
      builtWith: "تم البناء والتصميم بأعلى درجات الدقة الهندسية. جميع الحقوق محفوظة."
    }
  }
};

class I18nManager {
  constructor() {
    this.currentLang = localStorage.getItem('portfolio_lang') || 'en';
    this.init();
  }

  init() {
    this.applyLanguage(this.currentLang);
    const toggleBtn = document.getElementById('langToggleBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        this.toggleLanguage();
      });
    }
  }

  toggleLanguage() {
    const newLang = this.currentLang === 'en' ? 'ar' : 'en';
    this.applyLanguage(newLang);
  }

  applyLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update toggle button text
    const langLabel = document.getElementById('langToggleLabel');
    if (langLabel) {
      langLabel.textContent = lang === 'en' ? 'العربية (AR)' : 'English (EN)';
    }

    // Translate all static data-i18n attributes
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const keyPath = el.getAttribute('data-i18n');
      const text = this.getNestedValue(I18N_DICTIONARY[lang], keyPath);
      if (text) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = text;
        } else {
          el.textContent = text;
        }
      }
    });

    // Notify app subsystems to re-render dynamic content
    window.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
  }

  getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  t(keyPath) {
    return this.getNestedValue(I18N_DICTIONARY[this.currentLang], keyPath) || keyPath;
  }
}

// Global instance
window.i18n = new I18nManager();
