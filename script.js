
/* =========================================
   AKSARABARRA LABS
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
    });

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
      });
    });
  }


  // PRICING TABS
  const pricingTabs = document.querySelectorAll(".pricing-tab");
  const pricingContents = document.querySelectorAll(".pricing-content");

  pricingTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {

      const target = tab.getAttribute("data-tab");

      pricingTabs.forEach(function (item) {
        item.classList.remove("active");
      });

      pricingContents.forEach(function (content) {
        content.classList.remove("active");
      });

      tab.classList.add("active");

      const selectedContent = document.getElementById(target);

      if (selectedContent) {
        selectedContent.classList.add("active");
      }

    });
  });


  // AUTOMATIC FOOTER YEAR
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // LANGUAGE TRANSLATION
  const languageToggle = document.getElementById("languageToggle");

  let currentLanguage = "id";

  const translations = {

    en: {

      "nav-home": "Home",
      "nav-about": "About",
      "nav-services": "Services",
      "nav-portfolio": "Portfolio",
      "nav-pricing": "Price List",
      "nav-contact": "Contact",

      "hero-title": "Building Technology. Creating Possibilities.",
      "hero-description": "We develop Android applications, custom software, and websites designed to help businesses, organizations, and individuals grow through technology.",
      "hero-services": "Explore Services",
      "hero-contact": "Contact Us",

      "about-title": "Technology with Purpose.",
      "about-description": "Delivering digital solutions through technology development that is functional, relevant, and focused on real needs.",

      "services-title": "Our Services.",
      "services-description": "Technology development services for businesses, organizations, and individuals.",

      "portfolio-title": "Our Portfolio.",
      "portfolio-description": "Selected digital product development projects that represent our journey.",

      "pricing-title": "Price List & Service Catalog.",
      "pricing-description": "Estimated development prices based on project categories and complexity.",

      "contact-title": "Let's Create Possibilities.",
      "contact-description": "Have an application idea, digital product, or website project? Let's discuss the right technology solution for your needs."

    }

  };


  // APPLY TRANSLATIONS
  function applyLanguage(language) {

    const isEnglish = language === "en";

    const elements = {

      "hero-title": document.querySelector(".hero h1"),
      "hero-description": document.querySelector(".hero-text > p"),
      "hero-services": document.querySelector(".hero-actions .btn-primary"),
      "hero-contact": document.querySelector(".hero-actions .btn-outline"),

      "about-title": document.querySelector(".about-section .section-heading h2"),
      "about-description": document.querySelector(".about-section .section-heading > p"),

      "services-title": document.querySelector(".services-section .section-heading h2"),
      "services-description": document.querySelector(".services-section .section-heading > p"),

      "portfolio-title": document.querySelector(".portfolio-section .section-heading h2"),
      "portfolio-description": document.querySelector(".portfolio-section .section-heading > p"),

      "pricing-title": document.querySelector(".pricing-section .section-heading h2"),
      "pricing-description": document.querySelector(".pricing-section .section-heading > p"),

      "contact-title": document.querySelector(".contact-content h2"),
      "contact-description": document.querySelector(".contact-content > p")

    };


    // NAVIGATION
    document.querySelectorAll("[data-id]").forEach(function (element) {

      const key = element.getAttribute("data-id");

      if (isEnglish && translations.en[key]) {
        element.textContent = translations.en[key];
      } else {
        const originalLabels = {
          "nav-home": "Beranda",
          "nav-about": "Tentang",
          "nav-services": "Layanan",
          "nav-portfolio": "Portofolio",
          "nav-pricing": "Katalog Harga",
          "nav-contact": "Kontak"
        };

        element.textContent = originalLabels[key] || element.textContent;
      }

    });


    // HERO TITLE
    if (elements["hero-title"]) {
      elements["hero-title"].innerHTML = isEnglish
        ? 'Building Technology.<span>Creating Possibilities.</span>'
        : 'Membangun Teknologi.<span>Menciptakan Peluang.</span>';
    }

    if (elements["hero-description"]) {
      elements["hero-description"].textContent = isEnglish
        ? translations.en["hero-description"]
        : "Kami mengembangkan aplikasi Android, custom software, dan website yang dirancang untuk membantu bisnis, organisasi, dan individu berkembang melalui teknologi.";
    }

    if (elements["hero-services"]) {
      elements["hero-services"].textContent = isEnglish
        ? "Explore Services"
        : "Jelajahi Layanan";
    }

    if (elements["hero-contact"]) {
      elements["hero-contact"].textContent = isEnglish
        ? "Contact Us"
        : "Hubungi Kami";
    }


    // SECTION TITLES
    const sectionTitles = [
      ["about-title", "Technology with <span>Purpose.</span>", "Tentang AKSARABARRA Labs"],
      ["services-title", "Our <span>Services.</span>", "Layanan Kami"],
      ["portfolio-title", "Our <span>Portfolio.</span>", "Portofolio Kami"],
      ["pricing-title", "Price List & <span>Service Catalog.</span>", "Daftar Harga & <span>Katalog Layanan.</span>"],
      ["contact-title", "Let's Create <span>Possibilities.</span>", "Mari Ciptakan <span>Peluang.</span>"]
    ];

    sectionTitles.forEach(function (item) {

      const element = elements[item[0]];

      if (element) {
        element.innerHTML = isEnglish ? item[1] : item[2];
      }

    });


    // SECTION DESCRIPTIONS
    const descriptions = [
      [
        "about-description",
        translations.en["about-description"],
        "Menghadirkan solusi digital melalui pengembangan teknologi yang fungsional, relevan, dan berorientasi pada kebutuhan nyata."
      ],
      [
        "services-description",
        translations.en["services-description"],
        "Layanan pengembangan teknologi untuk berbagai kebutuhan bisnis, organisasi, dan personal."
      ],
      [
        "portfolio-description",
        translations.en["portfolio-description"],
        "Beberapa proyek pengembangan produk digital yang menjadi bagian dari perjalanan kami."
      ],
      [
        "pricing-description",
        translations.en["pricing-description"],
        "Estimasi harga layanan pengembangan berdasarkan kategori dan kompleksitas kebutuhan proyek."
      ],
      [
        "contact-description",
        translations.en["contact-description"],
        "Punya ide, kebutuhan aplikasi, atau rencana pengembangan website? Mari diskusikan dan temukan solusi teknologi yang tepat."
      ]
    ];

    descriptions.forEach(function (item) {

      const element = elements[item[0]];

      if (element) {
        element.textContent = isEnglish ? item[1] : item[2];
      }

    });


    // LANGUAGE BUTTON
    if (languageToggle) {
      languageToggle.textContent = isEnglish ? "ID" : "EN";
    }

    document.documentElement.lang = isEnglish ? "en" : "id";

  }


  // LANGUAGE BUTTON EVENT
  if (languageToggle) {

    languageToggle.addEventListener("click", function () {

      currentLanguage = currentLanguage === "id" ? "en" : "id";

      applyLanguage(currentLanguage);

    });

  }

});
