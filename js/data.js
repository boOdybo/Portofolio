/**
 * Portfolio & CV Structured Data Repository
 * Abdelrahman Fathi Abodaif Ibrahim
 */

const PORTFOLIO_DATA = {
  profile: {
    name: {
      en: "Abdelrahman Fathi Abodaif",
      ar: "عبدالرحمن فتحي أبوضيف إبراهيم"
    },
    nickname: {
      en: "Malaz",
      ar: "ملاذ"
    },
    title: {
      en: "Embedded Systems, Prototyping & Technical Training",
      ar: "الأنظمة المدمجة والنماذج الأولية والتدريب التقني"
    },
    subtitles: {
      en: [
        "Embedded Systems & Hardware Prototyping",
        "IoT, Robotics & System Integration",
        "Founder of TronicsHub & Technical Instructor",
        "Digital Fabrication Learning Path & Lab Readiness"
      ],
      ar: [
        "تطوير الأنظمة المدمجة والنماذج الإلكترونية الأولية",
        "إنترنت الأشياء والروبوتات وتكامل الأنظمة",
        "مؤسس TronicsHub ومدرب تقني",
        "التصنيع الرقمي والاستعداد للمعامل التقنية"
      ]
    },
    location: {
      en: "Sohag, Egypt",
      ar: "سوهاج، مصر"
    },
    phone: "+20 106 757 2993",
    email: "abdelrahman.fathi.abodaif@gmail.com",
    linkedin: "https://linkedin.com/in/abdelrahman-fathi3010/",
    linkedinUser: "abdelrahman-fathi3010",
    github: "https://github.com/boOdybo",
    githubUser: "boOdybo",
    youtube: "https://youtube.com/@MaLaZ00",
    youtubeUser: "@MaLaZ00",
    summary: {
      en: "Electronics and embedded-systems developer with a Bachelor's degree in Industrial Education — Electrical Technology (Electronics Division). Founder of TronicsHub, working across microcontrollers, sensor interfacing, firmware, PCB design, robotics, and prototype integration. Also a technical educator with a long-running Arabic educational channel and practical training activity.",
      ar: "مطور إلكترونيات وأنظمة مدمجة حاصل على بكالوريوس التعليم الصناعي — تكنولوجيا الكهرباء (شعبة الإلكترونيات). مؤسس TronicsHub، أعمل على المتحكمات الدقيقة وواجهات الحساسات والبرمجيات المدمجة وتصميم الدوائر المطبوعة والروبوتات وتكامل النماذج الأولية. أعمل كذلك في التعليم والتدريب التقني وصناعة المحتوى التعليمي العربي."
    }
  },

  stats: [
    { value: "16", label: { en: "Project Records", ar: "سجلات مشروعات" }, icon: "cpu" },
    { value: "Honors", label: { en: "Academic Distinction", ar: "التميز الأكاديمي" }, icon: "award" },
    { value: "300/300", label: { en: "Grad Project Score", ar: "الدرجة النهائية لمشروع التخرج" }, icon: "check-circle" },
    { value: "262", label: { en: "Lectures on Malaz", ar: "محاضرة على قناة ملاذ" }, icon: "video" },
    { value: "3", label: { en: "Major Awards (Hult / ISF)", ar: "جوائز ومسابقات كبرى" }, icon: "zap" }
  ],

  education: {
    degree: {
      en: "Bachelor's Degree in Industrial Education — Electrical Technology (Electronics Division)",
      ar: "بكالوريوس في التعليم الصناعي — تكنولوجيا الكهرباء (شعبة الإلكترونيات)"
    },
    institution: {
      en: "Faculty of Technology and Education, Sohag University",
      ar: "كلية التكنولوجيا والتعليم — جامعة سوهاج"
    },
    year: "2024",
    grade: {
      en: "Excellent with Honors",
      ar: "ممتاز مع مرتبة الشرف"
    },
    ranking: {
      en: "Electronics Division",
      ar: "شعبة الإلكترونيات"
    },
    gradProject: {
      name: "OptiNutri Scale",
      score: "300 / 300 (100% Full Score — Excellent)",
      en: "OptiNutri Scale — Connected Body Measurement & Personalized Nutrition Management Platform (Score: 300/300)",
      ar: "ميزان OptiNutri الذكي — نظام متكامل لقياس المؤشرات الحيوية والتغذية الذكية (300/300)"
    }
  },

  awards: [
    {
      title: { en: "Hult Prize — 1st Place (University Level)", ar: "جائزة هلت العالمية (Hult Prize) — المركز الأول" },
      org: { en: "Sohag University Local Summit", ar: "قمة جامعة سوهاج" },
      year: "2024",
      highlight: { en: "Qualified for the Regional Stage in Thailand", ar: "التأهل للمرحلة الإقليمية في تايلاند" },
      desc: {
        en: "Won 1st place across Sohag University for innovative tech solution architecture and successfully secured qualification to represent the university in the Thailand regional summit.",
        ar: "حصد المركز الأول على مستوى جامعة سوهاج والتأهل المباشر لتمثيل الجامعة في القمة الإقليمية الدولية في تايلاند."
      },
      badge: "1st Place"
    },
    {
      title: { en: "ISF — EGP Competition Winning Team", ar: "مسابقة EGP — صندوق رعاية المبتكرين والنوابغ (ISF)" },
      org: { en: "Egyptian Innovators Support Fund (ISF)", ar: "صندوق رعاية المبتكرين والنوابغ - وزارة التعليم العالي" },
      year: "2024",
      highlight: { en: "Sole winning team from Upper Egypt", ar: "الفريق الفائز الوحيد الممثل لصعيد مصر" },
      desc: {
        en: "Recognized among Egypt's top technical innovations under the prestigious national fund, standing out as the single victorious team from Upper Egypt.",
        ar: "التتويج ضمن أفضل الابتكارات التقنية الوطنية تحت مظلة الصندوق الحكومي المرموق كفريق فائز وحيد من الصعيد."
      },
      badge: "Winner"
    },
    {
      title: { en: "ISF — IGB Competition Winning Team", ar: "مسابقة IGB — صندوق رعاية المبتكرين والنوابغ (ISF)" },
      org: { en: "Egyptian Innovators Support Fund (ISF)", ar: "صندوق رعاية المبتكرين والنوابغ - وزارة التعليم العالي" },
      year: "2024",
      highlight: { en: "Sole winning team from Upper Egypt", ar: "الفريق الفائز الوحيد الممثل لصعيد مصر" },
      desc: {
        en: "Selected as a winning initiative for advanced engineering design and real-world industrial impact.",
        ar: "فوز مستحق في المسابقة الوطنية عن التصميم الهندسي المتقدم والقابلية للتطبيق الصناعي والريادي."
      },
      badge: "Winner"
    }
  ],

  projects: [
    {
      id: "optinutri",
      title: {
        en: "OptiNutri Scale — Connected Body Composition Platform",
        ar: "ميزان OptiNutri الذكي — منصة قياس التكوين الجسدي والتحليل الصحي"
      },
      category: "embedded-iot",
      tagline: {
        en: "Graduation Project (Awarded 300/300 Full Score)",
        ar: "مشروع التخرج الحاصل على الدرجة النهائية 300/300"
      },
      summary: {
        en: "An intelligent body-composition body measurement and health intelligence station. Combines load cell instrumentation, ultrasonic precision height sensing, Bioelectrical Impedance Analysis (BIA) for body fat calculation, and real-time WiFi telemetry to a cloud platform for automated dynamic nutritional planning.",
        ar: "محطة قياس وتحليل صحي ذكية متكاملة تجمع بين خلايا الوزن (Load Cells) مع مضخمات HX711، قياس الطول بالموجات فوق الصوتية، تحليل المقاومة الكهربائية الحيوية (BIA) لحساب نسبة الدهون، مع نقل بيانات فوري عبر WiFi إلى منصة سحابية لتوليد جداول تغذية علاجية مخصصة."
      },
      architecture: "Load Cells (HX711) + Ultrasonic + BIA Sensors ➔ ESP32 Core MCU ➔ WiFi Telemetry ➔ Cloud REST API ➔ Interactive Diet & Health Analytics Dashboard",
      specs: [
        { label: { en: "Core MCU", ar: "المتحكم الأساسي" }, value: "ESP32 (Dual Core 240MHz)" },
        { label: { en: "Weight Sensor", ar: "مستشعر الوزن" }, value: "4x Load Cells + HX711 24-bit ADC" },
        { label: { en: "Height Sensor", ar: "مستشعر الطول" }, value: "Ultrasonic Transceiver Module" },
        { label: { en: "Body Composition", ar: "تحليل الجسم" }, value: "Bioelectrical Impedance Analysis (BIA)" },
        { label: { en: "Connectivity", ar: "الاتصال اللاسلكي" }, value: "WiFi 802.11 b/g/n & Webhooks" },
        { label: { en: "Firmware Stack", ar: "حزمة الفيرموير" }, value: "Embedded C++, FreeRTOS Tasks" }
      ],
      highlights: [
        { en: "Engineered sensor signal conditioning pipeline with 24-bit ADC calibration routines.", ar: "تصميم دوائر معايرة الإشارات الحيوية مع مصفوفة معالجة رقمية بدقة 24-bit." },
        { en: "Developed real-time wireless synchronization with dynamic nutrition generation algorithms.", ar: "بناء نظام مزامنة لاسلكي لحظي يولد برامج غذائية تفاعلية حسب الحالة الصحية والهدف." },
        { en: "Achieved 300/300 final graduation score with highest committee commendation.", ar: "نال الدرجة النهائية الكاملة 300 من 300 مع إشادة خاصة من لجنة التحكيم." }
      ],
      featured: true,
      badge: "Graduation Project: 300/300"
    },
    {
      id: "ai-robot",
      title: {
        en: "AI Autonomous Mobile Robot with Voice Pipeline",
        ar: "الروبوت الذكي المستقل مع معمارية التفاعل الصوتي المدعومة بالذكاء الاصطناعي"
      },
      category: "robotics-ai",
      tagline: {
        en: "I2S Audio Pipeline & LLM Voice Interaction",
        ar: "تفاعل صوتي عبر I2S ونماذج الذكاء الاصطناعي مع منصة روبوتية متنقلة"
      },
      summary: {
        en: "An autonomous mobile robotics platform combining mobile-robot navigation and voice interaction, motor control telemetry, and an end-to-end embedded voice dialogue pipeline leveraging I2S MEMS microphones, Cloud LLM reasoning, Text-to-Speech synthesis, and MAX98357A DAC audio amplification.",
        ar: "منصة روبوتية متنقلة تجمع بين التحكم في الحركة وسلسلة تفاعل صوتي عبر ميكروفون I2S MEMS، وخدمات تحويل الكلام إلى نص، ومعالجة الأوامر عبر نموذج لغوي، ثم إخراج الرد صوتيًا باستخدام MAX98357A."
      },
      architecture: "I2S MEMS Mic ➔ Speech-to-Text ➔ LLM Brain ➔ Text-to-Speech ➔ MAX98357A I2S DAC ➔ Audio Speaker + Mobile Navigation Subsystem",
      specs: [
        { label: { en: "Audio Input", ar: "الإدخال الصوتي" }, value: "INMP441 I2S Digital MEMS Microphone" },
        { label: { en: "Audio Output", ar: "الإخراج الصوتي" }, value: "MAX98357A I2S Class D DAC + 3W Speaker" },
        { label: { en: "Mapping & Nav", ar: "الملاحة والخرائط" }, value: "Ultrasonic Proximity Sensing & Mobile Navigation" },
        { label: { en: "Controller", ar: "المتحكم الرئيسي" }, value: "ESP32-S3 High Performance Node" },
        { label: { en: "AI Engine", ar: "محرك الذكاء الاصطناعي" }, value: "Cloud LLM Pipeline + Edge Audio DSP" }
      ],
      highlights: [
        { en: "Implemented low-latency direct I2S audio streaming pipeline for speech acquisition.", ar: "تنفيذ خط تدفق صوتي رقمي مباشر عبر I2S بضآلة تأخير استثنائية." },
        { en: "Built autonomous obstacle negotiation and spatial mapping integration.", ar: "برمجة خوارزميات تفادي العوائق ورسم الخرائط المكانية الذاتية." }
      ],
      featured: true,
      badge: "AI & Robotics"
    },
    {
      id: "sign-glove",
      title: {
        en: "Sign Language to Speech Assistive Smart Glove",
        ar: "القفاز الذكي لتحويل لغة الإشارة إلى صوت ناطق"
      },
      category: "biometrics",
      tagline: {
        en: "Wearable Sensor Fusion & Gesture-to-Speech Synthesis",
        ar: "نظام ملبوس لدمج المستشعرات وتحويل الإيماءات الحركية إلى كلام مسموع"
      },
      summary: {
        en: "An assistive wearable system designed to bridge communication barriers for the deaf and mute community. Analyzes finger flexure angles and hand spatial orientation in 3D space using sensor fusion, recognizing gestures and translating them in real-time to clear spoken audio.",
        ar: "نظام ملبوس لمساعدة الصم والبكم على التواصل الفوري. يقرأ زوايا انثناء الأصابع عبر مجسات المرونة (Flex Sensors) والاتجاه المكاني ثلاثي الأبعاد عبر وحدة MPU6050، ثم يصنف الإيماءات بدقة ويحولها فورياً إلى كلام صوتي واضح."
      },
      architecture: "5x Flex Bend Sensors + MPU6050 6-DOF IMU ➔ Microcontroller Gesture Classifier ➔ Audio Speech Decoder ➔ Speaker Output",
      specs: [
        { label: { en: "Finger Flex", ar: "حساسات الانثناء" }, value: "5x Resistive Flex/Bend Sensors" },
        { label: { en: "Orientation", ar: "حساس الحركة" }, value: "MPU6050 (3-Axis Gyro + 3-Axis Accel)" },
        { label: { en: "Interface", ar: "بروتوكول الاتصال" }, value: "Analog ADC Matrix + I2C Fast-Mode" },
        { label: { en: "Audio System", ar: "نظام الصوت" }, value: "Embedded Speech Synthesis Unit" }
      ],
      highlights: [
        { en: "Engineered multi-channel analog filtering for accurate finger flexion calibration.", ar: "تصميم دوائر ترشيح إشارات الأنالوج المتعددة لمعايرة دقيقة لحركات الأصابع." },
        { en: "Integrated complementary filtering for stable IMU yaw/pitch/roll tracking.", ar: "تطبيق خوارزميات تصفية الحركة لتتبع دقيق لزوايا اليد في الفضاء." }
      ],
      featured: true,
      badge: "Assistive Tech"
    },
    {
      id: "firefighting-robot",
      title: {
        en: "Autonomous Firefighting & Flame Suppression Robot",
        ar: "روبوت الإطفاء الذكي واستكشاف ومكافحة الحرائق ذاتياً"
      },
      category: "robotics-ai",
      tagline: {
        en: "Multi-Zone Flame Triangulation & Extinguishing Actuation",
        ar: "تحديد مواقع اللهب والتوجه الذاتي وإخماد النيران"
      },
      summary: {
        en: "An autonomous emergency response vehicle equipped with a calibrated flame detection sensor array, infrared obstacle navigation, and a pump-based extinguishing subsystem to detect and extinguish localized fires without human hazard.",
        ar: "مركبة استجابة طوارئ ذاتية القيادة مزودة بمصفوفة مستشعرات كشف اللهب المعايرة، وملاحة بالأشعة تحت الحمراء لتفادي العوائق، مع نظام مضخة مائية موجهة لإخماد مصادر النيران دون تعريض البشر للخطر."
      },
      architecture: "Multi-Directional Flame Array + IR Obstacle Avoidance ➔ Embedded Logic ➔ H-Bridge Motor Control + Relay-Driven Pump",
      specs: [
        { label: { en: "Flame Array", ar: "مصفوفة اللهب" }, value: "3-Way Optical Infrared Flame Sensors" },
        { label: { en: "Drivetrain", ar: "منظومة الحركة" }, value: "Dual H-Bridge High Torque Motor Driver" },
        { label: { en: "Actuation", ar: "الإخماد" }, value: "Submersible Micro-Pump + Servo Directional Nozzle" }
      ],
      highlights: [
        { en: "Multi-threshold flame triangulation algorithm for precise target convergence.", ar: "خوارزمية تثليث بصرية ثلاثية لتحديد زاوية وبؤرة اللهب بدقة والاقتراب الآمن." }
      ],
      featured: false,
      badge: "Robotics"
    },
    {
      id: "fingerprint-attendance",
      title: {
        en: "Biometric University Fingerprint Attendance System",
        ar: "نظام تسجيل الحضور الذكي بالبصمة البيومترية للمدرجات الجامعية"
      },
      category: "biometrics",
      tagline: {
        en: "Optical Sensor Interfacing & Local Verification Matrix",
        ar: "معالجة بصمات الأصابع الضوئية وتخزين وتوثيق سجلات الحضور"
      },
      summary: {
        en: "A standalone embedded attendance management unit featuring optical biometric fingerprint scanning, on-chip template matching, real-time clock timestamping, and internal non-volatile logging for local attendance verification.",
        ar: "وحدة مدمجة مستقلة لإدارة الحضور والانصراف تعتمد على مسح البصمة الضوئية، المطابقة المباشرة على الشريحة، توثيق الوقت الحقيقي عبر RTC، وتخزين السجلات في ذاكرة غير متطايرة لمنع التلاعب."
      },
      architecture: "Optical Biometric Module (UART) + RTC Clock ➔ Embedded MCU ➔ OLED Display + EEPROM Log Bank",
      specs: [
        { label: { en: "Sensor", ar: "المستشعر" }, value: "Optical Fingerprint Module (UART 57600 baud)" },
        { label: { en: "Capacity", ar: "السعة" }, value: "100+ Secure Biometric Templates" },
        { label: { en: "Interface", ar: "واجهة المستخدم" }, value: "I2C Graphic Display + Status Audio Buzzer" }
      ],
      highlights: [
        { en: "Fingerprint-module communication over UART for enrollment and verification.", ar: "بروتوكول اتصال سريع وآمن عبر حزم بيانات UART المشفرة." }
      ],
      featured: false,
      badge: "Biometrics"
    },
    {
      id: "nfc-attendance",
      title: {
        en: "NFC Smart Identification & School Attendance Unit",
        ar: "نظام الحضور والتعريف الذكي للطلاب ببطاقات NFC"
      },
      category: "embedded-iot",
      tagline: {
        en: "High-Frequency 13.56 MHz RFID/NFC Contactless Authentication",
        ar: "مصادقة لا تلامسية عالية التردد وتسجيل بيانات الطلاب إلكترونياً"
      },
      summary: {
        en: "A contactless student verification station powered by high-frequency NFC reader hardware. Automatically scans student ID tokens, checks access authorization, updates local registries, and displays greeting status.",
        ar: "محطة تعريف طلابية لا تلامسية تعمل بتردد 13.56MHz عبر قارئ NFC. تقرأ فورياً شريحة هوية الطالب، تتحقق من الصلاحيات وتحدث السجلات وتظهر بيانات الترحيب."
      },
      architecture: "13.56MHz NFC Reader (SPI) ➔ Microcontroller Validation Engine ➔ LCD Feedback + Local Database Store",
      specs: [
        { label: { en: "NFC Reader", ar: "قارئ NFC" }, value: "PN532 / RC522 High Frequency SPI Module" },
        { label: { en: "Protocols", ar: "البروتوكولات" }, value: "ISO/IEC 14443 Type A/Mifare Classic" }
      ],
      highlights: [
        { en: "Fast contactless transaction under 100ms per student verification.", ar: "زمن استجابة فائق السرعة أقل من 100 مللي ثانية لكل عملية تحقق." }
      ],
      featured: false,
      badge: "IoT"
    },
    {
      id: "desalination-monitor",
      title: {
        en: "Water Desalination Instrumentation & Telemetry System",
        ar: "نظام المراقبة والقياس الإلكتروني لمحطات تحلية المياه"
      },
      category: "embedded-iot",
      tagline: {
        en: "Multi-Parameter Water Quality & Flow Acquisition",
        ar: "جمع بيانات جودة المياه والأملاح والتدفق وتوثيقها لحظياً"
      },
      summary: {
        en: "A water-desalination monitoring system record describing acquisition of TDS, temperature, pressure, and flow readings with removable SD logging. Implementation status and calibration evidence should be documented.",
        ar: "سجل مشروع لمراقبة منظومة تحلية المياه وجمع قراءات الأملاح والحرارة والضغط والتدفق مع التسجيل على بطاقة SD؛ يلزم توثيق حالة التنفيذ وأدلة المعايرة."
      },
      architecture: "Analog TDS Probe + Hall-Effect Flow Sensor + Temp Probe ➔ ADC Filter Matrix ➔ Embedded Logger + CSV Engine",
      specs: [
        { label: { en: "TDS Range", ar: "نطاق الأملاح" }, value: "0 - 1000 ppm with Temperature Compensation" },
        { label: { en: "Flow Rate", ar: "حساس التدفق" }, value: "Hall Effect Pulse Frequency Sensor" },
        { label: { en: "Storage", ar: "التخزين" }, value: "High-Speed SPI MicroSD FAT32 Data Logger" }
      ],
      highlights: [
        { en: "Applied temperature compensation formulas to guarantee accurate TDS readings.", ar: "تطبيق معادلات التعويض الحراري لضمان دقة قياس الأملاح الذائبة." }
      ],
      featured: true,
      badge: "Instrumentation"
    },
    {
      id: "smart-home",
      title: {
        en: "Smart Home Embedded Automation & Load Control",
        ar: "نظام أتمتة المنازل الذكية والتحكم في الأحمال الكهربائية"
      },
      category: "embedded-iot",
      tagline: {
        en: "Isolated AC/DC Switching, Multi-Node Telemetry & Remote Control",
        ar: "تحكم معزول في الأحمال الكهربائية وشبكة عقد استشعار ذكية"
      },
      summary: {
        en: "A robust home automation framework designed for safe high-voltage AC load management via optoisolated relays and MOSFET drivers, paired with environmental sensing and responsive web/app control interfaces.",
        ar: "نظام أتمتة منزلي صلب يوفر تحكماً آمناً في الأحمال الكهربائية المنزلية عالية الجهد عبر ريلايات معزولة ضوئياً ومتحكمات MOSFET، مع حساسات للبيئة وتحكم مرن."
      },
      architecture: "Environmental Sensors ➔ ESP32 Microcontroller ➔ Optocoupled Solid State / Relay Drivers ➔ Mains Load Switching",
      specs: [
        { label: { en: "Power Isolation", ar: "العزل الكهربائي" }, value: "Optocoupler Isolated Multi-Channel Drivers" },
        { label: { en: "Switching", ar: "الأحمال" }, value: "Solid-State Relay + Power MOSFET DC Drivers" }
      ],
      highlights: [
        { en: "Galvanic isolation safeguarding microcontrollers from inductive voltage spikes.", ar: "عزل كلفاني كامل لحماية الدوائر الحساسة من التيارات الارتجاعية." }
      ],
      featured: false,
      badge: "IoT"
    },
    {
      id: "solar-dryer",
      title: {
        en: "Hybrid Solar Fruit Dryer with Closed-Loop Control",
        ar: "المجفف الشمسي الهجين للفواكه مع تحكم رقمي مغلق الحلقة"
      },
      category: "renewable",
      tagline: {
        en: "Solar Thermal + PV Heating with Temperature / Humidity Control",
        ar: "تكامل الطاقة الحرارية والكهربائية الشمسية مع ضبط دقيق للحرارة"
      },
      summary: {
        en: "An agricultural food preservation system utilizing both direct solar thermal heat collectors and auxiliary photovoltaic electrical heating elements, governed by microcontrollers to maintain ideal drying curves without nutrient degradation.",
        ar: "نظام زراعي لتجفيف وحفظ المحاصيل يجمع بين مجمعات الطاقة الشمسية الحرارية المباشرة والتدفئة الكهربائية المعززة بالخلايا الكهروضوئية، مع نظام تحكم مدمج لضبط منحنيات الحرارة والرطوبة تلقائياً."
      },
      architecture: "Solar Collectors + PV Panels ➔ Temp/Humidity Sensor Network ➔ Closed Loop PWM Controller ➔ Fans & Auxiliary Heaters",
      specs: [
        { label: { en: "Energy Source", ar: "مصادر الطاقة" }, value: "Hybrid: Solar Thermal + 12V Photovoltaic" },
        { label: { en: "Sensors", ar: "المستشعرات" }, value: "Digital DHT22 / DS18B20 Multi-Point Array" }
      ],
      highlights: [
        { en: "Automated exhaust airflow modulation to regulate relative internal chamber humidity.", ar: "تحكم آلي في تدفق الهواء وسحب الرطوبة الزائدة لرفع كفاءة التجفيف." }
      ],
      featured: false,
      badge: "Renewable Energy"
    },
    {
      id: "voice-wheelchair",
      title: {
        en: "Multi-Mode Voice-Controlled Smart Wheelchair",
        ar: "الكرسي المتحرك الذكي متعدد أنماط التحكم بالأوامر الصوتية"
      },
      category: "robotics-ai",
      tagline: {
        en: "Hands-Free Assistive Mobility with Sonar Safety Envelope",
        ar: "حركة ذكية للأشخاص ذوي الإعاقة الحركية مع حزام حماية استشعاري"
      },
      summary: {
        en: "An assistive electric wheelchair interface enabling paralyzed users to steer mobility via custom spoken vocal triggers or alternative modes, backed by an autonomous ultrasonic safety bubble to prevent collisions.",
        ar: "منظومة تحكم ذكية للكراسي المتحركة الكهربائية تمكن المصابين بالشلل من القيادة عبر الأوامر الصوتية المعرفة مسبقاً أو الأنماط البديلة، مع نظام أمان بالموجات فوق الصوتية يوقف الحركة فوراً عند اقتراب العوائق."
      },
      architecture: "Voice Recognition Unit / Joystick ➔ Microcontroller State Machine ➔ Motor Drive Electronics + Collision Override",
      specs: [
        { label: { en: "Safety Interlock", ar: "نظام الأمان" }, value: "Ultrasonic 360 Proximity Zone Braking" },
        { label: { en: "Motor Drivers", ar: "مشغلات المحركات" }, value: "High-Current PWM Differential H-Bridges" }
      ],
      highlights: [
        { en: "Proximity-based safety logic requests a motor stop when an obstacle enters the configured zone.", ar: "مقاطعة أمان عتادية ذات أولوية قصوى توقف المحركات عند وجود خطر فوراً." }
      ],
      featured: true,
      badge: "Assistive Tech"
    }
    {
      id: "esp32-robot-car",
      title: { en: "ESP32 Bluetooth & Autonomous Robot Car", ar: "سيارة روبوتية ESP32 بالتحكم اليدوي والتلقائي" },
      category: "robotics-ai",
      tagline: { en: "Manual Bluetooth Control with Ultrasonic Obstacle Avoidance", ar: "تحكم يدوي عبر Bluetooth مع تجنب العوائق بالموجات فوق الصوتية" },
      summary: { en: "A mobile robot with two operating modes: manual commands over Bluetooth and autonomous forward motion with obstacle detection, stop logic, and direction selection. The firmware includes a mode-switching command interface.", ar: "منصة روبوتية متحركة تعمل بوضعين: تحكم يدوي عبر Bluetooth، وحركة تلقائية للأمام مع اكتشاف العوائق والتوقف واختيار اتجاه الحركة. يتضمن البرنامج واجهة أوامر للتبديل بين نمطي التشغيل." },
      architecture: "Bluetooth Command Interface / Ultrasonic Sensor ➔ ESP32 Mode Controller ➔ L298N Motor Driver ➔ DC Motors + Buzzer",
      specs: [
        { label: { en: "Controller", ar: "المتحكم" }, value: "ESP32" },
        { label: { en: "Wireless Control", ar: "التحكم اللاسلكي" }, value: "Bluetooth Serial Commands" },
        { label: { en: "Obstacle Detection", ar: "اكتشاف العوائق" }, value: "Ultrasonic Sensor" },
        { label: { en: "Actuation", ar: "الحركة" }, value: "L298N + DC Motors" }
      ],
      protocols: ["Bluetooth Serial", "GPIO", "PWM", "Ultrasonic Echo Timing"],
      highlights: [
        { en: "Integrated manual and autonomous modes in one firmware flow.", ar: "دمج نمطي التحكم اليدوي والتلقائي داخل برنامج واحد." },
        { en: "Implemented distance thresholding, stopping, and alert behavior.", ar: "تنفيذ منطق عتبة المسافة والتوقف والتنبيه عند اقتراب العائق." }
      ],
      contribution: { en: "Firmware integration and operating-mode logic were discussed; add build photographs and final hardware details to evidence the completed scope.", ar: "نوقش دمج البرنامج ومنطق أنماط التشغيل؛ أضف صور التجميع والتفاصيل النهائية للعتاد لإثبات نطاق التنفيذ." },
      recordStatus: "implementation-details-to-confirm",
      featured: true,
      badge: "ESP32 Robotics"
    },
    {
      id: "robotic-arm-pca9685",
      title: { en: "Servo Robotic Arm — MG995 & PCA9685", ar: "ذراع روبوتية بمحركات MG995 ووحدة PCA9685" },
      category: "robotics-ai",
      tagline: { en: "Multi-Servo Position Control", ar: "التحكم في مواضع عدة محركات سيرفو" },
      summary: { en: "A servo-actuated robotic-arm project using MG995 servos and a PCA9685 PWM controller. The documented scope covers coordinated servo positioning and the electronics required to drive multiple channels.", ar: "مشروع ذراع روبوتية يعتمد على محركات MG995 ووحدة PCA9685 للتحكم في إشارات PWM، مع تنسيق مواضع عدة محركات وتجهيز واجهة التحكم الإلكترونية." },
      architecture: "Host MCU ➔ I²C ➔ PCA9685 PWM Driver ➔ MG995 Servo Actuators ➔ Arm Linkages",
      specs: [
        { label: { en: "Actuators", ar: "المشغلات" }, value: "MG995 Servo Motors" },
        { label: { en: "PWM Controller", ar: "وحدة التحكم" }, value: "PCA9685" },
        { label: { en: "Interface", ar: "واجهة الاتصال" }, value: "I²C" }
      ],
      protocols: ["I²C", "PWM"],
      highlights: [{ en: "Uses a dedicated multi-channel PWM controller for servo actuation.", ar: "استخدام وحدة PWM متعددة القنوات للتحكم في محركات السيرفو." }],
      contribution: { en: "The hardware combination is recorded; controller firmware, arm geometry, and demonstrated motion sequences need project evidence.", ar: "تم توثيق تجميعة العتاد؛ ويحتاج برنامج المتحكم وأبعاد الذراع وتسلسلات الحركة إلى أدلة تنفيذ." },
      recordStatus: "implementation-details-to-confirm",
      featured: true,
      badge: "Robotics"
    },
    {
      id: "smart-medical-watch",
      title: { en: "ESP32-C3 Smart Health & Activity Watch", ar: "ساعة ذكية لمتابعة المؤشرات الحيوية والنشاط" },
      category: "embedded-iot",
      tagline: { en: "Wearable Sensor Integration & Round TFT Interface", ar: "دمج حساسات قابلة للارتداء وواجهة شاشة دائرية" },
      summary: { en: "A wearable-device project based on ESP32-C3, combining optical pulse/oxygen sensing, temperature measurement, motion sensing, a round TFT display, rechargeable power, and vibration alerts. A companion Android application is part of the planned system.", ar: "مشروع جهاز قابل للارتداء يعتمد على ESP32-C3 ويجمع قياس النبض والأكسجة بصريًا ودرجة الحرارة والحركة، مع شاشة TFT دائرية وبطارية قابلة للشحن وتنبيهات اهتزازية. ويُعد تطبيق Android المصاحب جزءًا من المنظومة المستهدفة." },
      architecture: "MAX30102 + MAX30205 + ADXL345 ➔ ESP32-C3 ➔ GC9A01 TFT / Vibration Alert ➔ Android App",
      specs: [
        { label: { en: "MCU", ar: "المتحكم" }, value: "ESP32-C3 Super Mini" },
        { label: { en: "Optical Sensor", ar: "الحساس البصري" }, value: "MAX30102" },
        { label: { en: "Temperature", ar: "الحرارة" }, value: "MAX30205" },
        { label: { en: "Motion", ar: "الحركة" }, value: "ADXL345" },
        { label: { en: "Display", ar: "الشاشة" }, value: "GC9A01 1.28-inch Round TFT" }
      ],
      protocols: ["I²C", "SPI", "GPIO", "PWM"],
      highlights: [
        { en: "Combines multiple sensing modalities in a constrained wearable form factor.", ar: "دمج أكثر من نوع قياس في مساحة جهاز صغير قابل للارتداء." },
        { en: "Includes a round display, battery power path, and haptic-alert subsystem.", ar: "يتضمن شاشة دائرية ومسار تغذية بالبطارية ونظام تنبيه اهتزازي." }
      ],
      contribution: { en: "System architecture and component integration were discussed; add measurement-validation results and enclosure evidence before making clinical claims.", ar: "نوقشت معمارية النظام ودمج المكونات؛ أضف نتائج التحقق من القياسات وأدلة الغلاف قبل أي ادعاءات طبية." },
      recordStatus: "implementation-details-to-confirm",
      featured: true,
      badge: "Wearable Systems"
    },
    {
      id: "pet-filament-machine",
      title: { en: "PET 3D-Printing Filament Maker", ar: "ماكينة تصنيع خيوط الطباعة ثلاثية الأبعاد من PET" },
      category: "fabrication",
      tagline: { en: "Temperature & Motor-Speed Control for Filament Production", ar: "التحكم في الحرارة وسرعة المحرك لإنتاج خيوط الطباعة" },
      summary: { en: "A machine-development project intended to convert prepared PET bottle strips into 3D-printer filament. The control concept uses ESP32 for temperature regulation and motor-speed control, with a geared DC motor in the drive train.", ar: "مشروع تطوير ماكينة لتحويل شرائح زجاجات PET المجهزة إلى خيوط للطباعة ثلاثية الأبعاد. تعتمد معمارية التحكم على ESP32 لضبط درجة الحرارة وسرعة المحرك، مع محرك تيار مستمر ذي علبة تروس في منظومة السحب." },
      architecture: "PET Strip Preparation ➔ Heated Forming Zone ➔ ESP32 Temperature & Speed Control ➔ Geared Motor Puller ➔ Filament Spool",
      specs: [
        { label: { en: "Controller", ar: "المتحكم" }, value: "ESP32" },
        { label: { en: "Drive Motor", ar: "محرك السحب" }, value: "JGY-370-1285 Geared DC Motor (12V / 32RPM variant discussed)" },
        { label: { en: "Control Variables", ar: "متغيرات التحكم" }, value: "Temperature and Motor Speed" },
        { label: { en: "Output", ar: "الناتج" }, value: "PET-Based 3D-Printing Filament" }
      ],
      protocols: ["GPIO", "ADC / Sensor Input", "PWM"],
      highlights: [
        { en: "Connects embedded control with a physical manufacturing process and material handling.", ar: "يربط التحكم بالأنظمة المدمجة بعملية تصنيع مادية ومناولة الخامة." },
        { en: "Can serve as a process-tuning case study for dimensional consistency and material testing.", ar: "يمكن أن يكون دراسة حالة لضبط العملية وثبات الأبعاد واختبار الخامة." }
      ],
      contribution: { en: "The control architecture and motor selection were discussed; mechanical design, thermal safety, and verified filament output need evidence.", ar: "نوقشت معمارية التحكم واختيار المحرك؛ ويحتاج التصميم الميكانيكي والأمان الحراري وإثبات إنتاج الخيط إلى توثيق." },
      recordStatus: "implementation-details-to-confirm",
      featured: true,
      badge: "Digital Fabrication"
    },
    {
      id: "raspberry-pi-face-attendance",
      title: { en: "Raspberry Pi Camera-Based Face Attendance System", ar: "نظام تسجيل حضور بالكاميرا والتعرف على الوجوه باستخدام Raspberry Pi" },
      category: "biometrics",
      tagline: { en: "Edge Image Capture with Local-Network Processing", ar: "التقاط الصور طرفيًا ومعالجتها عبر الشبكة المحلية" },
      summary: { en: "A camera-assisted attendance workflow using Raspberry Pi as the image-capture node. Frames are transferred over a local network to a computer for face processing and attendance registration.", ar: "منظومة حضور مدعومة بالكاميرا تستخدم Raspberry Pi كوحدة لالتقاط الصور، ثم تنقل الإطارات عبر الشبكة المحلية إلى حاسوب لمعالجة الوجوه وتسجيل الحضور." },
      architecture: "Raspberry Pi + Camera ➔ LAN ➔ Host Computer / Face Processing ➔ Attendance Records",
      specs: [
        { label: { en: "Edge Device", ar: "الجهاز الطرفي" }, value: "Raspberry Pi (model to confirm)" },
        { label: { en: "Image Source", ar: "مصدر الصور" }, value: "Camera Module" },
        { label: { en: "Network", ar: "الشبكة" }, value: "Local Area Network" },
        { label: { en: "Processing", ar: "المعالجة" }, value: "Host Computer (Face Processing)" }
      ],
      protocols: ["LAN", "TCP/IP"],
      highlights: [
        { en: "Separates image acquisition from compute-intensive face processing.", ar: "يفصل التقاط الصور عن معالجة الوجوه التي تحتاج قدرة حاسوبية أكبر." },
        { en: "Designed for local-network operation rather than public-cloud dependence.", ar: "مصمم للعمل داخل الشبكة المحلية دون الاعتماد على سحابة عامة." }
      ],
      contribution: { en: "Requirements and architecture were discussed; camera streaming, face recognition, and attendance workflow require implementation evidence.", ar: "تمت مناقشة المتطلبات والمعمارية؛ ويحتاج بث الكاميرا والتعرف على الوجوه وسير تسجيل الحضور إلى أدلة تنفيذ." },
      recordStatus: "implementation-details-to-confirm",
      featured: true,
      badge: "Raspberry Pi"
    },
    {
      id: "smart-deaf-wearable",
      title: { en: "Smart Deaf & Hard-of-Hearing Wearable", ar: "جهاز ذكي قابل للارتداء لمساعدة الصم وضعاف السمع" },
      category: "biometrics",
      tagline: { en: "Wearable Assistive Alert Concept", ar: "منظومة تنبيه مساعدة قابلة للارتداء" },
      summary: { en: "An assistive wearable concept intended to help users perceive selected environmental alerts through non-audio feedback. The sensing method, alert vocabulary, and final hardware configuration remain unspecified until the implementation is documented.", ar: "فكرة جهاز مساعد قابل للارتداء تهدف إلى تنبيه المستخدم إلى بعض الإشارات أو الأحداث البيئية عبر وسائل تنبيه غير صوتية. تظل طريقة الاستشعار ونطاق التنبيهات والتجميعة النهائية غير محددة لحين توثيق التنفيذ." },
      architecture: "Environmental Input (to be specified) ➔ Embedded Event Logic ➔ Haptic or Visual Alert",
      specs: [
        { label: { en: "Form Factor", ar: "شكل الجهاز" }, value: "Wearable Device" },
        { label: { en: "Output", ar: "وسيلة التنبيه" }, value: "Non-audio Feedback (to be specified)" },
        { label: { en: "Sensing", ar: "الاستشعار" }, value: "To be confirmed from implementation" }
      ],
      protocols: [],
      highlights: [{ en: "Focuses on accessible non-audio interaction rather than a standalone sensor demonstration.", ar: "يركز على التفاعل الميسر والتنبيه غير الصوتي بدلًا من كونه تجربة حساس منفردة." }],
      contribution: { en: "Concept-level record; define actual sensing, alert, and prototype status before presenting it as an implemented device.", ar: "سجل للمشروع على مستوى الفكرة؛ يجب تحديد الاستشعار ووسيلة التنبيه وحالة النموذج قبل عرضه كجهاز منفذ." },
      recordStatus: "concept-details-to-confirm",
      featured: false,
      badge: "Assistive Technology"
    },
  ],

  skills: {
    embedded: {
      categoryName: { en: "Embedded Systems & Firmware", ar: "الأنظمة المدمجة والبرمجيات الدقيقة" },
      icon: "cpu",
      items: [
        { name: "ESP32 / ESP32-S3 (Dual-Core, WiFi, BLE, FreeRTOS)", level: "Advanced" },
        { name: "Arduino Architecture & Microchip AVR", level: "Advanced" },
        { name: "Embedded C / C++ & Register Manipulation", level: "Advanced" },
        { name: "Communication Protocols (I²C, SPI, UART, I²S)", level: "Advanced" },
        { name: "NFC / RFID Contactless Identification", level: "Proficient" },
        { name: "Sensor Signal Acquisition & Conditioning", level: "Advanced" },
        { name: "Real-Time Telemetry & IoT Protocols", level: "Advanced" }
      ]
    },
    electronics: {
      categoryName: { en: "Electronics & Hardware Design", ar: "الإلكترونيات وتصميم العتاد" },
      icon: "zap",
      items: [
        { name: "Analog & Digital Circuit Design", level: "Advanced" },
        { name: "Power MOSFET Switching & Gate Drivers", level: "Advanced" },
        { name: "Relay Drivers & Galvanic Isolation", level: "Advanced" },
        { name: "H-Bridge Motor Control & PWM Regulation", level: "Advanced" },
        { name: "Sensors & Measurement Electronics (Load Cells, BIA, IMU)", level: "Advanced" },
        { name: "Hardware Prototyping & Lab Troubleshooting", level: "Advanced" }
      ]
    },
    pcb: {
      categoryName: { en: "PCB Design & Manufacturing", ar: "تصميم الدوائر المطبوعة (PCB)" },
      icon: "layers",
      items: [
        { name: "Altium Designer (Schematic Capture & PCB Layout)", level: "Proficient" },
        { name: "Multi-Layer Routing & Trace Clearance", level: "Proficient" },
        { name: "Power Planes, Ground Pour & Decoupling", level: "Proficient" },
        { name: "Design Rules Checking (DRC) & Signal Integrity", level: "Proficient" },
        { name: "Gerber & Drill File Export for Fabrication", level: "Proficient" },
        { name: "Component Footprints & Bill of Materials (BOM)", level: "Proficient" }
      ]
    },
    microprocessors: {
      categoryName: { en: "Microprocessors & Low-Level", ar: "المعالجات الدقيقة ولغة التجميع" },
      icon: "terminal",
      items: [
        { name: "Intel 8085 Microprocessor Architecture", level: "Advanced" },
        { name: "8085 Assembly Language Programming", level: "Advanced" },
        { name: "Memory & I/O Address Decoding", level: "Advanced" },
        { name: "Instruction Sets (Data Transfer, Branching, Logic, Arithmetic)", level: "Advanced" },
        { name: "Hardware Interrupts & Flag Register Manipulation", level: "Advanced" }
      ]
    },
    controlSystems: {
      categoryName: { en: "Control Systems & Robotics", ar: "نظم التحكم والروبوتكس" },
      icon: "activity",
      items: [
        { name: "Transfer Functions & Block Diagram Reduction", level: "Advanced" },
        { name: "Open-Loop & Closed-Loop Control Analysis", level: "Advanced" },
        { name: "First-Order & Second-Order Transient Response", level: "Advanced" },
        { name: "Routh-Hurwitz Stability Criterion & Steady-State Error", level: "Advanced" },
        { name: "Mobile Robotics & Sensor Integration", level: "Advanced" },
        { name: "MATLAB Basics & Engineering Computation", level: "Proficient" }
      ]
    },
    scientific: {
      categoryName: { en: "Mathematical & Scientific Foundations", ar: "الأسس الرياضية والعلمية" },
      icon: "compass",
      items: [
        { name: "Differential & Integral Calculus", level: "Expert / Instructor" },
        { name: "Differential Equations (ODEs)", level: "Expert / Instructor" },
        { name: "Laplace & Inverse Laplace Transforms", level: "Expert / Instructor" },
        { name: "Fourier Series & Harmonic Analysis", level: "Expert / Instructor" },
        { name: "Engineering Statistics, Correlation & Linear Regression", level: "Expert / Instructor" },
        { name: "Classical Physics (Statics, Kinematics, Dynamics, Vectors)", level: "Expert / Instructor" }
      ]
    },
    fabrication: {
      categoryName: { en: "Digital Fabrication & Prototyping", ar: "التصنيع الرقمي والنماذج الأولية" },
      icon: "layers",
      items: [
        { name: "FDM 3D Printing — limited practical exposure", level: "Basic Exposure" },
        { name: "3D-Printed Enclosure & Part Design Concepts", level: "Working Knowledge" },
        { name: "CO₂ Laser — vector preparation, materials and safety fundamentals", level: "Learning" },
        { name: "CNC Milling — CAD/CAM and toolpath fundamentals", level: "Learning" },
        { name: "Prototype Assembly, Fit Checks & Iterative Debugging", level: "Applied" },
        { name: "PCB Outputs: Gerber, Drill Files & BOM", level: "Proficient" }
      ]
    },
    training: {
      categoryName: { en: "Technical Training & Lab Practice", ar: "التدريب التقني وممارسات المعمل" },
      icon: "book-open",
      items: [
        { name: "Arduino & ESP32 Instruction", level: "Applied" },
        { name: "Robotics & Embedded Project-Based Learning", level: "Applied" },
        { name: "Technical Workshop Planning & Delivery", level: "Applied" },
        { name: "Project Mentoring & Hardware/Firmware Debugging", level: "Applied" },
        { name: "Technical Documentation & Demonstration", level: "Applied" },
        { name: "Lab Safety, Equipment SOPs & Inventory Control", level: "Knowledge / To Validate" }
      ]
    }
  },

  malazAcademy: {
    channel: "@MaLaZ00",
    name: "ملاذ — Malaz Academy",
    subscriberCount: "1.81K+",
    videoCount: "262",
    startDate: "10 Dec 2020",
    description: {
      en: "A comprehensive academic and technical video library founded in 2020, delivering 262 thorough lectures on university mathematics, microprocessors assembly, electrical circuit analysis, control theory, and physics.",
      ar: "مكتبة أكاديمية وتقنية شاملة انطلقت في ديسمبر 2020، تضم 262 محاضرة مصورة ومفصلة في الرياضيات الجامعية المتقدمة، لغة التجميع لمعالجات Intel 8085، نظريات الدوائر والتحكم، والفيزياء الهندسية."
    },
    categories: [
      {
        id: "math",
        name: { en: "Higher Mathematics", ar: "الرياضيات الجامعية المتقدمة" },
        topics: [
          "Differential Calculus & Limits",
          "Integral Calculus & Partial Fractions",
          "Ordinary Differential Equations (ODEs)",
          "Laplace & Inverse Laplace Transforms",
          "Fourier Series Expansion",
          "Gamma & Beta Special Functions",
          "Vector Algebra & Coordinate Systems"
        ]
      },
      {
        id: "microprocessors",
        name: { en: "Microprocessors & Assembly", ar: "المعالجات الدقيقة ولغة التجميع" },
        topics: [
          "Intel 8085 CPU Internal Architecture",
          "Assembly Instructions: MOV, MVI, LXI, LDA, STA",
          "Arithmetic Operations: ADD, ADC, SUB, SBB, DCR, INR",
          "Jump & Branching Logic: JMP, JZ, JNZ, JC, JNC",
          "Microprocessor Memory & I/O Address Space"
        ]
      },
      {
        id: "circuits-control",
        name: { en: "Circuits & Control Systems", ar: "الدوائر ونظم التحكم" },
        topics: [
          "Kirchhoff's Laws & Resistor Networks",
          "Thevenin, Norton & Superposition Theorems",
          "AC Circuits & RLC Resonance",
          "Transfer Functions & Block Diagram Algebra",
          "First/Second-Order Transient Response",
          "Routh-Hurwitz Stability Criterion"
        ]
      },
      {
        id: "statistics-physics",
        name: { en: "Statistics, Physics & MATLAB", ar: "الإحصاء والفيزياء وماتلاب" },
        topics: [
          "Descriptive Statistics & Central Tendency",
          "Measures of Dispersion, Skewness & Kurtosis",
          "Linear Regression & Pearson Correlation",
          "Statics, Dynamics & Center of Gravity",
          "MATLAB Practical Simulations"
        ]
      }
    ]
  },

  tronicshub: {
    name: "TronicsHub",
    founded: "October 2024",
    role: { en: "Founder & Lead Hardware Developer", ar: "المؤسس ومطور العتاد الإلكتروني" },
    location: "Sohag, Egypt",
    overview: {
      en: "TronicsHub is a technology and embedded hardware development initiative founded by Abdelrahman Fathi. It provides custom embedded hardware prototyping, electronic product development, graduation project engineering support, and practical technical training.",
      ar: "ترونكس هب (TronicsHub) هي مبادرة هندسية تقنية متخصصة أسسها عبدالرحمن فتحي لتصميم وتطوير النماذج الأولية للأجهزة الإلكترونية، وتصنيع حلول الأنظمة المدمجة، وتقديم الدعم الفني لمشاريع التخرج، والتدريب العملي المتخصص."
    },
    services: [
      {
        title: { en: "Custom Embedded Device Prototyping", ar: "تطوير النماذج الأولية للأجهزة المدمجة" },
        desc: {
          en: "From functional concept to working hardware: component selection, circuit design, firmware programming, and full system integration.",
          ar: "تحويل الأفكار إلى أجهزة حقيقية تعمل: اختيار المكونات، تصميم الدوائر، برمجة الفيرموير، وتكامل النظام."
        },
        icon: "cpu"
      },
      {
        title: { en: "PCB Layout & Fabrication Preparation", ar: "تصميم الدوائر المطبوعة وتجهيز التصنيع" },
        desc: {
          en: "Professional schematic capture, multi-layer routing, ground planes, and production-ready Gerber packages using Altium Designer.",
          ar: "رسم المخططات وتوزيع المسارات متعددة الطبقات وإعداد ملفات الجيربر الجاهزة للإنتاج عبر Altium Designer."
        },
        icon: "layers"
      },
      {
        title: { en: "Graduation Project Incubation & Mentoring", ar: "حضانة ودعم مشاريع التخرج الهندسية" },
        desc: {
          en: "Guiding engineering students through system architecture, hardware debugging, firmware development, and presentation prep.",
          ar: "مرافقة الطلاب في بناء المعمارية الهندسية للمشاريع، تصحيح أخطاء العتاد، كتابة الكود وتجهيز العرض الفني."
        },
        icon: "award"
      },
      {
        title: { en: "Hands-On Technical Training Programs", ar: "برامج التدريب التقني التخصصي" },
        desc: {
          en: "Interactive online and in-person courses in Arduino, Robotics, Microprocessors, and Applied University Mathematics.",
          ar: "دورات تدريبية حضورية وعبر الإنترنت في الأردوينو، الروبوتات، المعالجات الدقيقة، والرياضيات التطبيقية."
        },
        icon: "book-open"
      }
    ]
  },

  cvData: {
    roles: [
      { id: "embedded", title: { en: "Embedded Systems & IoT", ar: "الأنظمة المدمجة وإنترنت الأشياء" } },
      { id: "pcb", title: { en: "Electronics & PCB Design", ar: "الإلكترونيات وتصميم الـ PCB" } },
      { id: "trainer", title: { en: "Technical Trainer & Educator", ar: "التدريب التقني والتعليم" } },
      { id: "fablab", title: { en: "Fab Lab Manager / Technical Supervisor", ar: "مدير معمل تصنيع رقمي / مشرف تقني" } },
      { id: "master", title: { en: "Comprehensive Master CV", ar: "السيرة المهنية الشاملة (Master CV)" } }
    ]
  }
};


