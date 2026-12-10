# Redesigned Yale School of Art Website
 
> **Student Project for CMSC 3: Introduction to Web Design.** This website is not affiliated with or endorsed by Yale University or the Yale School of Art.
 
A redesigned Yale School of Art website that makes the school's information easier to find, read, and use. It is a responsive, accessible, multilingual static site built with HTML, CSS, and vanilla JavaScript.
 
**Live Site:** https://yale-art-redesign.web.app
 
## Why This Project
 
The Yale School of Art serves applicants, students, faculty, alumni, donors, and visitors, and its information is spread across many sections. Visitors also read differently, speak different languages, and live in different time zones. This redesign brings the content into one consistent 20-page site with shared navigation, search, filters, and personalization settings.
 
## Features
 
- **Shared Navigation:** the same header, footer, and mobile menu on every page, with the current page highlighted and a "Skip to main content" link for keyboard users.
- **About:** Overview, Mission, and a History timeline with sticky era navigation.
- **Programs:** four MFA program pages (Graphic Design, Painting & Printmaking, Photography, and Sculpture) plus Undergraduate & Summer Programs, with collapsible requirement sections, photo galleries, and an Inspect lightbox.
- **Apply:** a sectioned application guide with sticky navigation and filters.
- **Faculty Directory:** tiered listings with live search.
- **Facilities:** open, closed, or hours-vary status calculated from each facility's hours in New Haven time (Eastern Time).
- **Calendar and News:** month grid, agenda, filters, and consistently formatted dates.
- **Visit, Contact, Resources, Support, and Newsletter:** filters, a searchable contact directory, collapsible resource lists, and a sign-up form with in-browser validation.
- **Site-Wide Search:** ranked, accent-insensitive search across about 400 entries (sections, people, events, news, hotels, and offices).
- **Settings and Preferences:** text size, light or dark theme, blue or orange accent (the school crest changes with the accent), high contrast, underlined links, reduced motion, notifications, and language. Choices are saved in the browser and applied on every page.
- **Multilingual Support:** English, Spanish, French, and Chinese through Google Translate, with an automatic starting language based on the visitor's country.
- **Responsive and Accessible Design:** flexible layouts for desktop, tablet, and phone, relative text sizes, logical heading order, alternative text, and meta descriptions. The design aims for WCAG 2.2 Level AA.
 
## Technology Stack
 
| Category | Technologies |
|---|---|
| Core | HTML5, CSS3 (custom properties, Grid, Flexbox, media and container queries), vanilla JavaScript (no frameworks or libraries) |
| Browser features | Web Storage API, `Intl.DateTimeFormat`, Fetch API, `matchMedia()` |
| Design | Figma, Google Fonts (Inter and Newsreader) |
| External services | Google Translate, ipapi (ipapi.co), IPWHOIS.io (ipwho.is) |
| AI-assisted development | Google Gemini, GitHub Copilot (Copilot Fusion), Claude |
| Tooling and hosting | Visual Studio Code, Git, GitHub, Firebase Hosting |
 
## Project Structure
 
```
.
├── html/      # 20 pages (index.html is the Overview page)
├── css/       # style.css (global) plus page-specific stylesheets
├── js/        # script.js (global) plus page-specific scripts
└── assets/    # images and logos
```
 
- `css/style.css` and `js/script.js` hold the global styles and behavior: themes, settings, navigation, search, and language handling.
- Other CSS and JS files belong to specific pages, for example `programs.css` and `programs.js`.
 
## Run Locally
 
Serve the project folder with any static server. Opening the files directly (`file://`) can break saved settings and translation.
 
```bash
# from the project root
python -m http.server 8000
```
 
Then open `http://localhost:8000/html/index.html`.
 
## Deployment
 
The site is static, so it is hosted on Firebase Hosting.
 
```bash
npm install -g firebase-tools
firebase login
firebase deploy
```
 
## Privacy Note
 
To choose a starting language, the site sends the visitor's IP address to ipapi.co, and to ipwho.is if the first service is unavailable. Visitors can choose their language manually in Settings, which turns off the automatic detection. Display and language preferences are stored only in the visitor's browser.
 
## Limitations
 
- The newsletter form validates input in the browser but does not send data to a mailing service.
- Calendar events, news, faculty, and facility information are stored in the site's code and do not update automatically.
 
## Credits and Content
 
- Text, photographs, and logos come from the Yale School of Art website (https://art.yale.edu) and remain the property of their respective owners. They are used here for educational purposes only.
- Yale School of Art and Yale University are the property of Yale University.
 
## License
 
No open-source license has been applied to this repository yet. Content, images, and logos remain the property of their respective owners.
 
## Authors
 
Justine Abisha B. Ong, 1st Year, Bachelor of Science in Computer Science, for CMSC 3: Introduction to Web Design.
 
