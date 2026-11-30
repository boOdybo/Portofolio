# Abdelrahman Fathi Abodaif — Technical Portfolio

**Embedded Systems • Electronics • IoT • Robotics • Prototyping • Technical Training**

A bilingual (English / Arabic) portfolio and interactive ATS CV workstation. The site preserves the original Electric Sapphire & Aurora visual identity, Bento layout, animated signal HUD, dark/light themes, and vanilla HTML/CSS/JavaScript architecture.

**Live site:** https://boOdybo.github.io/Portofolio/  
**Repository:** https://github.com/boOdybo/Portofolio

---

## Professional Focus

Electronics and embedded-systems developer with a Bachelor's degree in Industrial Education — Electrical Technology (Electronics Division), founder of TronicsHub, and technical educator. The portfolio focuses on practical system integration: microcontrollers, sensors, actuators, firmware, communication interfaces, PCB design, robotics, prototype development, and technical instruction.

The Fab Lab-oriented presentation emphasizes transferable capabilities and a transparent digital-fabrication learning path. It does **not** claim professional machine-operation experience with CO₂ laser cutters or CNC mills. Practical exposure to FDM 3D printing is limited and requires further documented builds.

## Portfolio Features

- Bilingual English / Arabic interface with RTL layout.
- Dark and light themes.
- Animated Canvas signal HUD illustrating UART, I²C, SPI, PWM, and analog waveforms.
- Project explorer with domain filters and architecture deep dives.
- Project-specific hardware, interfaces, and contribution/evidence notes where available.
- Technical skills matrix grouped by domain.
- Protocol and interface overview.
- Digital fabrication readiness section distinguishing limited exposure from skills still being learned.
- Malaz Academy and TronicsHub sections.
- Interactive multi-role ATS CV, including a Fab Lab Manager / Technical Supervisor view.
- Print-to-PDF and plaintext CV export.

## Project Inventory

The web portfolio contains 16 project records:

| Domain | Projects |
|---|---|
| Embedded Systems & IoT | OptiNutri Scale, Desalination Monitoring, Smart Home Automation, Smart Medical Watch |
| Robotics & Automation | AI Mobile Robot, Firefighting Robot, Smart Wheelchair, ESP32 Robot Car, Servo Robotic Arm |
| Assistive & Biometric Systems | Sign Language Glove, Fingerprint Attendance, NFC Attendance, Raspberry Pi Face Attendance, Smart Deaf Wearable |
| Renewable Energy & Control | Hybrid Solar Fruit Dryer |
| Digital Fabrication | PET Filament Maker |

A project record is not automatically a claim that the project is a finished commercial product. Items with incomplete implementation evidence are described conservatively. Before external submission, update each record with its actual status, personal contribution, photographs, source code, PCB/CAD files, and test evidence.

## Communication & Interfaces

The portfolio references these interfaces where relevant to the described project scope:

- **Peripheral buses:** I²C, SPI, UART, I²S.
- **Hardware interfaces:** GPIO, ADC, PWM.
- **Wireless / network:** Wi-Fi, Bluetooth, LAN / TCP-IP, HTTP / REST and Webhooks where implementation is confirmed.
- **Identification / storage:** NFC / RFID and ISO/IEC 14443 Type A; MicroSD. FAT32 is a file system, not a communication protocol.

Do not add MQTT, CAN, Modbus, RS-485, or other protocols to a skills claim unless supported by a real implementation and evidence.

## Digital Fabrication Positioning

The portfolio describes the current level accurately:

- **FDM 3D printing:** limited practical exposure; more machine practice and documented samples needed.
- **CO₂ laser cutting:** learning path; supervised machine training and safety qualification required.
- **CNC milling:** learning path; CAD/CAM, workholding, tooling, toolpaths, and supervised operation required.
- **PCB design outputs:** Altium Designer, schematic capture, PCB layout, DRC, Gerber, drill, and BOM are presented separately from CNC machining.

Machine operation must follow the specific lab's SOPs, material restrictions, extraction requirements, PPE, and supervision rules. PVC and other chlorine-containing materials must never be processed on a laser cutter.

## Repository Structure

```
Portofolio/
├── index.html
├── css/
│   ├── main.css
│   ├── components.css
│   └── rtl.css
├── js/
│   ├── data.js
│   ├── i18n.js
│   ├── oscilloscope.js
│   ├── cv-engine.js
│   └── app.js
├── docs/
│   └── FAB_LAB_PORTFOLIO_CONTENT_SPEC.md
└── README.md
```

## Local Development

No build step or package manager is required.

```bash
git clone https://github.com/boOdybo/Portofolio.git
cd Portofolio
python -m http.server 3000
```

Open http://localhost:3000.

## Content Maintenance Checklist

Before publishing or using a project in an application:

1. Confirm whether it is completed, a working prototype, in progress, or concept-only.
2. Distinguish personal implementation from team contribution, supervision, and mentoring.
3. Add actual controller, sensors, actuators, power stage, communication interfaces, and software.
4. Add project photographs, wiring/PCB/CAD files, code links, and test results.
5. Only claim a fabrication process if that process was actually used.
6. Avoid medical-grade, industrial-grade, real-time, certified, or performance claims without corresponding validation.

## Contact

- **Location:** Sohag, Egypt
- **Email:** abdelrahman.fathi.abodaif@gmail.com
- **LinkedIn:** https://linkedin.com/in/abdelrahman-fathi3010/
- **GitHub:** https://github.com/boOdybo
- **YouTube:** https://youtube.com/@MaLaZ00
- **TronicsHub:** https://wa.me/201067572993
