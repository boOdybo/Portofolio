# Abdelrahman Fathi — Electronics & Embedded Systems Portfolio

**Engineering work samples · bilingual portfolio · interactive CV**

A static web portfolio that brings together technical project records, skill areas and teaching experience in English and Arabic. The portfolio application is built with HTML, CSS and JavaScript; the project descriptions are portfolio records, not standalone proof of tested hardware.

[**Open the portfolio →**](https://boodybo.github.io/Portofolio/) · [GitHub profile](https://github.com/boOdybo) · [LinkedIn](https://linkedin.com/in/abdelrahman-fathi3010/)

> **Original edition:** 10 project records. For the expanded project gallery and ATS-oriented text CV, use the [ATS-focused edition](https://github.com/boOdybo/Portofolio-ATS).

## Selected source-code projects

These separate repositories contain inspectable firmware and project-specific documentation. Their READMEs distinguish compiled firmware, browser simulations and unverified bench/hardware operation.

| Project | What to inspect |
| --- | --- |
| [Smart Irrigation](https://github.com/boOdybo/esp32-smart-irrigation) | Sensor fusion, configuration, pump-control states and browser simulation. |
| [Pico 2 Hearing Assist](https://github.com/boOdybo/pico2-hearing-assist-firmware) | I2S audio, filtering, serial link and SD firmware module. |
| [Camera Rover](https://github.com/boOdybo/esp32-camera-rover) | Camera-enabled embedded controller and offline dashboard preview. |
| [Multi-Sensor Logger](https://github.com/boOdybo/esp32-multi-sensor-logger) | Addressed sensor acquisition, local dashboard and CSV logging. |
| [Hand Rehabilitation Glove](https://github.com/boOdybo/esp32-hand-rehab-glove) | Sensor assessment and bench motion-control prototype. |
| [Smart Water Tank](https://github.com/boOdybo/esp32-smart-water-tank) | Ultrasonic level validation, relay and indicator control. |
| [AURA Health](https://github.com/boOdybo/esp32-aura-health-prototype) | TFT display and sensor integration research prototype. |

## Portfolio application

- Language switching with Arabic RTL layout.
- Filterable project gallery and technical detail views.
- An interactive CV workstation with role selection, plain-text copying and print support.
- Light/dark theme switching and a canvas signal visualization. The virtual oscilloscope is an illustrative interface, not live instrumentation.
- Static front-end architecture without a required server-side application.

## Architecture

| File | Responsibility |
| --- | --- |
| [`index.html`](index.html) | Application shell and sections |
| [`js/data.js`](js/data.js) | Structured portfolio and project records |
| [`js/app.js`](js/app.js) | Interface rendering, filters, events, detail views |
| [`js/i18n.js`](js/i18n.js) | Language and translation management |
| [`js/cv-engine.js`](js/cv-engine.js) | Role-oriented CV rendering and text copying |
| [`js/oscilloscope.js`](js/oscilloscope.js) | Illustrative canvas signal display |
| [`css/`](css/) | Theme, components and RTL styles |

## Run locally

```bash
git clone https://github.com/boOdybo/Portofolio.git
cd Portofolio
python -m http.server 8000
```

Open `http://localhost:8000` in a modern browser. You can also open `index.html` directly. Keep the CSS and JavaScript folders adjacent to the entry page.

## Extend the portfolio

- Add a project record to the `projects` array of [`js/data.js`](js/data.js). Use its existing bilingual title, category, summary, architecture, specifications and highlights structure.
- Add or update translations in [`js/i18n.js`](js/i18n.js).
- Review CV output, mobile layout, both languages and print preview before publication.
- Distinguish prototypes, research concepts, educational presentations and independently verified outcomes. Link to source or a demonstration wherever available.

## Related work

- [ATS-focused portfolio edition](https://github.com/boOdybo/Portofolio-ATS)
- [Training and AI tools portfolio](https://github.com/boOdybo/Training_portofolio)
- [GET HIRED — complete interactive module index](https://boodybo.github.io/get-hired-module-06-my-digital-presence/modules.html)
- [Malaz educational channel](https://youtube.com/@MaLaZ00)

The two engineering portfolio editions are independent working copies. Preserve source and media attribution, and verify permission for any client or team materials before further use.
