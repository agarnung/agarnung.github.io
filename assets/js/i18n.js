/* Simple i18n for static UI texts (ES/EN). Post content is not translated. */
(function () {
  const LANG_KEY = "lang";
  const DEFAULT_LANG = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
  const SUPPORTED = ["en", "es"];

  const translations = {
    en: {
      // Navbar
      "nav.About": "About",
      "nav.Blog": "Blog",
      "nav.Demos": "Demos",
      "nav.Projects": "Projects",
      "nav.Publications": "Publications",
      "nav.Music": "Music",
      "nav.lang_toggle_title": "Switch language",
      "common.copied": "Copied",

      // Landing
      "landing.welcome": "Hi! Welcome to my website",
      "landing.intro_html":
        "I am Alejandro, <span id=\"age\"></span> years old. Here, you can take a look at my (personal) <a href=\"/projects\">projects</a> (I have selected several that are available on my GitHub profile), <a href=\"/blog\">blog</a> (where I document and share insights about computer vision, image processing, math, geometry and engineering, among other topics), <a href=\"/publications\">publications</a> (a mix of informal, formal, and quasi-formal documents I find valuable for anyone interested in my fields), and, if you'd like to know more about me, <a href=\"/about\">additional information</a>.",
      "landing.freetime": "Free time?,",
      "landing.play_game": "play a game!",

      // About
      "about.title": "About Me",
      "about.hi_html": "Hi, I am <strong>{name}</strong> 🌐,",
      "about.description":
        "My interests focus on the research and development of analytical techniques and machine learning for computer vision and image processing to continuously improve a variety of applications, with an emphasis on cutting-edge systems and processes that involve object inspection and measurement algorithms, particularly in digital images and 3D point clouds. Additionally, I am deeply interested in large language models (LLMs), multimodal models (VLMs), generative and diffusion models, and their deployment across diverse real-world applications.",
      "about.resume_es": "Download Resume (ES)",
      "about.resume_en": "Download Resume (EN)",
      "about.programming_skills": "Programming Skills",
      "about.other_skills": "Other Skills",
      "about.professional_experience": "Professional experience",

      // Contact
      "contact.title": "Contact",
      "contact.name_placeholder": "Name / Subject",
      "contact.email_placeholder": "Email",
      "contact.message_placeholder": "Message",
      "contact.send": "Send",

      // Publications
      "pub.papers": "Papers",
      "pub.papers_desc": "Some journal publications during research time.",
      "pub.preprints": "Preprints",
      "pub.preprints_desc":
        "Eventually, I research a few exciting topics in image processing and computer vision.",
      "pub.works": "Works",
      "pub.works_desc": "My academic finals projects, published openly.",
      "pub.other": "other",
      "pub.other_desc": "A few write-ups and more informal, short-format essays.",
      "pub.link_paper": "Link to paper",
      "pub.link_preprint": "Link to preprint",
      "pub.link_work": "Link to work",
      "pub.link_pdf": "Link to PDF",
      "pub.abstract": "Abstract:",
      "pub.description": "Description:",

      // Music
      "music.collection": "Collection of my non-professional musical experimentation.",

      // Blog
      "blog.search_placeholder": "Search posts...",
      "blog.calendar_title": "See blog calendar",
      "blog.tags_title": "See blog tags",
      "blog.no_results": "No results found",
      "blog.cols_label": "Columns",

      // Footer
      "footer.license_html":
        "&copy; {year} (and <i class=\"fas fa-code\"></i> by) <strong>{name}</strong>. Under the <a href=\"https://github.com/agarnung/agarnung.github.io/blob/main/LICENSE\" target=\"_blank\">MIT License</a>.",
      "footer.notice": "Legal notice",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "footer.license": "License",
      "footer.mit": "MIT",
      "footer.feed": "Subscribe to the feed",
      "footer.feed_desc": "and get new notes.",
      "blog.columns": "Columns",
      "blog.badges": "Tags",
      "blog.all": "all",
      "blog.subscribe_feed": "Subscribe to the feed",
      "blog.subscribe_feed_desc": "and get new notes.",
      "toc.title": "In this article",
      "toc.side": "Switch side",

      // Design: landing
      "landing.loc": "Gijón, ES",
      "landing.kicker": "Software Developer | AI & Data Analytics Engineer | 3D Computer Vision PhD | Computer Sciences Researcher | LLM & GenAI | Musician",
      "landing.lead_html": "Industrial engineer (computer science, electronics and automation) specialised in <strong>computer vision</strong>. I work in <strong>industrial AI</strong>, 2D/3D inspection and metrology, and <strong>deep learning</strong>. I do full-stack development, predictive maintenance, <strong>generative and multimodal models</strong>, <strong>LLM agents</strong>, <strong>RAGs and NLP</strong>, <strong>optimisation and data analysis</strong>.",
      "landing.lead2_html": "My PhD research focuses on <strong>3D point-cloud filtering</strong> through <strong>PDEs, variational methods, fractional calculus and graph neural networks</strong>. I combine <strong>applied research</strong>, <strong>scientific publications</strong> and <strong>personal and open-source projects</strong>.",
      "landing.cta_projects": "See projects →",
      "landing.cta_pubs": "Publications",
      "landing.cta_contact": "Let's talk",
      "landing.stat_pubs": "Publications",
      "landing.stat_stars": "GitHub stars",
      "landing.stat_phd": "UniOvi",
      "landing.stat_phd_label": "PhD student",
      "landing.stat_curiosity": "Curiosity",
      "landing.idcard_phd": "PhD student · UniOvi",
      "landing.idcard_loc": "📍 Gijón, Asturias · ES",
      "landing.work_title": "Selected work",
      "landing.work_link": "A sample; see all projects ↗",
      "landing.research_title": "Recent research",
      "landing.research_sub": "Peer-reviewed papers and preprints",
      "landing.refresh_projects": "Refresh projects",
      "landing.marquee_html": "<i>◆</i> 3D metrology <i>◆</i> deep learning <i>◆</i> PDEs <i>◆</i> point clouds <i>◆</i> computer vision <i>◆</i> optimisation <i>◆</i> edge AI <i>◆</i> 3D Gaussian Splatting <i>◆</i>",
      "greeting.morning": "Good morning",
      "greeting.afternoon": "Good afternoon",
      "greeting.evening": "Good evening",

      // Design: about
      "about.eyebrow": "About",
      "about.page_title": "Alejandro<br><span class="surname">Garnung Menéndez</span>",
      "about.present": "present",
      "about.send_message": "Send me a message",
      "about.role_title": "Computer vision & AI engineer",
      "about.role_sub": "Between industry and academia · Gijón, Asturias",
      "about.bio_p1": "Industrial engineer (computer science, electronics and automation) specialised in <strong>computer vision</strong>. I work in <strong>industrial AI</strong>, 2D/3D inspection and metrology, and <strong>deep learning</strong>. I do full-stack development, predictive maintenance, <strong>generative and multimodal models</strong>, <strong>LLM agents</strong>, <strong>RAGs and NLP</strong>, <strong>optimisation and data analysis</strong>.",
      "about.bio_p2": "My PhD research focuses on <strong>3D point-cloud filtering</strong> through <strong>PDEs, variational methods, fractional calculus and graph neural networks</strong>. I combine <strong>applied research</strong>, <strong>scientific publications</strong> and <strong>personal and open-source projects</strong>.",
      "about.stat_pubs": "Publications",
      "about.stat_stars": "GitHub stars",
      "about.stat_phd": "UniOvi",
      "about.experience": "Experience",
      "about.education": "Education",
      "about.skills": "Skills",
      "about.contact": "Contact",
      "about.cv_es": "CV (ES) ↗",
      "about.cv_en": "CV (EN) ↗",

      // Design: blog
      "blog.eyebrow": "Blog · {year}",
      "blog.title_html": "My personal blog",
      "blog.sub": "Things I document of very diverse nature, as a hobby, while I work and research on other things.",
      "blog.all_posts": "all",
      "blog.now": "Now",
      "blog.now_loc": "Gijón, Asturias",
      "blog.now_desc": "Vision and AI engineer. Writing about what I learn.",
      "blog.tags": "Tags",
      "blog.under_hood": "Under the hood",
      "blog.under_hood_desc": "This site is generated from Markdown: a .md file with front matter becomes this page, without touching HTML.",
      "blog.rss": "RSS",
      "blog.empty": "No notes match that filter.",
      "blog.reading_time": "{n} min read",
      "blog.featured": "Featured",
      "blog.min": "{n} min",
      "blog.read_article": "Read the article →",
      "blog.read": "Read →",

      // Design: projects
      "projects.eyebrow": "Projects",
      "projects.title_html": "Things I<br>build.",
      "projects.sub": "Open tools, visualisations and experiments. Everything lives on GitHub.",
      "projects.sub_html": "Open tools, visualisations and experiments. Everything lives on <a href=\"https://github.com/agarnung?tab=repositories\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
      "projects.all": "all",
      "projects.count": "{count} projects",

      // Design: publications
      "pub.eyebrow": "Publications",
      "pub.title_html": "Papers, preprints<br>and works.",
      "pub.sub": "A mix of formal and informal documents.",
      "pub.all": "all",
      "pub.paper": "paper",
      "pub.preprint": "preprint",
      "pub.work": "work",
      "pub.count": "{count} documents",
      "pub.abstract_label": "Abstract",
      "pub.sub_all": "A mix of formal and informal documents.",
      "pub.figure": "Figure ↗",
      "pub.bibtex": "BibTeX",

      // Design: music
      "music.eyebrow": "Music",
      "music.title_html": "Experimental<br>tracks.",
      "music.sub": "An amateur album of ambient, atmospheric, instrumental and post-rock sound. Each track has its video.",
      "music.youtube": "Watch on YouTube ↗",

      // Design: post
      "post.reading_time": "{n} min read",
      "post.prev": "← Previous",
      "post.next": "Next →",
      "post.back_blog": "Back to blog",
      "post.featured": "Featured",
      "post.min": "{n} min",
      "post.read_article": "Read the article →",
      "post.read": "Read →",

      // Design: subscribe
      "subscribe.heading": "Get an email with every new post",
      "subscribe.email_label": "Email address",
      "subscribe.placeholder": "Enter your email here",
      "subscribe.button": "Subscribe",
      "subscribe.feed": "Or subscribe to the RSS feed",
      "subscribe.powered": "Powered by follow.it",
      "subscribe.legal_html": "Controller: Alejandro Garnung Menéndez. Purpose: emailing you about new posts through follow.it, with your consent. You can unsubscribe from any email. More information in the <a href=\"/legal/privacidad/\">privacy policy</a>.",
      "legal.aviso-legal": "<h1>Legal notice</h1>\n<p><small>Last updated: 24 December 2026.</small></p>\n<p><strong>Owner.</strong> Alejandro Garnung Menéndez, Gijón, Asturias (Spain). Contact: <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>. Not registered in any commercial register.</p>\n<p><strong>Purpose.</strong> Personal, informative site about projects, publications, blog and music. It is not a commercial offer or professional advice.</p>\n<p><strong>Content and licence.</strong> Original content and code are distributed under the <a href=\"https://github.com/agarnung/agarnung.github.io/blob/main/LICENSE\">MIT licence</a>. Third-party trademarks and materials belong to their owners.</p>\n<p><strong>Use and links.</strong> Access is free. Unlawful use or use that damages the site is not allowed. External links are governed by their own terms; I do not control their content.</p>\n<p><strong>Liability and law.</strong> Information is provided “as is”, without warranties. Unless otherwise required by law, Spanish law and the courts of Gijón apply.</p>",
      "legal.privacidad": "<h1>Privacy and cookies</h1>\n<p><small>Last updated: 24 December 2026.</small></p>\n<p><strong>Controller.</strong> Alejandro Garnung Menéndez, Gijón, Asturias (Spain). Contact: <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>.</p>\n<p><strong>What data I process, why and on what basis.</strong></p>\n<ul>\n<li><strong>Visits.</strong> When any page loads, the host (GitHub Pages) and the assistant server (agente.agarnung.com, hosted on DigitalOcean, which serves the chat script) receive your IP address and technical request data (browser, page, date). Purpose: serving the site and keeping it secure. Basis: legitimate interest.</li>\n<li><strong>Email.</strong> If you write to me, I process your address and message to reply. Basis: legitimate interest in answering you.</li>\n<li><strong>Subscription.</strong> If you subscribe with the form, follow.it processes your email to notify you of new posts. Basis: your consent, which you can withdraw with the unsubscribe link in every email.</li>\n<li><strong>Comments.</strong> Comments use giscus and are stored as GitHub Discussions of the site repository, linked to your GitHub account. Basis: your consent when you comment. On posts with comments, the giscus script (giscus.app) loads with the page.</li>\n<li><strong>Assistant.</strong> Only if you open the chat, your browser downloads the model and its libraries from Hugging Face, jsDelivr and esm.run, and the avatar from GitHub (raw.githubusercontent.com). The model runs in your browser and stays in its cache.</li>\n<li><strong>Embedded content.</strong> Posts with videos load YouTube in privacy-enhanced mode (youtube-nocookie.com) when you reach the video. Posts with formulas load MathJax from cdn.mathjax.org (served by Cloudflare). Some pages and posts also load images, graphs or libraries hosted elsewhere (for example jsDelivr, Cloudflare cdnjs, Google, GitHub or Desmos), which receive your IP address when loaded.</li>\n</ul>\n<p><strong>Recipients and transfers.</strong> I do not sell or share your data. It is received by the providers above: GitHub (hosting and comments), follow.it (subscription), DigitalOcean (assistant server), Hugging Face, jsDelivr and esm.run (assistant), Google/YouTube (videos) and Cloudflare (MathJax). Several of them may process data in the USA under their own policies, which apply to what they receive.</p>\n<p><strong>Retention.</strong> Emails: as long as needed to handle your request; you can ask me to delete them. Subscription: until you unsubscribe. Comments: until you or I delete them. Assistant server logs: rotated by size (at most 5 files of 10 MB) and not used for analytics. Data kept by GitHub, follow.it and the other providers: under their own policies.</p>\n<p><strong>Cookies and local storage.</strong> I do not use my own cookies, advertising or analytics. I use local storage to remember theme, language, table-of-contents side, blog columns and tag count; if you open the assistant, the browser keeps the model in its cache. Fonts and icons are served from this site. YouTube, giscus/GitHub and follow.it may use their own cookies or storage when you play a video, comment or subscribe.</p>\n<p><strong>Rights.</strong> You may request access, rectification, erasure, objection, restriction and portability, and withdraw your consent, by writing to <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>. You may also complain to the <a href=\"https://www.aepd.es\">AEPD</a> (Spanish Data Protection Agency).</p>",
      "legal.terminos": "<h1>Terms of use</h1>\n<p><small>Last updated: 24 December 2026.</small></p>\n<p><strong>Acceptance.</strong> By using this site you accept these terms. If you do not agree, do not use it.</p>\n<p><strong>Permitted use.</strong> You may browse, read and link to the content. Unlawful use, unauthorised access attempts, malware, interference, impersonation and bulk scraping are not allowed.</p>\n<p><strong>Content and comments.</strong> Original content and code are governed by the <a href=\"/legal/licencia/\">licence</a>. Comments are managed with giscus and GitHub; each user is responsible for their content.</p>\n<p><strong>Warranties and liability.</strong> The site is provided “as is” and “as available”, without warranty of being error-free. To the extent permitted by law, I am not liable for damage arising from use of the site.</p>\n<p><strong>Law and contact.</strong> Spanish law and the courts of Gijón apply, unless another legal forum is mandatory. Contact: <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>.</p>",
      "legal.licencia": "<h1>Licence</h1>\n<p><small>Last updated: 24 December 2026.</small></p>\n<p><strong>Code.</strong> The source code is distributed under the <a href=\"https://github.com/agarnung/agarnung.github.io/blob/main/LICENSE\">MIT licence</a>. You may use, copy, modify, merge, publish, distribute, sublicense and sell copies, provided you include the copyright notice and licence text.</p>\n<p><strong>Original content.</strong> Unless otherwise stated, original texts and images are distributed under the same MIT licence. If you reuse content, credit the author and link to the source.</p>\n<p><strong>Third parties.</strong> Third-party images, trademarks, logos, fonts and videos belong to their owners and are governed by their own licences.</p>\n<p><strong>No warranty.</strong> Content is provided “as is”, without express or implied warranty. The author is not liable for damage arising from its use.</p>\n<p><strong>Contact.</strong> For other permissions or to remove content: <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>.</p>",
      "terminal.banner_html": "Terminal · open with <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd> or tap <b>&gt;_</b>"
    },
    es: {
      // Navbar
      "nav.About": "Sobre mí",
      "nav.Blog": "Blog",
      "nav.Demos": "Demos",
      "nav.Projects": "Proyectos",
      "nav.Publications": "Publicaciones",
      "nav.Music": "Música",
      "nav.lang_toggle_title": "Cambiar idioma",
      "common.copied": "Copiado",

      // Landing
      "landing.welcome": "¡Hola! Bienvenido a mi web",
      "landing.intro_html":
        "Soy Alejandro, tengo <span id=\"age\"></span> años. Aquí puedes echar un vistazo a mis <a href=\"/projects\">proyectos</a> personales (he seleccionado varios que están disponibles en mi perfil de GitHub), mi <a href=\"/blog\">blog</a> (donde documento y comparto contenido sobre visión por computador, procesamiento de imágenes, matemáticas, geometría e ingeniería, entre otros temas), mis <a href=\"/publications\">publicaciones</a> (una mezcla de documentos informales, formales y semi-formales que considero valiosos para cualquier interesado en mis áreas) y, si quieres saber más sobre mí, <a href=\"/about\">información adicional</a>.",
      "landing.freetime": "¿Tiempo libre?,",
      "landing.play_game": "¡juega un rato!",

      // About
      "about.title": "Sobre mí",
      "about.hi_html": "Hola, soy <strong>{name}</strong> 🌐,",
      "about.description":
        "Mis intereses se centran en la investigación y el desarrollo de técnicas analíticas y de aprendizaje automático para visión por computador y procesamiento de imágenes, con el objetivo de mejorar de forma continua una gran variedad de aplicaciones, haciendo hincapié en sistemas y procesos de vanguardia que implican algoritmos de inspección y medida de objetos, especialmente en imágenes digitales y nubes de puntos 3D. Además, me interesan profundamente los grandes modelos de lenguaje (LLMs), los modelos multimodales (VLMs), los modelos generativos y de difusión, y su despliegue en diversas aplicaciones reales.",
      "about.resume_es": "Descargar CV (ES)",
      "about.resume_en": "Descargar CV (EN)",
      "about.programming_skills": "Habilidades de programación",
      "about.other_skills": "Otras habilidades",
      "about.professional_experience": "Experiencia profesional",

      // Contact
      "contact.title": "Contacto",
      "contact.name_placeholder": "Nombre / Asunto",
      "contact.email_placeholder": "Correo electrónico",
      "contact.message_placeholder": "Mensaje",
      "contact.send": "Enviar",

      // Publications
      "pub.papers": "Artículos",
      "pub.papers_desc": "Algunas publicaciones en revistas durante mi etapa investigadora.",
      "pub.preprints": "Preprints",
      "pub.preprints_desc":
        "De vez en cuando investigo algunos temas interesantes en procesamiento de imágenes y visión por computador.",
      "pub.works": "Trabajos",
      "pub.works_desc": "Mis proyectos académicos finales, publicados abiertamente.",
      "pub.other": "otros",
      "pub.other_desc": "Algunos escritos y ensayos más informales y de formato breve.",
      "pub.link_paper": "Enlace al artículo",
      "pub.link_preprint": "Enlace al preprint",
      "pub.link_work": "Enlace al trabajo",
      "pub.link_pdf": "Enlace al PDF",
      "pub.abstract": "Resumen:",
      "pub.description": "Descripción:",

      // Music
      "music.collection": "Colección de mi experimentación musical no profesional.",

      // Blog
      "blog.search_placeholder": "Buscar posts...",
      "blog.calendar_title": "Ver calendario del blog",
      "blog.tags_title": "Ver etiquetas del blog",
      "blog.no_results": "No se encontraron resultados",
      "blog.cols_label": "Columnas",

      // Footer
      "footer.license_html":
        "&copy; {year} (y <i class=\"fas fa-code\"></i> por) <strong>{name}</strong>. Bajo la <a href=\"https://github.com/agarnung/agarnung.github.io/blob/main/LICENSE\" target=\"_blank\">Licencia MIT</a>.",
      "footer.notice": "Aviso legal",
      "footer.privacy": "Privacidad",
      "footer.terms": "Términos",
      "footer.license": "Licencia",
      "footer.mit": "MIT",
      "footer.feed": "Suscríbete al feed",
      "footer.feed_desc": "y recibe las notas nuevas.",
      "blog.columns": "Columnas",
      "blog.badges": "Etiquetas",
      "blog.all": "todas",
      "blog.subscribe_feed": "Suscríbete al feed",
      "blog.subscribe_feed_desc": "y recibe las notas nuevas.",
      "toc.title": "En este artículo",
      "toc.side": "Cambiar lado",

      // Design: landing
      "landing.loc": "Gijón, ES",
      "landing.kicker": "Desarrollador de software | Ingeniero de IA y analítica de datos | Doctor en visión artificial 3D | Investigador en ciencias de la computación | LLM y GenAI | Músico",
      "landing.lead_html": "Ingeniero industrial (informática, electrónica y automática) especializado en <strong>visión artificial</strong>. Trabajo en <strong>IA industrial</strong>, inspección y metrología 2D y 3D y <strong>deep learning</strong>, desarrollo full stack, mantenimiento predictivo, <strong>modelos generativos y multimodales</strong>, <strong>agentes LLM</strong>, <strong>RAGs y NLP</strong>, <strong>optimización y análisis de datos</strong>.",
      "landing.lead2_html": "Mi investigación doctoral se centra en el <strong>filtrado de nubes de puntos 3D</strong> mediante <strong>EDP, métodos variacionales, cálculo fraccionario y redes neuronales sobre grafos</strong>. Combino <strong>investigación aplicada</strong>, <strong>publicaciones científicas</strong> y <strong>proyectos personales y open-source</strong>.",
      "landing.cta_projects": "Ver proyectos →",
      "landing.cta_pubs": "Publicaciones",
      "landing.cta_contact": "Hablemos",
      "landing.stat_pubs": "Publicaciones",
      "landing.stat_stars": "Estrellas GitHub",
      "landing.stat_phd": "UniOvi",
      "landing.stat_phd_label": "Doctorando",
      "landing.stat_curiosity": "Curiosidad",
      "landing.idcard_phd": "Doctorando · UniOvi",
      "landing.idcard_loc": "📍 Gijón, Asturias · ES",
      "landing.work_title": "Trabajo seleccionado",
      "landing.work_link": "Una muestra; ver todos los proyectos ↗",
      "landing.research_title": "Investigación reciente",
      "landing.research_sub": "Artículos revisados por pares y preprints",
      "landing.refresh_projects": "Actualizar proyectos",
      "landing.marquee_html": "<i>◆</i> metrología 3D <i>◆</i> deep learning <i>◆</i> EDPs <i>◆</i> point clouds <i>◆</i> visión por computador <i>◆</i> optimización <i>◆</i> edge AI <i>◆</i> 3D Gaussian Splatting <i>◆</i>",
      "greeting.morning": "Buenos días",
      "greeting.afternoon": "Buenas tardes",
      "greeting.evening": "Buenas noches",

      // Design: about
      "about.eyebrow": "Sobre mí",
      "about.page_title": "Alejandro<br><span class="surname">Garnung Menéndez</span>",
      "about.present": "actualidad",
      "about.send_message": "Envíame un mensaje",
      "about.role_title": "Ingeniero de visión artificial e IA",
      "about.role_sub": "Entre la industria y la academia · Gijón, Asturias",
      "about.bio_p1": "Ingeniero industrial (informática, electrónica y automática) especializado en <strong>visión artificial</strong>. Trabajo en <strong>IA industrial</strong>, inspección y metrología 2D y 3D y <strong>deep learning</strong>, desarrollo full stack, mantenimiento predictivo, <strong>modelos generativos y multimodales</strong>, <strong>agentes LLM</strong>, <strong>RAGs y NLP</strong>, <strong>optimización y análisis de datos</strong>.",
      "about.bio_p2": "Mi investigación doctoral se centra en el <strong>filtrado de nubes de puntos 3D</strong> mediante <strong>EDP, métodos variacionales, cálculo fraccionario y redes neuronales sobre grafos</strong>. Combino <strong>investigación aplicada</strong>, <strong>publicaciones científicas</strong> y <strong>proyectos personales y open-source</strong>.",
      "about.stat_pubs": "Publicaciones",
      "about.stat_stars": "Estrellas GitHub",
      "about.stat_phd": "UniOvi",
      "about.experience": "Experiencia",
      "about.education": "Educación",
      "about.skills": "Skills",
      "about.contact": "Contacto",
      "about.cv_es": "CV (ES) ↗",
      "about.cv_en": "CV (EN) ↗",

      // Design: blog
      "blog.eyebrow": "Blog · {year}",
      "blog.title_html": "Mi blog personal",
      "blog.sub": "Cosas que documento de muy diversa índole, como hobby, mientras trabajo e investigo en otras.",
      "blog.all_posts": "todos",
      "blog.now": "Ahora",
      "blog.now_loc": "Gijón, Asturias",
      "blog.now_desc": "Ingeniero de visión e IA. Escribiendo sobre lo que aprendo.",
      "blog.tags": "Etiquetas",
      "blog.under_hood": "Bajo el capó",
      "blog.under_hood_desc": "Este sitio se genera desde Markdown: un archivo .md con front matter se convierte en esta página, sin tocar HTML.",
      "blog.rss": "RSS",
      "blog.empty": "No hay notas que encajen con ese filtro.",
      "blog.reading_time": "{n} min de lectura",
      "blog.featured": "Destacado",
      "blog.min": "{n} min",
      "blog.read_article": "Leer el artículo →",
      "blog.read": "Leer →",

      // Design: projects
      "projects.eyebrow": "Proyectos",
      "projects.title_html": "Cosas que<br>construyo.",
      "projects.sub": "Herramientas abiertas, visualizaciones y experimentos. Todo vive en GitHub.",
      "projects.sub_html": "Herramientas abiertas, visualizaciones y experimentos. Todo vive en <a href=\"https://github.com/agarnung?tab=repositories\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
      "projects.all": "todos",
      "projects.count": "{count} proyectos",

      // Design: publications
      "pub.eyebrow": "Publicaciones",
      "pub.title_html": "Papers, preprints<br>y trabajos.",
      "pub.sub": "Una mezcla de documentos formales e informales.",
      "pub.all": "todos",
      "pub.paper": "paper",
      "pub.preprint": "preprint",
      "pub.work": "work",
      "pub.count": "{count} documentos",
      "pub.abstract_label": "Resumen",
      "pub.sub_all": "Una mezcla de documentos formales e informales.",
      "pub.figure": "Figura ↗",
      "pub.bibtex": "BibTeX",

      // Design: music
      "music.eyebrow": "Música",
      "music.title_html": "Temas<br>experimentales.",
      "music.sub": "Un álbum amateur de sonido ambiente, atmosférico, instrumental y post-rock. Cada tema tiene su vídeo.",
      "music.youtube": "Ver en YouTube ↗",

      // Design: post
      "post.reading_time": "{n} min de lectura",
      "post.prev": "← Anterior",
      "post.next": "Siguiente →",
      "post.back_blog": "Volver al blog",
      "post.featured": "Destacado",
      "post.min": "{n} min",
      "post.read_article": "Leer el artículo →",
      "post.read": "Leer →",

      // Design: subscribe
      "subscribe.heading": "Recibe un mail con cada nuevo post",
      "subscribe.email_label": "Correo electrónico",
      "subscribe.placeholder": "Ingresa tu correo aquí",
      "subscribe.button": "Subscríbete",
      "subscribe.feed": "O suscríbete al feed RSS",
      "subscribe.powered": "Powered by follow.it",
      "subscribe.legal_html": "Responsable: Alejandro Garnung Menéndez. Finalidad: avisarte por correo de nuevos posts mediante follow.it, con tu consentimiento. Puedes darte de baja en cada correo. Más información en la <a href=\"/legal/privacidad/\">política de privacidad</a>.",
      "legal.aviso-legal": "<h1>Aviso legal</h1>\n<p><small>Última actualización: 24 de diciembre de 2026.</small></p>\n<p><strong>Titular.</strong> Alejandro Garnung Menéndez, Gijón, Asturias (España). Contacto: <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>. No inscrito en ningún registro mercantil.</p>\n<p><strong>Objeto.</strong> Sitio personal informativo sobre proyectos, publicaciones, blog y música. No es una oferta comercial ni asesoramiento profesional.</p>\n<p><strong>Contenido y licencia.</strong> Los contenidos originales y el código se distribuyen bajo la <a href=\"https://github.com/agarnung/agarnung.github.io/blob/main/LICENSE\">licencia MIT</a>. Las marcas y materiales de terceros pertenecen a sus titulares.</p>\n<p><strong>Uso y enlaces.</strong> El acceso es libre. No se permite un uso ilícito o que dañe el sitio. Los enlaces externos se rigen por sus propias condiciones; no controlo sus contenidos.</p>\n<p><strong>Responsabilidad y ley.</strong> La información se ofrece «tal cual», sin garantías. Salvo disposición legal en contrario, se aplica la legislación española y los juzgados de Gijón.</p>",
      "legal.privacidad": "<h1>Privacidad y cookies</h1>\n<p><small>Última actualización: 24 de diciembre de 2026.</small></p>\n<p><strong>Responsable.</strong> Alejandro Garnung Menéndez, Gijón, Asturias (España). Contacto: <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>.</p>\n<p><strong>Qué datos trato, para qué y con qué base.</strong></p>\n<ul>\n<li><strong>Visitas.</strong> Al cargar cualquier página, el alojamiento (GitHub Pages) y el servidor del asistente (agente.agarnung.com, alojado en DigitalOcean, que sirve el script del chat) reciben tu IP y datos técnicos de la petición (navegador, página, fecha). Finalidad: servir el sitio y mantener su seguridad. Base: interés legítimo.</li>\n<li><strong>Correo.</strong> Si me escribes, trato tu dirección y tu mensaje para responderte. Base: interés legítimo en atender tu consulta.</li>\n<li><strong>Suscripción.</strong> Si te suscribes con el formulario, follow.it trata tu correo para avisarte de nuevos posts. Base: tu consentimiento, que puedes retirar con el enlace de baja de cada correo.</li>\n<li><strong>Comentarios.</strong> Los comentarios usan giscus y se guardan como GitHub Discussions del repositorio del sitio, asociados a tu cuenta de GitHub. Base: tu consentimiento al comentar. En los posts con comentarios, el script de giscus (giscus.app) se carga con la página.</li>\n<li><strong>Asistente.</strong> Solo si abres el chat, tu navegador descarga el modelo y sus librerías desde Hugging Face, jsDelivr y esm.run, y el avatar desde GitHub (raw.githubusercontent.com). El modelo se ejecuta en tu navegador y queda en su caché.</li>\n<li><strong>Contenido incrustado.</strong> Los posts con vídeo cargan YouTube en modo de privacidad mejorada (youtube-nocookie.com) cuando llegas a él. Los posts con fórmulas cargan MathJax desde cdn.mathjax.org (servido por Cloudflare). Algunas páginas y posts cargan además imágenes, gráficos o librerías alojados en otras webs (por ejemplo jsDelivr, cdnjs de Cloudflare, Google, GitHub o Desmos), que reciben tu IP al cargarlos.</li>\n</ul>\n<p><strong>Destinatarios y transferencias.</strong> No vendo ni cedo tus datos. Los reciben los proveedores citados: GitHub (alojamiento y comentarios), follow.it (suscripción), DigitalOcean (servidor del asistente), Hugging Face, jsDelivr y esm.run (asistente), Google/YouTube (vídeos) y Cloudflare (MathJax). Varios de ellos pueden tratar datos en EE. UU. según sus políticas, que se aplican a lo que reciben.</p>\n<p><strong>Conservación.</strong> Correos: mientras sean necesarios para atender tu consulta; puedes pedirme que los borre. Suscripción: hasta que te des de baja. Comentarios: hasta que los borres tú o yo. Registros del servidor del asistente: rotan por tamaño (como máximo 5 archivos de 10 MB) y no se usan para analítica. Lo que guardan GitHub, follow.it y los demás proveedores, según sus políticas.</p>\n<p><strong>Cookies y almacenamiento local.</strong> No uso cookies propias, ni publicitarias ni analíticas. Uso almacenamiento local para recordar tema, idioma, posición del índice, columnas y etiquetas del blog; si abres el asistente, el navegador guarda el modelo en su caché. Las fuentes y los iconos se sirven desde este sitio. YouTube, giscus/GitHub y follow.it pueden usar sus propias cookies o almacenamiento cuando reproduces un vídeo, comentas o te suscribes.</p>\n<p><strong>Derechos.</strong> Puedes solicitar acceso, rectificación, supresión, oposición, limitación y portabilidad, y retirar tu consentimiento, escribiendo a <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>. También puedes reclamar ante la <a href=\"https://www.aepd.es\">AEPD</a>.</p>",
      "legal.terminos": "<h1>Términos de uso</h1>\n<p><small>Última actualización: 24 de diciembre de 2026.</small></p>\n<p><strong>Aceptación.</strong> Al usar este sitio aceptas estos términos. Si no estás de acuerdo, no lo utilices.</p>\n<p><strong>Uso permitido.</strong> Puedes navegar, leer y enlazar el contenido. No se permite un uso ilícito, intentar acceder sin autorización, introducir malware, interferir en el funcionamiento, suplantar identidades ni extraer contenido de forma masiva.</p>\n<p><strong>Contenido y comentarios.</strong> Los contenidos originales y el código se rigen por la <a href=\"/legal/licencia/\">licencia</a>. Los comentarios se gestionan con giscus y GitHub; cada usuario es responsable de su contenido.</p>\n<p><strong>Garantías y responsabilidad.</strong> El sitio se ofrece «tal cual» y «según disponibilidad», sin garantía de ausencia de errores. En la medida permitida por la ley, no respondo de daños derivados del uso del sitio.</p>\n<p><strong>Ley y contacto.</strong> Se aplica la legislación española y los juzgados de Gijón, salvo otro fuero legal. Contacto: <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>.</p>",
      "legal.licencia": "<h1>Licencia</h1>\n<p><small>Última actualización: 24 de diciembre de 2026.</small></p>\n<p><strong>Código.</strong> El código fuente se distribuye bajo la <a href=\"https://github.com/agarnung/agarnung.github.io/blob/main/LICENSE\">licencia MIT</a>. Puedes usarlo, copiarlo, modificarlo, publicarlo, distribuirlo, sublicenciarlo y vender copias incluyendo el aviso de copyright y el texto de la licencia.</p>\n<p><strong>Contenido original.</strong> Salvo indicación contraria, los textos e imágenes originales se distribuyen bajo la misma licencia MIT. Si reutilizas contenido, indica la autoría y enlaza a la fuente.</p>\n<p><strong>Terceros.</strong> Las imágenes, marcas, logotipos, fuentes y vídeos de terceros pertenecen a sus titulares y se rigen por sus propias licencias.</p>\n<p><strong>Sin garantía.</strong> El contenido se ofrece «tal cual», sin garantía expresa o implícita. El autor no responde de daños derivados de su uso.</p>\n<p><strong>Contacto.</strong> Para permisos distintos o para retirar contenido: <a href=\"mailto:garnungalejandro@gmail.com\">garnungalejandro@gmail.com</a>.</p>",
      "terminal.banner_html": "Terminal · abre con <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd> o toca <b>&gt;_</b>"
    }
  };

  function getLang() {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    return DEFAULT_LANG;
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.setAttribute("lang", lang);
    applyTranslations();
    updateToggleUI();
    document.dispatchEvent(new CustomEvent("i18n:changed", { detail: { lang: lang } }));
  }

  function interpolate(str, vars) {
    if (!vars) return str;
    return str.replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] != null ? vars[k] : "{" + k + "}";
    });
  }

  function t(key, vars) {
    const lang = getLang();
    const dict = translations[lang] || translations[DEFAULT_LANG];
    const raw = dict[key] != null ? dict[key] : (translations[DEFAULT_LANG][key] || key);
    return interpolate(raw, vars);
  }

  function collectVars(el) {
    const vars = {};
    for (const attr of el.attributes) {
      if (attr.name.indexOf("data-i18n-var-") === 0) {
        vars[attr.name.substring("data-i18n-var-".length)] = attr.value;
      }
    }
    return vars;
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key, collectVars(el));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      el.innerHTML = t(key, collectVars(el));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key, collectVars(el)));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      el.setAttribute("title", t(key, collectVars(el)));
    });

    // Re-run age calculator if present (the landing intro contains #age span)
    if (typeof window.calculateAge === "function") {
      try { window.calculateAge(); } catch (e) { /* noop */ }
    }
  }

  function toggleLang() {
    setLang(getLang() === "en" ? "es" : "en");
  }

  function updateToggleUI() {
    const lang = getLang();
    const toggle = document.getElementById("lang-toggler");
    if (toggle) {
      toggle.setAttribute("data-lang", lang);
      toggle.setAttribute("title", t("nav.lang_toggle_title"));
      const esLabel = toggle.querySelector(".lang-label-es");
      const enLabel = toggle.querySelector(".lang-label-en");
      if (esLabel) esLabel.classList.toggle("active", lang === "es");
      if (enLabel) enLabel.classList.toggle("active", lang === "en");
      const knob = toggle.querySelector(".lang-knob");
      if (knob) knob.style.transform = lang === "es" ? "translateX(0)" : "translateX(22px)";
    }
  }

  // Expose
  window.i18n = { t: t, setLang: setLang, getLang: getLang, toggleLang: toggleLang, apply: applyTranslations };

  // Init
  document.documentElement.setAttribute("lang", getLang());
  document.addEventListener("DOMContentLoaded", function () {
    applyTranslations();
    updateToggleUI();
    const toggle = document.getElementById("lang-toggler");
    if (toggle) toggle.addEventListener("click", toggleLang);
  });
})();
