const translations = {
  ar: {
    brand: "القرآن الكريم",
    kicker: "هدى ونور وشفاء",
    title: "قُلْ هُوَ اللهُ أَحَدٌ",
    lead: "استمع واقرأ وتدبر، بخط عربي هادئ وتجربة صافية تجمعك بآيات كتاب الله.",
    read: "ابدأ القراءة",
    sources: "المصادر",
    verse: "وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ<br>وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ",
    verseRef: "سورة الكافرون • الآيات ٤-٥",
    chapters: "سورة",
    years: "عامًا من الوحي",
    parts: "جزءًا",
    aboutKicker: "عن الكتاب العظيم",
    aboutTitle: "اقرأه بعقل هادئ وقلب مفتوح",
    about1: "القرآن كلام الله المنزل على النبي محمد صلى الله عليه وسلم، وهو المصدر الأول للعقيدة والتشريع والهداية في الإسلام.",
    about2: "نزلت آياته على مراحل خلال نحو 23 عامًا، وأجمع المسلمون على حفظه وقراءته وتدبر معانيه على مر العصور.",
    noteLabel: "آية افتتاحية",
    openingVerse: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
    openingRef: "فاتحة الكتاب",
    pathKicker: "اختر طريقك",
    pathTitle: "ابدأ بخطوة واحدة",
    path1Title: "اقرأ الآيات",
    path1Copy: "سور وترجمات وصوتيات بواجهة واضحة.",
    path1Link: "فتح المصحف ←",
    path2Title: "افهم المعنى",
    path2Copy: "راجع التفسير والسياق قبل استخلاص المعنى.",
    path2Link: "تفسير ابن كثير ←",
    path3Title: "ابحث بعمق",
    path3Copy: "اختر المصدر المناسب للسؤال الذي تطرحه.",
    path3Link: "كل المصادر ←",
    sourcesKicker: "مراجع موثوقة",
    sourcesTitle: "أدوات للقراءة والتعلم",
    source1Meta: "قراءة وصوت وتفسير",
    source2Meta: "تفسير ابن كثير",
    source2Name: "جامعة الملك سعود",
    source3Meta: "معلومات عامة",
    source3Name: "ويكيبيديا العربية",
    footerBrand: "القرآن الكريم",
    backTop: "العودة للأعلى ↑"
  },
  en: {
    brand: "The Noble Quran",
    kicker: "Guidance, light, and healing",
    title: "Say, He is Allah, the One",
    lead: "Listen, read, and reflect with calm Arabic typography and a clear path to the words of the Quran.",
    read: "Start reading",
    sources: "Sources",
    verse: "Nor will you worship what I worship.<br>Nor will I worship what you worship.",
    verseRef: "Surah Al-Kafirun • Verses 4-5",
    chapters: "chapters",
    years: "years of revelation",
    parts: "parts",
    aboutKicker: "About the great book",
    aboutTitle: "Read with a calm mind and an open heart",
    about1: "The Quran is the word of God revealed to Prophet Muhammad, peace be upon him, and the primary source of belief, law, and guidance in Islam.",
    about2: "Its verses were revealed gradually over approximately 23 years. Muslims have preserved, recited, and reflected on its meanings throughout history.",
    noteLabel: "Opening verse",
    openingVerse: "In the name of Allah, the Most Compassionate, the Most Merciful",
    openingRef: "The Opening",
    pathKicker: "Choose your path",
    pathTitle: "Begin with one step",
    path1Title: "Read the verses",
    path1Copy: "Chapters, translations, and audio in a clear interface.",
    path1Link: "Open the Quran ←",
    path2Title: "Understand the meaning",
    path2Copy: "Consult trusted interpretation and context first.",
    path2Link: "Ibn Kathir tafsir ←",
    path3Title: "Explore deeply",
    path3Copy: "Choose the right source for your question.",
    path3Link: "View sources ←",
    sourcesKicker: "Trusted references",
    sourcesTitle: "Tools for reading and learning",
    source1Meta: "Reading, audio, and tafsir",
    source2Meta: "Tafsir of Ibn Kathir",
    source2Name: "King Saud University",
    source3Meta: "General information",
    source3Name: "Arabic Wikipedia",
    footerBrand: "The Noble Quran",
    backTop: "Back to top ↑"
  }
};

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const languageButtons = document.querySelectorAll("[data-lang]");

function applyLanguage(language) {
  const dictionary = translations[language];
  root.lang = language;
  root.dir = language === "ar" ? "rtl" : "ltr";
  document.title = language === "ar" ? "القرآن الكريم" : "The Noble Quran";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      if (key === "verse") {
        element.innerHTML = dictionary[key];
      } else {
        element.textContent = dictionary[key];
      }
    }
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  localStorage.setItem("quran-language", language);
  updateThemeButton();
}

function updateThemeButton() {
  const isDark = root.dataset.theme === "dark";
  const language = root.lang === "en" ? "en" : "ar";
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☾" : "☀";
  themeToggle.setAttribute(
    "aria-label",
    isDark
      ? (language === "ar" ? "تبديل إلى المظهر المضيء" : "Switch to light mode")
      : (language === "ar" ? "تبديل إلى المظهر الداكن" : "Switch to dark mode")
  );
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#0b1712" : "#f7f4ec";
  localStorage.setItem("quran-theme", theme);
  updateThemeButton();
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

applyTheme(localStorage.getItem("quran-theme") || "dark");
applyLanguage(localStorage.getItem("quran-language") || "ar");
