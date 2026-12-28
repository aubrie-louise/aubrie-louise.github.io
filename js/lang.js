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
    "nav.cv": "Download my CV",
    "lang.label": "Switch to French",
    "footer.email": "Email",

    "title.home": "Aubrie Louise Smith | Portfolio",
    "title.about": "About me | Aubrie Louise Smith",
    "title.projects": "Projects | Aubrie Louise Smith",

    /* Home */
    "home.h1": "Hey, I’m Aubrie!",
    "home.lede": "I’m a web and software development student, an American who grew up in France. I build things for the web, make things with yarn and thread, and read more than is strictly reasonable.",
    "home.btn.about": "More about me",
    "home.btn.projects": "See my projects",
    "home.scroll": "Keep scrolling",
    "home.what.h2": "A little of what I do",
    "home.t1.h": "I build for the web",
    "home.t1.p": "I’m studying web and software development, and I like websites that are clear, tidy and kind to the person using them.",
    "home.t2.h": "I make with my hands",
    "home.t2.p": "Crochet, knitting, sewing, drawing from a model, and now embroidery. I love crafts where a pattern gives you a path and your hands decide the rest.",
    "home.t3.h": "I speak two languages",
    "home.t3.p": "I’m fluent in English and French, and I interpret between them at my church. It taught me to listen closely and explain things plainly.",
    "home.in.h2": "Come on in",
    "home.in.p": "Grab a hot chocolate or a mug of apple cider (I still can’t pick a favorite) and take a look around.",
    "home.in.btn": "Browse my projects",
    "home.in.cv": "or download my CV",

    /* About */
    "about.h1": "About me",
    "about.lede": "Hello, I’m Aubrie. I’m an American who grew up in France, which means I think in two languages and feel at home in both. I’m studying web and software development, and I like building things that are clear, careful and a little bit warm.",
    "about.make.h2": "Making things",
    "about.make.p": "Outside of code, I love what I call structured creativity: crochet, knitting, sewing and drawing from a model. I like crafts where a pattern gives you a path and your own hands decide how it turns out. Right now I’m learning embroidery, which is teaching me patience all over again.",
    "about.books.h2": "Between the lines",
    "about.books.intro": "Reading is where the cozy comes from. Some of my favorites:",
    "about.book1": "Six of Crows and Crooked Kingdom by Leigh Bardugo",
    "about.book2": "The Hunger Games by Suzanne Collins",
    "about.book3": "Me Before You by Jojo Moyes",
    "about.book4": "The Book Thief by Mark Zusack",
    "about.book5": "The Bible",
    "about.books.outro": "You’ll usually find me with a book and a mug of hot chocolate or hot apple cider. I still haven’t decided which one wins.",
    "about.lang.h2": "In two languages",
    "about.lang.p": "I’m fluent in English and French, and I serve as an interpreter for my church. Moving ideas from one language to another has taught me to listen closely and explain things plainly, and I bring both habits to my work as a developer.",

    /* Projects */
    "projects.h1": "Projects",
    "projects.lede": "A few things I’ve built so far.",
    "proj.shot": "Screenshot or photo",
    "proj.code": "View the code",
    "proj.live": "See it live",

    "proj1.name": "Dominion",
    "proj1.built": "Built with: Java, JavaFX",
    "proj1.desc": "An application to play the deck building game Dominion",
    "proj1.overview.context.1": "This is an application created to play the deck building game Dominion, specifically the ",
    "dominion.link": "Seaside expansion",
    "proj1.overview.context.2": ", built in the second semester of my computer science degree. It was done in pairs, and thus my partner and I were able to learn the basics of Git.",
    "proj1.overview.phases": "The project was done in 2 phases: the first one was fully backend where we were given an interface that was already done, and we had to implement all of the game logic and the individual functionalities of the cards. The second phase was much more GUI focused where we were given the game logic and tasked with making a user interface in Javafx that is ergonomic and easy to use.",
    "proj1.overview.contribution": "In terms of personal contribution, for the first phase I did roughly half of the cards and implemented most of the functionalities needed to make them work correctly (such as things relating to actions, coins or buys). For the second phase, I did part of the layout and multiple hide/see features, such as being able to see the cards on the Native Village mat when it's not empty if desired.",
    "proj1.learned": "This was my first big project, and I learned so much through it! As I mentioned earlier, it being a group project allowed for me to get more comfortable with the basics of using Git, and coding with another person in general. In both phases of the project, we had different parts of the code provided for us, meaning I was able to get experience building off of someone else's code, understanding it, and working with objects that were already there. We also were introduced the the JUnit framework, and so I was able to learn the importance of unit tests, especially for edge case scenarios that we don’t always think about first.",

    "proj2.name": "AlumnIUT",
    "proj2.built": "Built with: PHP, HTML, CSS, JavaScript, PostgreSQL",
    "proj2.desc": "A website for communication between the alumni and staff of IUT Montpellier-Sète",
    "proj2.overview.context": "This is a website built for the communication between the staff members and the alumni of IUT Montpellier-Sète.  The goal is to allow department representatives and PREA (Pôle Relations Entreprises et Alternance) members to have a list of alumni and to be able to post events for them (such as Round Tables, a need for an extra jury member, etc...). The alumni are able to create an account and then post job or internship offers that they know of, that will then be transmitted to the current students by the staff.",
    "proj2.overview.orga": "It is currently an ongoing project that will finish mid-January 2027, and is thus my third semester project. To build it, me and my team of 6 people are following the SCRUM methodology (as per our instructions from the faculty), and are working in sprints. The project is mainly built in PHP, with some elements of JavaScript, though that was only permitted for visual effects, not for logic, with a PostgreSQL database. We used an MVC architecture and progressively applied SOLID principles as design patterns as we learned them.",
    "proj2.overview.contribution": "Personally, I was mainly involved in database work, the setup of the permission system and some frontend design. I also contributed to the implementation of the multifactor authorization system as well as the filter system.",
    "proj2.learned": "Through this project I learned a lot about what it is to work using agile methods. We were given a client and had to do sprint reviews every 2-4 weeks (due to the fact that school breaks were sometimes in the middle of a sprint). This was an opportunity to put my theory classes into practice, in keeping up with daily meetings, having sprint retrospectives after the reviews with the client, keeping the Trello up to date. I was forced work on the project a little bit every day that could in order to keep up with the rhythm and complete everything we said we would. This was also an opportunity to sharpen my skills with Git. Since I was working in bigger team, we applied proper branch naming techniques, and spent a lot of time reviewing one another’s pull requests. I was thus able to get better at reading code with a critical eye and noticing potential bugs. Technically speaking, I got much more comfortable applying the SOLID principles and various design patterns.",

    "proj3.name": "Project three",
    "proj3.built": "Built with: (languages and tools)",
    "proj3.desc": "Write two or three sentences here: what the project does and who it’s for.",
    "proj3.overview": "Write a longer description here: what the project is, why you made it, and who it’s for.",
    "proj3.learned": "Write what you learned here: what was hard, what you’re proud of, and what you’d do differently.",

    "pj.back": "← Back to projects",
    "pj.gallery.h2": "Photos and screenshots",
    "pj.overview.h2": "About this project",
    "pj.learned.h2": "What I learned"
  },

  fr: {
    "nav.home": "Accueil",
    "nav.about": "À propos de moi",
    "nav.projects": "Projets",
    "nav.cv": "Télécharger mon CV",
    "lang.label": "Passer à l’anglais",
    "footer.email": "E-mail",

    "title.home": "Aubrie Louise Smith | Portfolio",
    "title.about": "À propos de moi | Aubrie Louise Smith",
    "title.projects": "Projets | Aubrie Louise Smith",

    /* Accueil */
    "home.h1": "Salut, je suis Aubrie!",
    "home.lede": "Je suis étudiante en développement web et logiciel, une Américaine qui a grandi en France. Je crée des choses pour le web, je fabrique des choses avec de la laine et du fil, et je lis plus que ce qui est raisonnable.",
    "home.btn.about": "En savoir plus sur moi",
    "home.btn.projects": "Voir mes projets",
    "home.scroll": "Faire défiler",
    "home.what.h2": "Un peu de ce que je fais",
    "home.t1.h": "Je crée pour le web",
    "home.t1.p": "J’étudie le développement web et logiciel, et j’aime les sites clairs, soignés et agréables pour celles et ceux qui les utilisent.",
    "home.t2.h": "Je crée de mes mains",
    "home.t2.p": "Crochet, tricot, couture, dessin d’après modèle, et maintenant la broderie. J’aime les activités où un patron trace le chemin et où mes mains décident du reste.",
    "home.t3.h": "Je parle deux langues",
    "home.t3.p": "Je parle couramment l’anglais et le français, et je fais l’interprète entre les deux dans mon église. Cela m’a appris à écouter attentivement et à expliquer simplement.",
    "home.in.h2": "Entrez, installez-vous",
    "home.in.p": "Prenez un chocolat chaud ou un grand verre de jus de pomme chaud (je n’arrive toujours pas à choisir) et faites le tour.",
    "home.in.btn": "Parcourir mes projets",
    "home.in.cv": "ou télécharger mon CV",

    /* À propos */
    "about.h1": "À propos de moi",
    "about.lede": "Bonjour, je m’appelle Aubrie. Je suis américaine et j’ai grandi en France, ce qui veut dire que je pense dans deux langues et que je me sens chez moi dans les deux. J’étudie le développement web et logiciel, et j’aime créer des choses claires, soignées et un peu chaleureuses.",
    "about.make.h2": "Créer de mes mains",
    "about.make.p": "En dehors du code, j’adore ce que j’appelle la créativité structurée : le crochet, le tricot, la couture et le dessin d’après modèle. J’aime les activités où un patron donne un chemin et où mes propres mains décident du résultat. En ce moment, j’apprends la broderie, qui m’enseigne la patience une fois de plus.",
    "about.books.h2": "Entre les lignes",
    "about.books.intro": "C’est la lecture qui donne ce côté douillet au site. Quelques-uns de mes livres préférés :",
    "about.book1": "Six of Crows et Crooked Kingdom",
    "about.book2": "Hunger Games",
    "about.book3": "Me Before You",
    "about.book4": "La Voleuse de livres",
    "about.book5": "La Bible",
    "about.books.outro": "Vous me trouverez souvent avec un livre et une tasse de chocolat chaud ou de jus de pomme chaud. Je n’ai toujours pas décidé lequel gagne.",
    "about.lang.h2": "En deux langues",
    "about.lang.p": "Je parle couramment l’anglais et le français, et je suis interprète pour mon église. Faire passer des idées d’une langue à l’autre m’a appris à écouter attentivement et à expliquer simplement, et j’applique ces deux habitudes à mon travail de développeuse.",

    /* Projets */
    "projects.h1": "Projets",
    "projects.lede": "Quelques réalisations jusqu’à présent.",
    "proj.shot": "Capture d’écran ou photo",
    "proj.code": "Voir le code",
    "proj.live": "Voir en ligne",

    "proj1.name": "Dominion",
    "proj1.built": "Technologies : Java, JavaFX",
    "proj1.desc": "Écrivez ici deux ou trois phrases : ce que fait le projet et pour qui il est fait.",
    "proj1.overview.context.1": "Il s’agit d’une application permettant de jouer à Dominion, un jeu de deck-building, avec notamment son ",
    "dominion.link": "extension Seaside",
    "proj1.overview.context.2": ". Je l’ai développée en binôme durant le second semestre de mon BUT Informatique, ce qui nous a permis d’apprendre les bases de Git.",
    "proj1.overview.phases": "Le projet a été réalisé en deux phases. La première était purement back-end : une interface nous était fournie, et nous devions implémenter la logique du jeu et le fonctionnement de chaque carte. La deuxième était davantage axée sur l’interface graphique : cette fois, la logique du jeu nous était fournie, et nous devions concevoir en JavaFX une interface ergonomique et facile à utiliser.",
    "proj1.overview.contribution":"En ce qui concerne les contributions individuelles, lors de la première phase, j’ai codé environ la moitié des cartes, ainsi que la plupart des fonctionnalités nécessaires à leur bon fonctionnement (par exemple, la mise à jour du nombre d’actions ou d’achats dont dispose le joueur). Pour la deuxième phase, j’ai réalisé une partie de la mise en page et plusieurs fonctionnalités de type « afficher/masquer », par exemple pour les cartes du plateau « Native Village » lorsqu’il n’est pas vide.",
    "proj1.learned": "C’était mon premier grand projet, et il m’a beaucoup appris ! Comme mentionné précédemment, le travail en groupe m’a permis de me familiariser avec Git et, tout simplement, de coder avec une autre personne. Comme une partie du code nous était fournie à chaque phase, j’ai aussi appris à comprendre le code de quelqu’un d’autre, à m’appuyer dessus et à travailler avec des objets existants. Enfin, nous avons écrit des tests unitaires avec JUnit, ce qui m’a fait découvrir l’importance de ces derniers, notamment pour les cas particuliers auxquels on ne pense pas au premier abord.",

    "proj2.name": "AlumnIUT",
    "proj2.built": "Technologies : PHP, HTML, CSS, JavaScript, PostgreSQL",
    "proj2.desc": "Écrivez ici deux ou trois phrases : ce que fait le projet et pour qui il est fait.",
    "proj2.overview": "Écrivez ici une description plus longue : ce qu’est le projet, pourquoi vous l’avez fait et pour qui il est fait.",
    "proj2.learned": "Écrivez ici ce que vous avez appris : ce qui était difficile, ce dont vous êtes fière et ce que vous feriez autrement.",

    "proj3.name": "Projet trois",
    "proj3.built": "Technologies : (langages et outils)",
    "proj3.desc": "Écrivez ici deux ou trois phrases : ce que fait le projet et pour qui il est fait.",
    "proj3.overview": "Écrivez ici une description plus longue : ce qu’est le projet, pourquoi vous l’avez fait et pour qui il est fait.",
    "proj3.learned": "Écrivez ici ce que vous avez appris : ce qui était difficile, ce dont vous êtes fière et ce que vous feriez autrement.",

    "pj.back": "← Retour aux projets",
    "pj.gallery.h2": "Photos et captures d’écran",
    "pj.overview.h2": "À propos de ce projet",
    "pj.learned.h2": "Ce que j’ai appris"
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