/* Project-linked interface map. Keep conservative and update only with implementation evidence. */
const PROJECT_PROTOCOLS = {
  "optinutri": ["ADC", "GPIO", "Wi-Fi", "HTTP / REST API", "Webhooks"],
  "ai-robot": ["I²S", "Wi-Fi", "GPIO", "PWM"],
  "sign-glove": ["ADC", "I²C", "GPIO"],
  "firefighting-robot": ["GPIO", "PWM"],
  "fingerprint-attendance": ["UART", "I²C", "GPIO"],
  "nfc-attendance": ["SPI", "NFC / RFID", "ISO/IEC 14443-A"],
  "desalination-monitor": ["ADC", "SPI", "MicroSD", "FAT32"],
  "smart-home": ["Wi-Fi", "GPIO", "PWM", "HTTP / REST"],
  "solar-dryer": ["GPIO", "PWM", "1-Wire (DS18B20)"],
  "voice-wheelchair": ["GPIO", "PWM", "UART"],
  "esp32-robot-car": ["Bluetooth Serial", "GPIO", "PWM", "Ultrasonic Echo Timing"],
  "robotic-arm-pca9685": ["I²C", "PWM"],
  "smart-medical-watch": ["I²C", "SPI", "GPIO", "PWM"],
  "pet-filament-machine": ["GPIO", "ADC / Sensor Input", "PWM"],
  "raspberry-pi-face-attendance": ["LAN", "TCP/IP"],
  "smart-deaf-wearable": []
};
PORTFOLIO_DATA.projects.forEach(project => {
  if (!project.protocols) project.protocols = PROJECT_PROTOCOLS[project.id] || [];
});
