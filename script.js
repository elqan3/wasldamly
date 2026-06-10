const translations = {
  ar: {
    brand: "وصل دم",
    navBtn: "سجل اهتمامك",
    badge: "منصة ليبية للتبرع بالدم",
    heroTitle: "لأن كل دقيقة قد تنقذ حياة",
    heroDesc: "وصل دم منصة رقمية تهدف إلى ربط المتبرعين بالدم بالمحتاجين بسرعة وسهولة داخل ليبيا.",
    cta1: "انضم للقائمة المبكرة",
    cta2: "اعرف المزيد",

    aboutTitle: "ما هو وصل دم؟",
    aboutText: "منصة حديثة تهدف إلى تقليل وقت البحث عن متبرع دم وربط المحتاجين بالمتبرعين بسرعة وتنظيم.",

    feature1Title: " سرعة الوصول",
    feature1Text: "إيجاد متبرعين خلال ثوانٍ بدل ساعات.",

    feature2Title: " تنظيم البيانات",
    feature2Text: "فصيلة الدم + المدينة + حالة التبرع بشكل واضح.",

    feature3Title: " تأثير مجتمعي",
    feature3Text: "مشروع إنساني يهدف لإنقاذ الأرواح داخل ليبيا.",

    stat1: "فصائل دم",
    stat2: "جاهزية النظام",
    stat3: "مجاني",

    waitTitle: "كن من أوائل المستخدمين",
    waitText: "المشروع ما زال في التطوير، لكن يمكنك تسجيل اهتمامك الآن.",
    btnSubmit: "سجل اهتمامك",
    inputPlaceholder: "البريد الإلكتروني",

    footerDesc: "مشروع تقني ليبي يهدف إلى إنقاذ الأرواح عبر تسهيل الوصول إلى متبرعي الدم باستخدام التكنولوجيا.",
    contactTitle: "تواصل معي",
    footerFounder: "Founded and developed by Elqantri",
    email: "تواصل عبر البريد الإلكتروني"
  },

  en: {
    brand: "Wasl Dam",
    navBtn: "Join Interest List",
    badge: "Libyan Blood Donation Platform",
    heroTitle: "Because every minute can save a life",
    heroDesc: "Wasl Dam is a digital platform that connects blood donors with people in need quickly and easily across Libya.",
    cta1: "Join Early Access",
    cta2: "Learn More",

    aboutTitle: "What is Wasl Dam?",
    aboutText: "A modern platform designed to reduce the time needed to find blood donors and connect people faster and more efficiently.",

    feature1Title: " Fast Access",
    feature1Text: "Find donors within seconds instead of hours.",

    feature2Title: " Organized Data",
    feature2Text: "Blood type + city + availability in a clear structure.",

    feature3Title: " Social Impact",
    feature3Text: "A humanitarian project aimed at saving lives in Libya.",

    stat1: "Blood Types",
    stat2: "System Ready",
    stat3: "Free",

    waitTitle: "Be Among the First Users",
    waitText: "The project is still under development, but you can register your interest now.",
    btnSubmit: "Join List",
    inputPlaceholder: "Email Address",

    footerDesc: "A Libyan tech project aiming to save lives by simplifying access to blood donors.",
    contactTitle: "Contact Me",
    footerFounder: "Founded and developed by Elqantri",
    email: "Contact via Email"
  }
};

let currentLang = "ar";

const toggleBtn = document.getElementById("langToggle");

toggleBtn.addEventListener("click", () => {

  currentLang = currentLang === "ar" ? "en" : "ar";

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  toggleBtn.innerText = currentLang === "ar" ? "EN" : "AR";

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (translations[currentLang][key]) {
      el.innerText = translations[currentLang][key];
    }
  });

  // input placeholder fix
  document.querySelector('input[type="email"]').placeholder =
    translations[currentLang].inputPlaceholder;
});