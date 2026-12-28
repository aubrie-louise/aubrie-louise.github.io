/* ==========================================================
   LANGUAGE FILE: every word on the site lives in this file.

   HOW IT WORKS
   - In the HTML, each piece of text has a key, like
       <h1 data-i18n="home.h1">Hello, ...</h1>
   - Below, "en" and "fr" each list the text for that key.
   - To change a sentence, edit it here, in BOTH languages.
   - To add new text: give the HTML element a new data-i18n="your.key"
     and add "your.key": "..." to both "en" and "fr".
   ========================================================== */

const T = {
  en: {
    "nav.home": "Home",
    "nav.about": "About me",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.cv": "Download my CV",
    "lang.label": "Switch to French",
    "footer.email": "Email",

    "title.home": "Aubrie Louise Smith | Portfolio",
    "title.about": "About me | Aubrie Louise Smith",
    "title.projects": "Projects | Aubrie Louise Smith",
    "title.contact": "Contact | Aubrie Louise Smith",
    "title.dominion": "Dominion Seaside | Aubrie Louise Smith",
    "title.alumniut": "AlumnIUT | Aubrie Louise Smith",
    "title.coworking": "Coworking Network | Aubrie Louise Smith",

    /* Home */
    "home.h1": "Hey, I’m Aubrie!",
    "home.lede": "I’m a web and software development student, an American who grew up in France. I build things for the web, make things with yarn and thread, and read more than is strictly reasonable.",
    "home.btn.about": "More about me",
    "home.btn.projects": "See my projects",
    "home.what.h2": "A little of what I do",
    "home.t1.h": "I build for the web",
    "home.t1.p": "I’m studying web and software development, and I like websites that are clear, tidy and kind to the person using them.",
    "home.t2.h": "I make with my hands",
    "home.t2.p": "Crochet, knitting, sewing, drawing from a model, and now embroidery. I love crafts where a pattern gives you a path and your hands decide the rest.",
    "home.t3.h": "I speak two languages",
    "home.t3.p": "I’m fluent in English and French, and I interpret between them at my church. It taught me to listen closely and explain things plainly.",
    "home.in.h2": "Come on in",
    "home.in.p": "Grab a mug of hot chocolate, a chocolate chip cookie and take a look around.",
    "home.in.btn": "Browse my projects",
    "home.in.cv": "or download my CV",

    /* About */
    "about.h1": "About me",
    "about.lede": "Hello, I’m Aubrie. I’m an American who grew up in France, which means I think in two languages and feel at home in both. I’m studying web and software development, and I like building things that are clear, careful and a little bit warm.",
    "about.make.h2": "Making things",
    "about.make.p": "Outside of code, I love what I call structured creativity: crochet, knitting, sewing and baking. I like crafts where a pattern gives you a path and your own hands decide how it turns out. Right now I’m learning embroidery, which is teaching me patience all over again.",
    "about.books.h2": "Between the lines",
    "about.books.intro": "Reading is where the cozy comes from. Some of my favorites:",
    "about.book1": "Six of Crows and Crooked Kingdom by Leigh Bardugo",
    "about.book2": "The Hunger Games by Suzanne Collins",
    "about.book3": "Me Before You by Jojo Moyes",
    "about.book4": "The Book Thief by Markus Zusak",
    "about.book5": "The Bible",
    "about.books.outro": "You’ll usually find me with a book and a mug of hot chocolate or hot apple cider. I still haven’t decided which one wins.",
    "about.lang.h2": "In two languages",
    "about.lang.p": "I’m fluent in English and French, and I serve as an interpreter for my church. Moving ideas from one language to another has taught me to listen closely and explain things plainly, and I bring both habits to my work as a developer.",
    "about.next.h2": "After the BUT",
    "about.next.p1": "After the BUT, I’d like to continue my studies at an engineering school (école d’ingénieur) to deepen my technical skills and open more doors. I’m still weighing my options, but I know I want to stay in software or web development.",
    "about.next.p2": "I’m drawn to work that is structured but leaves room for creativity, the same thing I love about crochet and embroidery: a clear pattern, and your own choices in how it comes together. Further down the road, I’d like to explore working in the United States, since I’m American and grew up in France, or traveling while working remotely. Wherever I end up, I want a job where I can keep learning and building things that are clear, careful and a little bit warm.",

    /* Projects */
    "projects.h1": "Projects",
    "projects.lede": "A few things I’ve built so far.",
    "proj.shot": "Screenshot or photo",
    "proj.live": "See it live",

    "proj1.name": "Dominion",
    "proj1.built": "Built with: Java, JavaFX",
    "proj1.desc": "An application to play the deck building game Dominion",
    "proj1.proof1" : "Seeing Native Village Mat - Phase 2 (GUI)",
    "proj1.proof2" : "Code example from the Pearl Diver card - Phase 1 (Logic)",
    "proj1.overview.context.1": "This is an application created to play the deck building game Dominion, specifically the ",
    "dominion.link": "Seaside expansion",
    "proj1.overview.context.2": ", built in the second semester of my computer science degree. It was done in pairs, and thus my partner and I were able to learn the basics of Git.",
    "proj1.overview.phases": "The project was done in 2 phases: the first one was fully backend where we were given an interface that was already done, and we had to implement all of the game logic and the individual functionalities of the cards. The second phase was much more GUI focused where we were given the game logic and tasked with making a user interface in JavaFX that is ergonomic and easy to use.",
    "proj1.overview.contribution": "In terms of personal contribution, for the first phase I did roughly half of the cards and implemented most of the functionalities needed to make them work correctly (such as things relating to actions, coins or buys). For the second phase, I did part of the layout and multiple hide/see features, such as being able to see the cards on the Native Village mat when it’s not empty if desired.",
    "proj1.learned": "This was my first big project, and I learned so much through it! As I mentioned earlier, it being a group project allowed me to get more comfortable with the basics of using Git, and coding with another person in general. In both phases of the project, we had different parts of the code provided for us, meaning I was able to get experience building off of someone else’s code, understanding it, and working with objects that were already there. We also were introduced to the JUnit framework, and so I was able to learn the importance of unit tests, especially for edge case scenarios that we don’t always think about first.",

    "proj2.name": "AlumnIUT",
    "proj2.built": "Built with: PHP, CSS, JavaScript, PostgreSQL",
    "proj2.proof1" : "Alumni Application Form",
    "proj2.proof2" : "Account activation view",
    "proj2.desc": "A website for communication between the alumni and staff of IUT Montpellier-Sète",
    "proj2.overview.context": "This is a website built to facilitate communication between the staff and the alumni of IUT Montpellier-Sète. The goal is to give department representatives and members of the PREA (Pôle Relations Entreprises et Alternance) access to a list of alumni, and to let them post events for them (such as round tables, or a call for an extra jury member). Alumni can create an account and post job or internship offers they know of, which the staff then pass on to current students.",
    "proj2.overview.orga": "It’s my third-semester project and is still ongoing, due to finish in mid-January 2027. our team of 6 is following the Scrum methodology (as instructed by the faculty) and working in sprints. The project is mainly built in PHP with a PostgreSQL database, plus some JavaScript, which we were only allowed to use for visual effects, not for logic. We used an MVC architecture and progressively applied SOLID principles and design patterns as we learned them.",
    "proj2.overview.contribution": "Personally, I was mainly involved in the database work, the permission system and some of the front-end design. I also contributed to the multi-factor authentication and filter systems.",
    "proj2.learned": "Through this project, I’ve learned a lot about what it’s like to work with agile methods. We were given a client and had to hold sprint reviews every two to four weeks (school breaks sometimes fell in the middle of a sprint). This was an opportunity to put my theory classes into practice: keeping up with daily meetings, holding sprint retrospectives after the client reviews and keeping the Trello up to date. I had to work on the project a little every day that I could in order to keep up the pace and complete everything we said we would. This was also a chance to sharpen my Git skills. Since I was working in a bigger team, we followed proper branch naming conventions and spent a lot of time reviewing one another’s pull requests, so I got better at reading code with a critical eye and spotting potential bugs. Technically speaking, I also got much more comfortable applying SOLID principles and various design patterns.",

    "proj3.name": "Coworking network",
    "proj3.built": "Built with: Linux, Docker, MySQL",
    "proj3.desc": "A guide to set up a coworking network.",
    "proj3.proof1" : "MySQL database creation",
    "proj3.proof2" : "Initial Security",
    "proj3.overview.context": "This is the third phase of a networking project that I worked on during the second semester of my computer science degree, as part of a team of four. The project was based around the network of a coworking space, and our task for this deliverable was to implement the solutions we had chosen in the previous phase. We also had to document every step clearly enough for someone else to reproduce it, and include an English overview of each part.",
    "proj3.overview.desc": "We started by installing Ubuntu from a bootable USB drive, and then set up everything we needed through the terminal. For the web server, we installed Docker Engine and used it to run Apache HTTP Server in a container. This first container hosted the static pages on port 80. To handle dynamic pages, we added a second container using the official PHP 8.3 and Apache image, which ran on port 8080. We used Docker volumes to link our local folders to the containers, which meant we could edit the site’s files directly from Ubuntu. We also configured the containers to restart automatically, and documented how to customise and secure the Apache configuration, for example by hiding server information and disabling directory listing. Finally, we installed a MySQL server, secured it, configured it to listen on the network, and created a database along with a user who had rights over it.",
    "proj3.overview.contribution": "I was mainly responsible for the database server: I did the research and wrote that section of the report, and I also did all of the English overviews. For the oral defense, I also ran the entire setup on a virtual machine on my own computer. This meant that I had to go through all of the steps, including the ones my teammates had worked on, and understand them.",
    "proj3.learned": "Through this project, I deepened my knowledge of Linux and became much more comfortable working in the terminal. I also got familiar with creating virtual machines, and learned how to set up Docker Engine, PHP and a database server. Having to redo the whole installation myself was a good way to make sure I understood how each part worked, and not just my own.",

    "pj.back": "← Back to projects",
    "pj.gallery.h2": "Photos and screenshots",
    "pj.overview.h2": "About this project",
    "pj.learned.h2": "What I learned",

    /*Contact*/
    "contact.h1": "Let’s get in touch",
    "contact.lede": "I’d love to hear from you, whether it’s about an internship, a project, or just a good book recommendation. You can write to me in English or in French.",
    "contact.email.h": "Email",
    "contact.email.cta": "Write to me →",
    "contact.linkedin.cta": "Let’s connect →",
    "contact.github.cta": "See my code →",

    "about.journey.h2": "My journey",
    "about.journey.intro": "The path so far, one loop at a time.",
    "jr1.date": "July 2025",
    "jr1.h": "Finished high school",
    "jr1.p": "Lycée Jules Guesde - Math and Computer Science specialities, expert maths elective, Anglo-American International Section",
    "jr2.date": "September 2025",
    "jr2.h": "Started the BUT Informatique",
    "jr2.p": "IUT Montpellier-Sète - Java, SQL, Graphs, C, Linux OS.",
    "jr3.date": "February - April 2026",
    "jr3.h": "Volunteer Work",
    "jr3.p": "Dyade Café - Renovation, painting, doing dishes and helping with customers",
    "jr4.date": "September 2026",
    "jr4.h": "Second year of the BUT",
    "jr4.p": "AlumnIUT, Scrum, PHP, Cryptography, Code Quality and Efficiency",
  },

  fr: {
    "nav.home": "Accueil",
    "nav.about": "À propos de moi",
    "nav.projects": "Projets",
    "nav.contact": "Me contacter",
    "nav.cv": "Télécharger mon CV",
    "lang.label": "Passer à l’anglais",
    "footer.email": "E-mail",

    "title.home": "Aubrie Louise Smith | Portfolio",
    "title.about": "À propos de moi | Aubrie Louise Smith",
    "title.projects": "Projets | Aubrie Louise Smith",
    "title.contact": "Contact | Aubrie Louise Smith",
    "title.dominion": "Dominion Seaside | Aubrie Louise Smith",
    "title.alumniut": "AlumnIUT | Aubrie Louise Smith",
    "title.coworking": "Réseau Espace Coworking | Aubrie Louise Smith",

    /* Accueil */
    "home.h1": "Salut, je suis Aubrie !",
    "home.lede": "Je suis étudiante en développement web et logiciel, une Américaine qui a grandi en France. Je crée des choses pour le web, je fabrique des choses avec de la laine et du fil, et je lis plus que ce qui est raisonnable.",
    "home.btn.about": "En savoir plus sur moi",
    "home.btn.projects": "Voir mes projets",
    "home.what.h2": "Un peu de ce que je fais",
    "home.t1.h": "Je crée pour le web",
    "home.t1.p": "J’étudie le développement web et logiciel, et j’aime les sites clairs, soignés et agréables pour celles et ceux qui les utilisent.",
    "home.t2.h": "Je crée de mes mains",
    "home.t2.p": "Crochet, tricot, couture, dessin d’après modèle, et maintenant la broderie. J’aime les activités où un patron trace le chemin et où mes mains décident du reste.",
    "home.t3.h": "Je parle deux langues",
    "home.t3.p": "Je parle couramment l’anglais et le français, et je fais l’interprète entre les deux dans mon église. Cela m’a appris à écouter attentivement et à expliquer simplement.",
    "home.in.h2": "Entrez, installez-vous",
    "home.in.p": "Prenez un chocolat chaud, un cookie, et faites le tour.",
    "home.in.btn": "Parcourir mes projets",
    "home.in.cv": "ou télécharger mon CV",

    /* À propos */
    "about.h1": "À propos de moi",
    "about.lede": "Bonjour, je m’appelle Aubrie. Je suis américaine et j’ai grandi en France, ce qui veut dire que je pense dans deux langues et que je me sens chez moi dans les deux. J’étudie le développement web et logiciel, et j’aime créer des choses claires, soignées et un peu chaleureuses.",
    "about.make.h2": "Créer de mes mains",
    "about.make.p": "En dehors du code, j’adore ce que j’appelle la créativité structurée : le crochet, le tricot, la couture et le dessin d’après modèle. J’aime les activités où un patron donne un chemin et où mes propres mains décident du résultat. En ce moment, j’apprends la broderie, qui m’enseigne la patience une fois de plus.",
    "about.books.h2": "Entre les lignes",
    "about.books.intro": "C’est la lecture qui donne ce côté douillet au site. Quelques-uns de mes livres préférés :",
    "about.book1": "Six of Crows et Crooked Kingdom de Leigh Bardugo",
    "about.book2": "Hunger Games de Suzanne Collins",
    "about.book3": "Avant Toi de Jojo Moyes",
    "about.book4": "La Voleuse de livres de Markus Zusak",
    "about.book5": "La Bible",
    "about.books.outro": "Vous me trouverez souvent avec un livre et une tasse de chocolat chaud ou de jus de pomme chaud. Je n’ai toujours pas décidé lequel gagne.",
    "about.lang.h2": "En deux langues",
    "about.lang.p": "Je parle couramment l’anglais et le français, et je suis interprète pour mon église. Faire passer des idées d’une langue à l’autre m’a appris à écouter attentivement et à expliquer simplement, et j’applique ces deux habitudes à mon travail de développeuse.",
    "about.next.h2": "Après le BUT",
    "about.next.p1": "Après le BUT, j’aimerais poursuivre mes études en école d’ingénieur afin d’approfondir mes compétences techniques et de m’ouvrir davantage de portes. Je compare encore mes options, mais je sais que je veux rester dans le développement logiciel ou web.",
    "about.next.p2": "Je suis attirée par un travail à la fois structuré et laissant une place à la créativité, comme ce que j’aime dans le crochet et la broderie : un patron clair, et des choix personnels dans la façon de le réaliser. Plus tard, j’aimerais explorer la possibilité de travailler aux États-Unis, puisque je suis américaine et que j’ai grandi en France, ou de voyager tout en travaillant à distance. Où que j’aille, je souhaite un métier où je pourrai continuer à apprendre et à créer des choses claires, soignées et un peu chaleureuses.",

    /* Projets */
    "projects.h1": "Projets",
    "projects.lede": "Quelques réalisations jusqu’à présent.",
    "proj.shot": "Capture d’écran ou photo",
    "proj.live": "Voir en ligne",

    "proj1.name": "Dominion",
    "proj1.built": "Technologies : Java, JavaFX",
    "proj1.desc": "Une application permettant de jouer à Dominion.",
    "proj1.proof1" : "Afficher le plateau \"Native Village\" - Phase 2 (IHM)",
    "proj1.proof2" : "Exemple de code de la carte Pearl Diver - Phase 1 (Logique)",
    "proj1.overview.context.1": "Il s’agit d’une application permettant de jouer à Dominion, un jeu de deck-building, avec notamment son ",
    "dominion.link": "extension Seaside",
    "proj1.overview.context.2": ". Je l’ai développée en binôme durant le second semestre de mon BUT Informatique, ce qui nous a permis d’apprendre les bases de Git.",
    "proj1.overview.phases": "Le projet a été réalisé en deux phases. La première était purement back-end : une interface nous était fournie, et nous devions implémenter la logique du jeu et le fonctionnement de chaque carte. La deuxième était davantage axée sur l’interface graphique : cette fois, la logique du jeu nous était fournie, et nous devions concevoir en JavaFX une interface ergonomique et facile à utiliser.",
    "proj1.overview.contribution":"En ce qui concerne les contributions individuelles, lors de la première phase, j’ai codé environ la moitié des cartes, ainsi que la plupart des fonctionnalités nécessaires à leur bon fonctionnement (par exemple, la mise à jour du nombre d’actions ou d’achats dont dispose le joueur). Pour la deuxième phase, j’ai réalisé une partie de la mise en page et plusieurs fonctionnalités de type « afficher/masquer », par exemple pour les cartes du plateau « Native Village » lorsqu’il n’est pas vide.",
    "proj1.learned": "C’était mon premier grand projet, et il m’a beaucoup appris ! Comme mentionné précédemment, le travail en groupe m’a permis de me familiariser avec Git et, tout simplement, de coder avec une autre personne. Comme une partie du code nous était fournie à chaque phase, j’ai aussi appris à comprendre le code de quelqu’un d’autre, à m’appuyer dessus et à travailler avec des objets existants. Enfin, nous avons écrit des tests unitaires avec JUnit, ce qui m’a fait découvrir l’importance de ces derniers, notamment pour les cas particuliers auxquels on ne pense pas au premier abord.",

    "proj2.name": "AlumnIUT",
    "proj2.built": "Technologies : PHP, CSS, JavaScript, PostgreSQL",
    "proj2.desc": "Un site web construit pour la communication entre les alumni et le personnel de l’IUT Montpellier-Sète.",
    "proj2.proof1" : "Formulaire de candidature des Alumni",
    "proj2.proof2" : "Code de la vue d'activation d'un compte",
    "proj2.overview.context": "Il s’agit d’un site web conçu pour faciliter la communication entre le personnel et les anciens étudiants de l’IUT Montpellier-Sète. Le but est de permettre aux responsables de département et aux membres du PREA (Pôle Relations Entreprises et Alternance) d’avoir une liste des anciens et de pouvoir leur proposer des événements (comme des tables rondes ou le besoin d’un membre de jury supplémentaire). Les anciens peuvent créer un compte et publier des offres d’emploi ou de stage dont ils ont connaissance, qui sont ensuite transmises aux étudiants actuels par le personnel.",
    "proj2.overview.orga": "C’est mon projet du troisième semestre, et il est encore en cours : il se terminera mi-janvier 2027. Notre équipe de six personnes suit la méthodologie Scrum (selon les consignes de l’IUT) et travaille par sprints. Le projet est principalement développé en PHP avec une base de données PostgreSQL, ainsi qu’un peu de JavaScript, qui n’était autorisé que pour les effets visuels et non pour la logique. Nous avons utilisé une architecture MVC et appliqué progressivement les principes SOLID et des design patterns au fur et à mesure que nous les apprenions.",    "proj2.overview.contribution": "En ce qui concerne les contributions individuelles, j’ai principalement travaillé sur la base de données, la mise en place du système de permissions et une partie du design front-end. J’ai aussi contribué à l’implémentation de l’authentification multifacteur et du système de filtres.",
    "proj2.learned": "Ce projet m’a beaucoup appris sur le travail en méthode agile ! Nous avions un client et devions faire des revues de sprint toutes les deux à quatre semaines (les vacances tombaient parfois au milieu d’un sprint). Cela m’a permis de mettre mes cours théoriques en pratique : participer aux daily meetings, faire des rétrospectives après les revues avec le client et tenir le Trello à jour. J’ai dû avancer sur le projet un peu chaque jour où je le pouvais, afin de suivre le rythme et de terminer tout ce que nous avions prévu. C’était aussi l’occasion de perfectionner mes compétences sur Git. Comme je travaillais dans une plus grande équipe, nous avons appliqué de vraies conventions de nommage des branches et passé beaucoup de temps à relire les pull requests des uns et des autres. J’ai ainsi appris à mieux lire du code avec un œil critique et à repérer les bugs potentiels. D’un point de vue technique, je suis aussi devenue beaucoup plus à l’aise avec les principes SOLID et différents design patterns.",
    "proj3.proof1" : "Création d'une table MySQL",
    "proj3.proof2" : "Sécurisation Initiale du serveur",
    "proj3.name": "Réseau espace coworking",
    "proj3.built": "Technologies : Linux, Docker, MySQL",
    "proj3.desc": "Un guide pour mettre en place un réseau de coworking.",

    "proj3.overview.context": "Il s’agit de la troisième phase d’un projet réseau sur lequel j’ai travaillé durant le second semestre de mon BUT Informatique, au sein d’une équipe de quatre. Le projet portait sur le réseau d’un espace de coworking, et pour ce rendu nous devions mettre en œuvre les solutions que nous avions retenues de la phase précédente. Nous devions aussi documenter chaque étape assez clairement pour que quelqu’un d’autre puisse la reproduire, et rédiger un résumé en anglais de chaque partie.",
    "proj3.overview.desc": "Nous avons commencé par installer Ubuntu à partir d’une clé USB bootable, puis nous avons mis en place tout ce dont nous avions besoin depuis le terminal. Pour le serveur web, nous avons installé Docker Engine et l’avons utilisé pour lancer Apache HTTP Server dans un conteneur. Ce premier conteneur hébergeait les pages statiques sur le port 80. Pour les pages dynamiques, nous avons ajouté un deuxième conteneur avec l’image officielle PHP 8.3 et Apache, sur le port 8080. Nous avons utilisé des volumes Docker pour relier nos dossiers locaux aux conteneurs, ce qui nous permettait de modifier les fichiers du site directement depuis Ubuntu. Nous avons aussi configuré le redémarrage automatique des conteneurs, et documenté la personnalisation et la sécurisation de la configuration d’Apache, par exemple en masquant les informations du serveur et en désactivant l’indexation des dossiers. Enfin, nous avons installé un serveur MySQL, que nous avons sécurisé et configuré pour écouter sur le réseau, puis nous avons créé une base de données ainsi qu’un utilisateur disposant des droits sur celle-ci.",
    "proj3.overview.contribution": "J’étais principalement chargée du serveur de base de données : j’ai fait les recherches et rédigé cette partie du rapport, ainsi que tous les résumés en anglais. Pour la soutenance, j’ai aussi exécuté toute l’installation sur une machine virtuelle sur mon ordinateur. J’ai donc dû suivre toutes les étapes, y compris celles réalisées par les autres, et les comprendre.",
    "proj3.learned": "Ce projet m’a permis d’approfondir mes connaissances sur Linux et d’être beaucoup plus à l’aise avec le terminal. Je me suis aussi familiarisée avec la création de machines virtuelles, et j’ai appris à mettre en place Docker Engine, PHP et un serveur de base de données. Le fait de devoir refaire toute l’installation moi-même m’a permis de m’assurer que je comprenais le fonctionnement de chaque partie, et pas seulement de la mienne.",

    "pj.back": "← Retour aux projets",
    "pj.gallery.h2": "Photos et captures d’écran",
    "pj.overview.h2": "À propos de ce projet",
    "pj.learned.h2": "Ce que j’ai appris",

    /*Contact*/
    "contact.h1": "Prenons contact",
    "contact.lede": "Je serai ravie de vous lire, que ce soit pour un stage, un projet ou simplement une bonne recommandation de livre. Vous pouvez m’écrire en français ou en anglais.",
    "contact.email.h": "E-mail",
    "contact.email.cta": "Écrivez-moi →",
    "contact.linkedin.cta": "Connectons-nous →",
    "contact.github.cta": "Voir mon code →",

    "about.journey.h2": "Mon parcours",
    "about.journey.intro": "Le chemin parcouru jusqu’ici, boucle après boucle.",
    "jr1.date": "Juillet 2025",
    "jr1.h": "Fin du lycée",
    "jr1.p": "Lycée Jules Guesde - Spécialités Maths et NSI, option Math expertes, Section International Anglo-Américain.",
    "jr2.date": "Septembre 2026",
    "jr2.h": "Début du BUT Informatique",
    "jr2.p": "IUT de Montpellier-Sète - Java, SQL, Graphes, C, Linux OS",
    "jr3.date": "Février - Avril 2026",
    "jr3.h": "Bénévolat",
    "jr3.p": "Dyade Café - Rénovations, peinture, vaisselle et aide avec les patrons",
    "jr4.date": "Septembre 2026",
    "jr4.h": "Deuxième année de BUT",
    "jr4.p": "AlumnIUT, Scrum, PHP, Cryptographie, Qualité de développement et développement efficace",
  }
};

/* ---------- The switching logic  ---------- */

function getLang() {
  try { return localStorage.getItem("lang") === "fr" ? "fr" : "en"; }
  catch (e) { return "en"; }
}

function applyLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var text = T[lang][el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  });
  var btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.textContent = lang === "en" ? "FR" : "EN";   /* shows the language you can switch TO */
    btn.setAttribute("aria-label", T[lang]["lang.label"]);
    btn.setAttribute("lang", lang === "en" ? "fr" : "en");
  }
  /* CV: link to the French or English version */
  document.querySelectorAll('a[href*="Aubrie-Smith-CV"]').forEach(function (a) {
    a.setAttribute("href", a.getAttribute("href").replace(/Aubrie-Smith-CV(-fr)?\.pdf/, lang === "fr" ? "Aubrie-Smith-CV-fr.pdf" : "Aubrie-Smith-CV.pdf"));
  });
}

document.addEventListener("DOMContentLoaded", function () {
  applyLang(getLang());
  var btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.addEventListener("click", function () {
      var next = getLang() === "en" ? "fr" : "en";
      try { localStorage.setItem("lang", next); } catch (e) {}
      applyLang(next);
    });
  }
});
