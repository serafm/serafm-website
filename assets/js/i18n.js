(function () {
  "use strict";

  const STORAGE_KEY = "serafm-lang";

  const translations = {
    en: {
      "meta.title": "Serafeim Themistokleous · Software Engineer",
      "meta.description": "Serafeim Themistokleous is a Software Engineer in Ioannina, Greece, building back-end systems in C++ and Java with Spring Boot, NATS, and Protocol Buffers.",
      "a11y.skip": "Skip to content",
      "a11y.openMenu": "Open navigation menu",
      "a11y.closeMenu": "Close navigation menu",
      "a11y.switchLang": "Switch language to Greek",
      "a11y.backToTop": "Back to top",
      "social.linkedin": "LinkedIn profile",
      "social.github": "GitHub profile",
      "social.strava": "Strava profile",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.resume": "Resume",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "hero.role": "Software Engineer",
      "hero.typed": "Everything that works eventually breaks...Live in the moment.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaContact": "Let's Collaborate",
      "about.title": "About Me",
      "about.photoAlt": "Portrait of Serafeim Themistokleous",
      "about.bio": "Hi there, my name is Serafeim! I am a Software Engineer with experience in C++ and Java back-end development, building reliable services with Spring Boot, NATS, and Protocol Buffers.",
      "about.now": "Now: Engineer at TeamViewer in Ioannina, Greece, building back-end services in C++ and Java.",
      "about.location": "Based in Ioannina, Greece",
      "about.education": "Integrated Master's (2025) · University of Ioannina",
      "about.hobby": "Runner & photographer keeping creativity sharp",
      "resume.title": "Resume",
      "resume.workTitle": "Work Experience",
      "resume.roleSE": "Software Engineer",
      "resume.locationGreece": "· Greece",
      "resume.dates2026": "January 2026 - Present",
      "resume.se2026": "Building and maintaining back-end services in C++ and Java, working on real-time data exchange between microservices with NATS and Protocol Buffers.",
      "resume.roleJunior": "Junior Software Engineer",
      "resume.datesJunior": "September 2024 - December 2025",
      "resume.juniorDesc": "Developed a critical C++ NATS service that enabled the successful launch of a new company feature, facilitating real-time data exchange with Java microservices using Protocol Buffers for message serialization and effectively handling approximately 5,000 messages/second.",
      "resume.roleIntern": "Software Engineering Intern",
      "resume.datesIntern": "March 2024 - August 2024",
      "resume.internDesc": "Worked on a back-end development in C++ for data migration, successfully transitioning a huge amount of data from ScyllaDB (NoSQL) to MSSQL for data consistency.",
      "resume.educationTitle": "Education",
      "resume.degree": "Integrated Master's in Computer Science & Engineering",
      "resume.university": "University of Ioannina, Greece",
      "resume.thesis": "Thesis: Implemented an R-Tree spatial indexing system in C++ to optimize Geo-spatial data querying.",
      "resume.lyceum": "Fotis Pittas Lyceum",
      "resume.lyceumLocation": "Famagusta, Cyprus",
      "resume.militaryTitle": "Military Service",
      "resume.militaryRole": "Special Forces",
      "resume.militaryOrg": "Cyprus Army",
      "resume.militaryDesc": "Completed national service in a Special Forces unit, strengthening resilience, leadership, and teamwork under pressure.",
      "resume.activitiesTitle": "Activities",
      "resume.runner": "Runner",
      "resume.runnerDesc": "Running is how I decompress, stay focused, and celebrate progress one kilometer at a time.",
      "resume.run21": "Ioannina Half Marathon 2025",
      "resume.run10": "Ioannina Lake Run 2024",
      "resume.run5a": "Ioannina Lake Run 2024",
      "resume.run5b": "Ioannina Lake Run 2023",
      "resume.run5c": "Run Greece Ioannina 2023",
      "resume.run30": "Ioannina Lake Run 2022",
      "resume.strava": "Follow the journey on Strava",
      "resume.photography": "Photography",
      "resume.photographyDesc": "Capturing moments through the lens with a focus on landscapes, portraits, and storytelling.",
      "resume.shutterstock": "Shutterstock Contributor Profile",
      "skills.title": "Skills",
      "skills.languagesTitle": "Programming Languages",
      "skills.frameworksTitle": "Frameworks & Tooling",
      "skills.dataTitle": "Data & Analytics",
      "skills.databasesTitle": "Databases",
      "skills.collabTitle": "Collaboration",
      "skills.spokenTitle": "Languages",
      "skills.teamwork": "Teamwork",
      "skills.problemSolving": "Problem Solving",
      "skills.communication": "Communication",
      "skills.fastLearning": "Fast Learning",
      "skills.greek": "Greek",
      "skills.greekLevel": "Native",
      "skills.english": "English",
      "skills.englishLevel": "Proficiency",
      "skills.russian": "Russian",
      "skills.russianLevel": "Beginner",
      "projects.title": "Projects",
      "projects.leksotirasTitle": "Λ.Ε.Κ Σωτήρας",
      "projects.leksotirasDesc": "Designed and launched a responsive website that highlights the history, mission, and events of the Veteran Special Forces association.",
      "projects.topkTitle": "Top-k Queries",
      "projects.topkDesc": "Explored advanced data structures for complex query processing, benchmarking approaches for ranked retrieval on large datasets.",
      "projects.classificationTitle": "Classification Methods",
      "projects.classificationDesc": "Implemented and compared supervised learning techniques to evaluate performance trade-offs across real-world datasets.",
      "projects.nearestTitle": "Document Nearest Neighbors",
      "projects.nearestDesc": "Developed scalable nearest-neighbor search pipelines to surface related articles within large document collections.",
      "projects.searchTitle": "Search Engine",
      "projects.searchDesc": "Built an information retrieval engine with Apache Lucene, supporting customizable ranking and phrase queries.",
      "projects.coursesTitle": "Courses Management Web App",
      "projects.coursesDesc": "Shipped a full-stack academic planning tool with enrollment flows, role-based access, and reporting dashboards.",
      "projects.visitSite": "Visit Site",
      "projects.viewRepo": "View Repository",
      "contact.title": "Contact",
      "contact.location": "Location",
      "contact.ioannina": "Ioannina, Greece",
      "contact.viewMaps": "View on Google Maps",
      "contact.email": "Email",
      "contact.copyEmail": "Copy Email",
      "contact.copied": "Copied to clipboard!",
      "contact.copyUnavailable": "Copy is not available on this browser",
      "contact.linkedin": "LinkedIn",
      "contact.connectLinkedin": "Connect on LinkedIn",
      "contact.github": "GitHub",
      "contact.exploreRepos": "Explore My Repositories",
      "footer.rights": "All rights reserved."
    },
    el: {
      "meta.title": "Σεραφείμ Θεμιστοκλέους · Μηχανικός Λογισμικού",
      "meta.description": "Ο Σεραφείμ Θεμιστοκλέους είναι Μηχανικός Λογισμικού στα Ιωάννινα, Ελλάδα, αναπτύσσοντας back-end συστήματα σε C++ και Java με Spring Boot, NATS και Protocol Buffers.",
      "a11y.skip": "Μετάβαση στο περιεχόμενο",
      "a11y.openMenu": "Άνοιγμα μενού πλοήγησης",
      "a11y.closeMenu": "Κλείσιμο μενού πλοήγησης",
      "a11y.switchLang": "Αλλαγή γλώσσας σε Αγγλικά",
      "a11y.backToTop": "Επιστροφή στην κορυφή",
      "social.linkedin": "Προφίλ LinkedIn",
      "social.github": "Προφίλ GitHub",
      "social.strava": "Προφίλ Strava",
      "nav.home": "Αρχική",
      "nav.about": "Σχετικά",
      "nav.resume": "Βιογραφικό",
      "nav.skills": "Δεξιότητες",
      "nav.projects": "Έργα",
      "nav.contact": "Επικοινωνία",
      "hero.role": "Μηχανικός Λογισμικού",
      "hero.typed": "Ό,τι λειτουργεί κάποια στιγμή χαλάει...Ζήσε τη στιγμή.",
      "hero.ctaProjects": "Δες τα Έργα",
      "hero.ctaContact": "Ας Συνεργαστούμε",
      "about.title": "Σχετικά με Εμένα",
      "about.photoAlt": "Πορτρέτο του Σεραφείμ Θεμιστοκλέους",
      "about.bio": "Γεια σας, με λένε Σεραφείμ! Είμαι Μηχανικός Λογισμικού με εμπειρία σε back-end ανάπτυξη σε C++ και Java, κατασκευάζοντας αξιόπιστες υπηρεσίες με Spring Boot, NATS και Protocol Buffers.",
      "about.now": "Τώρα: Μηχανικός στην TeamViewer στα Ιωάννινα, Ελλάδα, αναπτύσσοντας back-end υπηρεσίες σε C++ και Java.",
      "about.location": "Με έδρα τα Ιωάννινα, Ελλάδα",
      "about.education": "Ενοποιημένο Μεταπτυχιακό (2025) · Πανεπιστήμιο Ιωαννίνων",
      "about.hobby": "Δρομέας & φωτογράφος, κρατώντας τη δημιουργικότητα ζωντανή",
      "resume.title": "Βιογραφικό",
      "resume.workTitle": "Επαγγελματική Εμπειρία",
      "resume.roleSE": "Μηχανικός Λογισμικού",
      "resume.locationGreece": "· Ελλάδα",
      "resume.dates2026": "Ιανουάριος 2026 - Παρόν",
      "resume.se2026": "Συντηρώ και αναπτύσσω back-end υπηρεσίες σε C++ και Java, δουλεύοντας στην ανταλλαγή δεδομένων σε πραγματικό χρόνο μεταξύ microservices με NATS και Protocol Buffers.",
      "resume.roleJunior": "Junior Μηχανικός Λογισμικού",
      "resume.datesJunior": "Σεπτέμβριος 2024 - Δεκέμβριος 2025",
      "resume.juniorDesc": "Ανέπτυξα μια κρίσιμη υπηρεσία NATS σε C++ που επέτρεψε την επιτυχή κυκλοφορία ενός νέου χαρακτηριστικού της εταιρείας, διευκολύνοντας την ανταλλαγή δεδομένων σε πραγματικό χρόνο με Java microservices μέσω Protocol Buffers για σειριοποίηση μηνυμάτων και διαχειριζόμενη περίπου 5.000 μηνύματα/δευτερόλεπτο.",
      "resume.roleIntern": "Ασκούμενος Μηχανικός Λογισμικού",
      "resume.datesIntern": "Μάρτιος 2024 - Αύγουστος 2024",
      "resume.internDesc": "Εργάστηκα σε back-end ανάπτυξη σε C++ για μετανάστευση δεδομένων, μεταφέροντας με επιτυχία μεγάλο όγκο δεδομένων από ScyllaDB (NoSQL) σε MSSQL για συνέπεια δεδομένων.",
      "resume.educationTitle": "Εκπαίδευση",
      "resume.degree": "Ενοποιημένο Μεταπτυχιακό στην Επιστήμη Υπολογιστών & Μηχανικών",
      "resume.university": "Πανεπιστήμιο Ιωαννίνων, Ελλάδα",
      "resume.thesis": "Διπλωματική: Υλοποίηση συστήματος χωρικής ευρετηρίασης R-Tree σε C++ για βελτιστοποίηση χωρικών ερωτημάτων δεδομένων.",
      "resume.lyceum": "Λύκειο Φώτη Πίττα",
      "resume.lyceumLocation": "Αμμόχωστος, Κύπρος",
      "resume.militaryTitle": "Στρατιωτική Θητεία",
      "resume.militaryRole": "Ειδικές Δυνάμεις",
      "resume.militaryOrg": "Κυπριακός Στρατός",
      "resume.militaryDesc": "Ολοκλήρωσα τη στρατιωτική θητεία σε μονάδα Ειδικών Δυνάμεων, ενισχύοντας την ανθεκτικότητα, την ηγεσία και τη συνεργασία υπό πίεση.",
      "resume.activitiesTitle": "Δραστηριότητες",
      "resume.runner": "Δρομέας",
      "resume.runnerDesc": "Το τρέξιμο είναι ο τρόπος μου να χαλαρώνω, να μένω συγκεντρωμένος και να γιορτάζω την πρόοδο ένα χιλιόμετρο τη φορά.",
      "resume.run21": "Ημιμαραθώνιος Ιωαννίνων 2025",
      "resume.run10": "Ioannina Lake Run 2024",
      "resume.run5a": "Ioannina Lake Run 2024",
      "resume.run5b": "Ioannina Lake Run 2023",
      "resume.run5c": "Run Greece Ιωάννινα 2023",
      "resume.run30": "Ioannina Lake Run 2022",
      "resume.strava": "Ακολούθησε τη διαδρομή στο Strava",
      "resume.photography": "Φωτογραφία",
      "resume.photographyDesc": "Απαθανατίζω στιγμές μέσα από τον φακό, με έμφαση στα τοπία, τα πορτρέτα και την αφήγηση.",
      "resume.shutterstock": "Προφίλ Συνεισφέροντα στο Shutterstock",
      "skills.title": "Δεξιότητες",
      "skills.languagesTitle": "Γλώσσες Προγραμματισμού",
      "skills.frameworksTitle": "Πλαίσια & Εργαλεία",
      "skills.dataTitle": "Δεδομένα & Αναλυτική",
      "skills.databasesTitle": "Βάσεις Δεδομένων",
      "skills.collabTitle": "Συνεργασία",
      "skills.spokenTitle": "Γλώσσες",
      "skills.teamwork": "Ομαδικότητα",
      "skills.problemSolving": "Επίλυση Προβλημάτων",
      "skills.communication": "Επικοινωνία",
      "skills.fastLearning": "Γρήγορη Μάθηση",
      "skills.greek": "Ελληνικά",
      "skills.greekLevel": "Μητρική",
      "skills.english": "Αγγλικά",
      "skills.englishLevel": "Άριστη γνώση",
      "skills.russian": "Ρωσικά",
      "skills.russianLevel": "Αρχάριος",
      "projects.title": "Έργα",
      "projects.leksotirasTitle": "Λ.Ε.Κ Σωτήρας",
      "projects.leksotirasDesc": "Σχεδίασα και κυκλοφόρησα μια responsive ιστοσελίδα που αναδεικνύει την ιστορία, την αποστολή και τις εκδηλώσεις του συνδέσμου βετεράνων Ειδικών Δυνάμεων.",
      "projects.topkTitle": "Ερωτήματα Top-k",
      "projects.topkDesc": "Εξερεύνησα προηγμένες δομές δεδομένων για σύνθετη επεξεργασία ερωτημάτων, συγκρίνοντας προσεγγίσεις ταξινομημένης ανάκτησης σε μεγάλα σύνολα δεδομένων.",
      "projects.classificationTitle": "Μέθοδοι Ταξινόμησης",
      "projects.classificationDesc": "Υλοποίησα και σύγκρινα τεχνικές επιβλεπόμενης μάθησης για την αξιολόγηση συμβιβασμών απόδοσης σε πραγματικά σύνολα δεδομένων.",
      "projects.nearestTitle": "Πλησιέστεροι Γείτονες Εγγράφων",
      "projects.nearestDesc": "Ανέπτυξα κλιμακωτές ροές αναζήτησης πλησιέστερων γειτόνων για τον εντοπισμό σχετικών άρθρων σε μεγάλες συλλογές εγγράφων.",
      "projects.searchTitle": "Μηχανή Αναζήτησης",
      "projects.searchDesc": "Κατασκεύασα μια μηχανή ανάκτησης πληροφοριών με Apache Lucene, με υποστήριξη προσαρμοσμένης κατάταξης και ερωτημάτων φράσεων.",
      "projects.coursesTitle": "Εφαρμογή Διαχείρισης Μαθημάτων",
      "projects.coursesDesc": "Υλοποίησα μια full-stack εφαρμογή ακαδημαϊκού σχεδιασμού με ροές εγγραφών, έλεγχο πρόσβασης βάσει ρόλων και πίνακες αναφορών.",
      "projects.visitSite": "Επίσκεψη Ιστότοπου",
      "projects.viewRepo": "Προβολή Αποθετηρίου",
      "contact.title": "Επικοινωνία",
      "contact.location": "Τοποθεσία",
      "contact.ioannina": "Ιωάννινα, Ελλάδα",
      "contact.viewMaps": "Προβολή στους Χάρτες Google",
      "contact.email": "Email",
      "contact.copyEmail": "Αντιγραφή Email",
      "contact.copied": "Αντιγράφηκε στο πρόχειρο!",
      "contact.copyUnavailable": "Η αντιγραφή δεν είναι διαθέσιμη σε αυτό το πρόγραμμα περιήγησης",
      "contact.linkedin": "LinkedIn",
      "contact.connectLinkedin": "Σύνδεση στο LinkedIn",
      "contact.github": "GitHub",
      "contact.exploreRepos": "Εξερεύνηση Αποθετηρίων",
      "footer.rights": "Με επιφύλαξη παντός δικαιώματος."
    }
  };

  const getStoredLang = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && translations[stored]) {
        return stored;
      }
    } catch (error) {
      return "en";
    }
    return "en";
  };

  const currentLang = () => (document.documentElement.lang === "el" ? "el" : "en");

  const t = (key) => {
    const lang = currentLang();
    if (translations[lang] && translations[lang][key] !== undefined) {
      return translations[lang][key];
    }
    return translations.en[key] || "";
  };

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) {
        el.setAttribute("alt", dict[key]);
      }
    });

    const typed = document.querySelector(".typed");
    if (typed && dict["hero.typed"]) {
      typed.setAttribute("data-typed-items", dict["hero.typed"]);
    }

    if (dict["meta.title"]) {
      document.title = dict["meta.title"];
    }

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && dict["meta.description"]) {
      metaDescription.setAttribute("content", dict["meta.description"]);
    }

    const langLabel = document.getElementById("currentLang");
    if (langLabel) {
      langLabel.textContent = lang.toUpperCase();
    }

    const langSwitch = document.getElementById("languageSwitch");
    if (langSwitch) {
      langSwitch.setAttribute("aria-label", dict["a11y.switchLang"]);
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      return;
    }

    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang } }));
  };

  window.SiteI18n = {
    t,
    getLang: currentLang,
    apply: applyLanguage
  };

  applyLanguage(getStoredLang());

  const langSwitch = document.getElementById("languageSwitch");
  if (langSwitch) {
    langSwitch.addEventListener("click", () => {
      applyLanguage(currentLang() === "el" ? "en" : "el");
    });
  }
})();
