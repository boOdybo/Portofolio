/**
 * Interactive ATS Master CV Workstation Engine
 * Renders role-targeted, evidence-backed resumes with instant PDF print & plaintext copy.
 */

class CvEngine {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentRole = 'fablab'; // Default view tailored to the current Fab Lab application.
    if (!this.container) return;

    this.bindEvents();
    this.render();

    window.addEventListener('langChanged', () => {
      this.render();
    });
  }

  bindEvents() {
    const roleButtons = document.querySelectorAll('.cv-role-pill-btn');
    roleButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        roleButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentRole = btn.dataset.role || 'embedded';
        this.render();
      });
    });

    const printBtn = document.getElementById('cvPrintBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }

    const copyBtn = document.getElementById('cvCopyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        this.copyPlaintext();
      });
    }
  }

  getRoleDetails(lang) {
    switch (this.currentRole) {
      case 'embedded':
        return {
          title: lang === 'ar' ? 'مطور أنظمة مدمجة وإنترنت الأشياء' : 'Embedded Systems & IoT Developer',
          summary: lang === 'ar' 
            ? 'مطور أنظمة مدمجة حاصل على بكالوريوس في التعليم الصناعي (تكنولوجيا الكهرباء - شعبة الإلكترونيات) بتقدير ممتاز مع مرتبة الشرف. متخصص في برمجة المتحكمات الدقيقة (ESP32/ESP32-S3/Arduino) بلغة Embedded C/C++، وتكامل بروتوكولات الاتصال (I2C/SPI/UART/I2S)، ومعالجة إشارات المستشعرات الحيوية والصناعية، وبناء حلول إنترنت الأشياء المتصلة بالمنصات السحابية. '
            : 'Electronics and Embedded Systems Developer with a Bachelor\'s degree in Industrial Education (Electronics Division, Excellent with Honors). Practical work includes in developing hardware-software systems using ESP32, Arduino, and Embedded C/C++, integrating sensors, wireless telemetry, and real-time acquisition platforms. ',
          coreSkills: ['ESP32 / ESP32-S3 / FreeRTOS', 'Embedded C / C++', 'I²C, SPI, UART, I²S, NFC', 'Sensor Signal Conditioning', 'Robotics & Mobile Navigation', 'IoT & Telemetry Webhooks']
        };

      case 'pcb':
        return {
          title: lang === 'ar' ? 'مهندس تصميم دوائر مطبوعة وإلكترونيات' : 'Electronics & PCB Design Developer',
          summary: lang === 'ar'
            ? 'مطور إلكترونيات وتصميم دوائر مطبوعة PCB بخبرة عملية في استخدام Altium Designer، رسم المخططات الهندسية، توزيع المسارات متعددة الطبقات، إدارة مسارات القدرة والتأريض، وفحص قواعد التصميم DRC، وتجهيز حزم ملفات التصنيع Gerber. خبرة عميقة في دوائر التبديل بالـ MOSFET والريلايات المعزولة ودوائر قياس الإشارات الحساسة.'
            : 'Electronics Developer specializing in PCB design and hardware prototyping. Hands-on experience with Altium Designer for schematic capture, multi-layer layout, power plane distribution, DRC checks, and production Gerber generation. Deep background in analog/digital circuit design, MOSFET power switching, and precision measurement electronics.',
          coreSkills: ['Altium Designer (Schematic & Layout)', 'Multi-Layer Routing & Ground Pours', 'Gerber & Manufacturing Outputs', 'Analog & Digital Circuit Design', 'Power MOSFET Switching & Relays', 'Hardware Prototyping & Lab Debugging']
        };

      case 'trainer':
        return {
          title: lang === 'ar' ? 'مدرب تقني ومحاضر هندسي' : 'Technical Trainer & Engineering Instructor',
          summary: lang === 'ar'
            ? 'مدرب تقني ومؤسس لأكاديمية ملاذ التعليمية (262 فيديو منشور في الرياضيات الجامعية والمعالجات ونظم التحكم) ومؤسس TronicsHub لتدريب الأردوينو والروبوتات واحتضان مشاريع التخرج. أمتلك قدرة مثبتة على تبسيط المفاهيم الهندسية المعقدة وربط النظريات بالتطبيق العملي.'
            : 'Technical Instructor and Educational Content Creator with 262 published university lectures on the Malaz YouTube channel covering Higher Mathematics, Control Systems, Intel 8085 Assembly, and Circuits. Founder of TronicsHub, delivering hands-on courses in Arduino, Robotics, and Graduation Project development.',
          coreSkills: ['Higher Mathematics (Calculus, ODE, Laplace, Fourier)', 'Intel 8085 Microprocessor & Assembly', 'Control Systems Theory & Stability', 'Arduino & Robotics Hands-on Workshops', 'Graduation Project Mentorship', 'Technical Curriculum Development']
        };

      case 'fablab':
        return {
          title: lang === 'ar' ? 'مدير معمل تصنيع رقمي / مشرف تقني' : 'Fab Lab Manager / Technical Lab Supervisor',
          summary: lang === 'ar'
            ? 'مطور أنظمة مدمجة وإلكترونيات ومؤسس TronicsHub، يجمع بين تطوير النماذج الأولية، برمجة المتحكمات، تكامل الحساسات والمحركات، تصميم الدوائر المطبوعة، والتدريب التقني. لديه خبرة في تدريس الإلكترونيات والأردوينو والروبوتات وإرشاد المشروعات التقنية. يمتلك خبرة محدودة بالطباعة ثلاثية الأبعاد، ويعمل على تطوير مهارات تشغيل الليزر وCNC وعمليات CAD/CAM. يركز على تنظيم دورة المشروع من المتطلبات والتصميم إلى التصنيع والتجميع والاختبار والتوثيق، مع الالتزام بالتدريب وإجراءات السلامة الخاصة بكل ماكينة.'
            : 'Embedded-systems and electronics developer, founder of TronicsHub, combining prototype development, MCU firmware, sensor/actuator integration, PCB design, and technical instruction. Experienced in teaching electronics, Arduino, and robotics and supporting technical projects. Has limited practical exposure to 3D printing and is developing supervised machine-operation skills in laser cutting, CNC milling, and CAD/CAM workflows. Focuses on a structured path from requirements and design through fabrication planning, assembly, testing, and documentation, with machine-specific safety training as a prerequisite.',
          coreSkills: ['Embedded C/C++ • ESP32 • Arduino • Raspberry Pi', 'Electronics, sensors, actuators & motor drivers', 'I²C • SPI • UART • I²S • Wi-Fi • Bluetooth', 'Altium Designer • PCB layout • Gerber / BOM', 'Prototype integration • troubleshooting • iteration', 'Technical instruction • workshop delivery • mentoring', 'FDM 3D printing: limited exposure • CNC / CO₂ laser: learning']
        };

      case 'master':
      default:
        return {
          title: lang === 'ar' ? 'السيرة المهنية الشاملة — مطور عتاد وأنظمة مدمجة' : 'Comprehensive Master CV — Electronics & Embedded Systems Developer',
          summary: PORTFOLIO_DATA.profile.summary[lang],
          coreSkills: [
            'ESP32, ESP32-S3, Arduino, Intel 8085',
            'Embedded C/C++, Assembly, MATLAB',
            'Altium Designer, PCB Layout, Gerber',
            'I²C, SPI, UART, I²S, NFC Protocols',
            'Analog/Digital Electronics, MOSFET Drivers',
            'Higher Mathematics, Control Systems, Signal Processing'
          ]
        };
    }
  }

  render() {
    if (!this.container) return;
    const lang = window.i18n ? window.i18n.currentLang : 'en';
    const profile = PORTFOLIO_DATA.profile;
    const roleInfo = this.getRoleDetails(lang);
    const edu = PORTFOLIO_DATA.education;

    // Filter projects based on role
    let relevantProjects = PORTFOLIO_DATA.projects;
    if (this.currentRole === 'embedded') {
      relevantProjects = PORTFOLIO_DATA.projects.filter(p => p.category === 'embedded-iot' || p.id === 'ai-robot' || p.id === 'voice-wheelchair');
    } else if (this.currentRole === 'pcb') {
      relevantProjects = PORTFOLIO_DATA.projects.filter(p => p.id === 'optinutri' || p.id === 'smart-home' || p.id === 'desalination-monitor' || p.id === 'solar-dryer');
    } else if (this.currentRole === 'trainer') {
      relevantProjects = PORTFOLIO_DATA.projects.filter(p => ['optinutri', 'ai-robot', 'sign-glove', 'esp32-robot-car', 'robotic-arm-pca9685'].includes(p.id));
    } else if (this.currentRole === 'fablab') {
      relevantProjects = PORTFOLIO_DATA.projects.filter(p => ['pet-filament-machine', 'robotic-arm-pca9685', 'esp32-robot-car', 'smart-medical-watch', 'optinutri', 'smart-deaf-wearable'].includes(p.id));
    }

    const html = `
      <div class="cv-sheet-preview">
        <div class="cv-sheet-header">
          <h2 class="cv-sheet-name">${profile.name[lang]}</h2>
          <div class="cv-sheet-title">${roleInfo.title} | ${profile.nickname[lang]}</div>
          <div class="cv-sheet-contact">
            <span>${profile.location[lang]}</span>
            <span>${profile.phone}</span>
            <span>${profile.email}</span>
            <span>LinkedIn: linkedin.com/in/${profile.linkedinUser}</span>
            <span>GitHub: github.com/${profile.githubUser}</span>
            <span>YouTube: youtube.com/${profile.youtubeUser}</span>
          </div>
        </div>

        <!-- Professional Summary -->
        <div class="cv-sheet-section">
          <h3 class="cv-sheet-section-title">${lang === 'ar' ? 'الملخص المهني' : 'PROFESSIONAL SUMMARY'}</h3>
          <p style="font-size: 0.92rem; color: #334155; line-height: 1.7;">
            ${roleInfo.summary}
          </p>
        </div>

        <!-- Technical Skills Matrix -->
        <div class="cv-sheet-section">
          <h3 class="cv-sheet-section-title">${lang === 'ar' ? 'المهارات التقنية الأساسية' : 'CORE TECHNICAL SKILLS'}</h3>
          <ul class="cv-sheet-bullets">
            ${roleInfo.coreSkills.map(sk => `<li>${sk}</li>`).join('')}
          </ul>
        </div>

        <!-- Experience -->
        <div class="cv-sheet-section">
          <h3 class="cv-sheet-section-title">${lang === 'ar' ? 'الخبرة العملية والتطوير التقني' : 'PROFESSIONAL EXPERIENCE'}</h3>
          
          <div class="cv-sheet-item">
            <div class="cv-sheet-item-head">
              <span>${lang === 'ar' ? 'مؤسس ومطور الإلكترونيات — TronicsHub' : 'Founder & Lead Hardware Developer — TronicsHub'}</span>
              <span style="font-family: var(--font-mono); font-size: 0.82rem; color: #0284c7;">${lang === 'ar' ? 'أكتوبر 2024 – حتى الآن' : 'Oct 2024 – Present'}</span>
            </div>
            <div class="cv-sheet-item-sub">${profile.location[lang]}</div>
            <ul class="cv-sheet-bullets">
              <li>${lang === 'ar' ? 'تصميم وتصنيع النماذج الأولية للأجهزة الإلكترونية والأنظمة المدمجة من مرحلة الفكرة حتى الدائرة المتكاملة.' : 'Design and prototype custom electronic devices and embedded systems combining MCUs, sensors, actuators, and communication buses.'}</li>
              <li>${lang === 'ar' ? 'تقديم الدعم الفني والاستشارات الهندسية لطلاب كليات الهندسة والتكنولوجيا في تنفيذ وتصحيح مشاريع التخرج.' : 'Provide technical consulting and hardware/firmware debugging support for engineering graduation projects.'}</li>
              <li>${lang === 'ar' ? 'إعداد وتقديم برامج تدريبية تخصصية حضورية وعبر الإنترنت في الأردوينو، الروبوتات، والمعالجات الدقيقة.' : 'Deliver structured training programs in Arduino, Microprocessors, Robotics, and Applied University Mathematics.'}</li>
            </ul>
          </div>

          <div class="cv-sheet-item">
            <div class="cv-sheet-item-head">
              <span>${lang === 'ar' ? 'صانع محتوى ومحاضر تقني — قناة ملاذ (Malaz)' : 'Technical Instructor & Educational Creator — Malaz Academy'}</span>
              <span style="font-family: var(--font-mono); font-size: 0.82rem; color: #0284c7;">${lang === 'ar' ? 'ديسمبر 2020 – حتى الآن' : 'Dec 2020 – Present'}</span>
            </div>
            <div class="cv-sheet-item-sub">1.81K+ Subscribers | 262 Published Video Lectures</div>
            <ul class="cv-sheet-bullets">
              <li>${lang === 'ar' ? 'إعداد وتسجيل 262 محاضرة أكاديمية مفصلة في الرياضيات الجامعية المتقدمة (تفاضل وتكامل، معادلات تفاضلية، تحويلات لابلور، متسلسلات فورير).' : 'Produced and published 262 high-quality lectures covering Higher Mathematics (Calculus, ODEs, Laplace Transforms, Fourier Series).'}</li>
              <li>${lang === 'ar' ? 'شرح معمارية ولغة التجميع لمعالج Intel 8085 ونظريات الدوائر الكهربائية ونظم التحكم الخطي.' : 'Authored comprehensive curricula on Intel 8085 Assembly Language, Linear Control Systems, and Electric Circuit Theorems.'}</li>
            </ul>
          </div>
        </div>

        <!-- Selected Engineering Projects -->
        <div class="cv-sheet-section">
          <h3 class="cv-sheet-section-title">${lang === 'ar' ? 'مشروعات مختارة ذات صلة' : 'SELECTED RELEVANT PROJECTS'}</h3>
          ${relevantProjects.slice(0, 4).map(p => `
            <div class="cv-sheet-item">
              <div class="cv-sheet-item-head">
                <span>${p.title[lang]}</span>
                <span>${p.badge || ''}</span>
              </div>
              <div class="cv-sheet-item-sub">${p.tagline[lang]}</div>
              <p style="font-size: 0.88rem; color: #475569; margin-bottom: 6px;">${p.summary[lang]}</p>
              <p><strong>System architecture:</strong> ${p.architecture}</p>
            </div>
          `).join('')}
        </div>

        <!-- Education & Academic Honors -->
        <div class="cv-sheet-section">
          <h3 class="cv-sheet-section-title">${lang === 'ar' ? 'المؤهل الأكاديمي والتميز الدراسي' : 'EDUCATION & ACADEMIC DISTINCTION'}</h3>
          <div class="cv-sheet-item">
            <div class="cv-sheet-item-head">
              <span>${edu.degree[lang]}</span>
              <span style="font-family: var(--font-mono); font-size: 0.82rem; color: #0284c7;">${edu.year}</span>
            </div>
            <div class="cv-sheet-item-sub">${edu.institution[lang]}</div>
            <ul class="cv-sheet-bullets">
              <li><strong>${edu.grade[lang]}</strong></li>
              <li><strong>Graduation Project:</strong> ${edu.gradProject.name}</li>
            </ul>
          </div>
        </div>

        <div class="cv-sheet-section">
          <h3 class="cv-sheet-section-title">${lang === 'ar' ? 'التصنيع الرقمي والاستعداد المعملي' : 'DIGITAL FABRICATION & LAB READINESS'}</h3>
          <ul class="cv-sheet-bullets">
            <li>${lang === 'ar' ? 'خبرة محدودة بالطباعة ثلاثية الأبعاد؛ يلزم توثيق نماذج عملية إضافية.' : 'Limited practical exposure to FDM 3D printing; additional documented sample builds are needed.'}</li>
            <li>${lang === 'ar' ? 'تطوير المعرفة الأساسية بعمليات CO₂ Laser وCNC وCAD/CAM، مع ضرورة التدريب العملي والإشراف قبل تشغيل المعدات.' : 'Developing foundational knowledge of CO₂ laser, CNC, and CAD/CAM workflows; supervised hands-on training is required before operating equipment.'}</li>
            <li>${lang === 'ar' ? 'الاهتمام بتوثيق إجراءات التشغيل والسلامة وإدارة الخامات وسير العمل داخل المعمل.' : 'Focus on documenting operating procedures, safety, materials, and repeatable lab workflows.'}</li>
          </ul>
        </div>

        <!-- Honors & Awards -->
        <div class="cv-sheet-section">
          <h3 class="cv-sheet-section-title">${lang === 'ar' ? 'الجوائز والتكريمات الوطنية' : 'AWARDS & COMPETITIONS'}</h3>
          <ul class="cv-sheet-bullets">
            ${PORTFOLIO_DATA.awards.map(aw => `
              <li>
                <strong>${aw.title[lang]} (${aw.year})</strong> — ${aw.org[lang]}: 
                <span>${aw.highlight[lang]}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <!-- Languages -->
        <div class="cv-sheet-section">
          <h3 class="cv-sheet-section-title">${lang === 'ar' ? 'اللغات' : 'LANGUAGES'}</h3>
          <ul class="cv-sheet-bullets">
            <li><strong>Arabic:</strong> Native</li>
            <li><strong>English:</strong> Technical working proficiency</li>
          </ul>
        </div>
      </div>
    `;

    this.container.innerHTML = html;
  }

  copyPlaintext() {
    const text = this.container.innerText;
    navigator.clipboard.writeText(text).then(() => {
      if (window.showToast) {
        window.showToast(window.i18n ? window.i18n.t('contact.copySuccess') : 'Copied to clipboard!');
      }
    });
  }
}

// Global initialization
// Support both normal page parsing and scripts loaded after DOMContentLoaded.
function initializeCvEngine() {
  const container = document.getElementById('cvPaperContainer');
  if (!container || window.cvEngineInstance) return;

  try {
    if (typeof PORTFOLIO_DATA === 'undefined' || !PORTFOLIO_DATA.profile) {
      throw new Error('Portfolio data is not available when the CV engine initializes.');
    }
    window.cvEngineInstance = new CvEngine('cvPaperContainer');
  } catch (error) {
    console.error('[CV Engine] Initialization failed:', error);
    container.innerHTML = `
      <div class="cv-sheet-preview" role="alert">
        <h2 class="cv-sheet-name">تعذر تحميل السيرة الذاتية</h2>
        <p>حدث خطأ أثناء إنشاء محتوى السيرة. أعد تحميل الصفحة، وإذا استمرت المشكلة يرجى إبلاغنا.</p>
      </div>`;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeCvEngine, { once: true });
} else {
  initializeCvEngine();
}
