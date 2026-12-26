# InfraCore Civil — Website Template

A responsive, zero-dependency HTML5/CSS3/JS website template tailored for civil engineering firms, architects, industrial contractors, and drone survey providers.

## Included Sections & Features
- **Hero Section** with engineering metrics and call-to-action buttons
- **6 Civil Service Cards:** 2D Designs, 3D Designs & BIM, Factory Setup & Civil Work, Site Mapping & Master Planning, Drone Mapping Service, and Site Videography
- **Sample Demo Projects** with interactive category filters (`All`, `2D/3D Designs`, `Factory Setup`, `Drone & Mapping`, `Site Videography`) and clickable detail modals
- **Factory Setup Workflow** (4-phase industrial civil execution timeline)
- **Drone Mapping & Site Videography Switcher** highlighting deliverables
- **Quote Request Form** with client-side validation and confirmation banner
- **Offline-Ready SVG Illustrations** in `assets/images/` (no external image links required)

## Folder Structure
```text
civil-services-website-template/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       ├── hero-blueprint.svg
│       ├── project-2d-cad.svg
│       ├── project-3d-villa.svg
│       ├── project-factory.svg
│       ├── project-drone-map.svg
│       ├── project-videography.svg
│       └── project-commercial.svg
└── README.md
```

## How to Use & Customize
1. Unzip the archive and double-click `index.html` to preview in any web browser.
2. Replace `InfraCore Civil`, contact details, and phone/email placeholders inside `index.html`.
3. Update brand colors inside `:root` at the top of `css/styles.css`.
4. Swap SVG files in `assets/images/` with your own real project photos, 3D renders, drone maps, or video thumbnails.
5. Edit `projectDetails` in `js/main.js` to customize your modal descriptions and deliverables.
6. Connect `#quoteForm` in `js/main.js` to your backend endpoint, Formspree, or EmailJS to receive live inquiries.
