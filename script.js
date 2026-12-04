const translations = {
  en: {
    navHome:"Home", navAbout:"About", navExperience:"Experience", navSkills:"Skills", navContact:"Contact",
    letsTalk:"Let's Talk ↗", role:"HR Manager & Sales Manager", hello:"HELLO, I'M",
    tagline:"Creative Mind. Modern Technology.",
    heroDescription:"I'm a passionate Fullstack Developer, focused on building modern, fast and scalable web applications.",
    viewSkills:"Explore My Skills ↘", downloadCv:"Download CV", birthYear:"Year of Birth",
    twoPositions:"2 Positions", currentRoles:"Current Roles", english:"English", languageSkills:"Language Skills",
    portfolioLabel:"PERSONAL PORTFOLIO", aboutEyebrow:"A LITTLE ABOUT ME", aboutTitle:"About Me",
    aboutIntro:"I was born in the Samarkand region of the Republic of Uzbekistan, and I still live in the city of Samarkand today.",
    birthTitle:"My Date and Place of Birth",
    birthText:"I was born on October 27, 2007, in Yangi Ariq MFY, located in the Samarkand region of Uzbekistan. My birthplace is an important part of my personal background. I have strong roots in this region, and I currently reside in the historic city of Samarkand, which is well known for its rich history, cultural heritage, and beautiful architecture.",
    workTitle:"My Current Work Experience",
    workText:"I currently hold two professional positions. I work as the Head of the Human Resources Department at ALCAN FINANCE AND INVESTMENTS, where I am involved in personnel management and administrative operations. Additionally, I work as a Sales Manager at ZIM-ZIM Company, where I focus on sales activities, customer relations, and business development.",
    goalsTitle:"My Personal Goals and Ambitions",
    goalsText:"I am a motivated and ambitious individual who is always eager to learn new skills, gain valuable experience, and develop professionally. My main goal is to build a successful career, expand my knowledge, and achieve excellence in everything I do.",
    experienceEyebrow:"WHAT I DO", experienceTitle:"Professional Experience",
    experienceIntro:"My experience and strengths in management, business communication and teamwork.",
    hrTitle:"Human Resources Management",
    hrText:"I have practical experience in human resources management, including preparing employment contracts, maintaining employee records, organizing recruitment processes, and managing official documentation. I also participate in administrative activities, coordinate personnel-related tasks, and help maintain an organized and productive working environment.",
    salesTitle:"Sales & Business Development",
    salesText:"I am actively involved in sales management, customer communication, product presentation, and business development. My work includes understanding customer needs, providing suitable solutions, maintaining professional relationships, and supporting sales operations. I also aim to improve customer satisfaction and contribute to business growth.",
    communicationTitle:"Communication & Leadership",
    communicationText:"I believe that effective communication, teamwork, and responsibility are essential for professional success. I enjoy coordinating tasks, exchanging ideas, working with different people, and finding solutions to workplace challenges. I am also continuously developing my leadership, organizational, and problem-solving skills.",
    skillsEyebrow:"MY TOOLKIT", skillsTitle:"Core Skills",
    skillsIntro:"Professional skills and competencies I have developed through my work experience.",
    adminTitle:"HR & Administration",
    adminText:"Human resources management, employee documentation, employment contracts, recruitment processes, staff administration, and preparation of official company documents. Experienced in organizing personnel records and handling administrative responsibilities.",
    customerTitle:"Sales & Customer Relations",
    customerText:"Sales management, customer communication, product presentation, negotiation, identifying customer needs, and building long-term business relationships. Focused on customer satisfaction and achieving sales objectives.",
    digitalTitle:"Digital & Technical Skills",
    digitalText:"Microsoft Office, professional document preparation, digital communication, basic web development, HTML, CSS, and JavaScript. Interested in technology, digital solutions, and continuously improving technical knowledge.",
    contactEyebrow:"HAVE A PROJECT IN MIND?", contactTitle:"Let's Work Together",
    contactText:"Open to professional opportunities, business collaborations, and new career challenges in HR management and sales.",
    contactButton:"Contact Me ↗", footerText:"Designed with purpose. Built with passion."
  },
  uz: {
    navHome:"Bosh sahifa", navAbout:"Men haqimda", navExperience:"Tajriba", navSkills:"Ko‘nikmalar", navContact:"Aloqa",
    letsTalk:"Bog‘lanish ↗", role:"Kadrlar bo‘limi rahbari va savdo menejeri", hello:"SALOM, MEN",
    tagline:"Ijodiy fikr. Zamonaviy texnologiya.",
    heroDescription:"Men zamonaviy, tezkor va kengaytiriladigan veb-ilovalar yaratishga qiziqadigan Fullstack dasturchiman.",
    viewSkills:"Ko‘nikmalarim ↘", downloadCv:"CV yuklab olish", birthYear:"Tug‘ilgan yil",
    twoPositions:"2 ta lavozim", currentRoles:"Hozirgi lavozimlar", english:"Ingliz tili", languageSkills:"Til ko‘nikmalari",
    portfolioLabel:"SHAXSIY PORTFOLIO", aboutEyebrow:"MEN HAQIMDA QISQACHA", aboutTitle:"Men haqimda",
    aboutIntro:"Men O‘zbekiston Respublikasi Samarqand viloyatida tug‘ilganman va hozir ham Samarqand shahrida yashayman.",
    birthTitle:"Tug‘ilgan sana va joyim",
    birthText:"Men 2007-yil 27-oktabr kuni O‘zbekistonning Samarqand viloyatidagi Yangi Ariq MFYda tug‘ilganman. Tug‘ilgan joyim shaxsiy hayotimning muhim bir qismidir. Men ushbu hudud bilan mustahkam aloqaga egaman va bugungi kunda boy tarixi, madaniy merosi hamda go‘zal me’morchiligi bilan mashhur Samarqand shahrida yashayman.",
    workTitle:"Hozirgi ish faoliyatim",
    workText:"Hozirda men ikki lavozimda faoliyat yuritaman. ALCAN FINANCE AND INVESTMENTS kompaniyasida Kadrlar bo‘limi rahbari sifatida xodimlarni boshqarish va ma’muriy ishlar bilan shug‘ullanaman. Bundan tashqari, ZIM-ZIM kompaniyasida savdo menejeri bo‘lib ishlayman. Ushbu lavozimda savdo jarayonlari, mijozlar bilan munosabatlar va biznesni rivojlantirishga e’tibor qarataman.",
    goalsTitle:"Shaxsiy maqsadlarim va intilishlarim",
    goalsText:"Men yangi ko‘nikmalarni o‘rganishga, foydali tajriba orttirishga va kasbiy jihatdan rivojlanishga intiladigan, maqsad sari harakat qiluvchi insonman. Asosiy maqsadim — muvaffaqiyatli kasb yo‘lini qurish, bilimlarimni kengaytirish va har bir ishimda yuqori natijalarga erishish.",
    experienceEyebrow:"FAOLIYATIM", experienceTitle:"Kasbiy tajribam",
    experienceIntro:"Boshqaruv, ishbilarmonlik muloqoti va jamoaviy faoliyat bo‘yicha tajribam hamda kuchli tomonlarim.",
    hrTitle:"Kadrlar boshqaruvi",
    hrText:"Kadrlar boshqaruvi bo‘yicha amaliy tajribaga egaman. Jumladan, mehnat shartnomalarini tayyorlash, xodimlar hujjatlarini yuritish, ishga qabul qilish jarayonlarini tashkil etish va rasmiy hujjatlar bilan ishlash. Shuningdek, ma’muriy faoliyatda qatnashaman, xodimlarga oid vazifalarni muvofiqlashtiraman hamda tartibli va samarali ish muhitini saqlashga hissa qo‘shaman.",
    salesTitle:"Savdo va biznesni rivojlantirish",
    salesText:"Savdoni boshqarish, mijozlar bilan muloqot qilish, mahsulotlarni taqdim etish va biznesni rivojlantirish jarayonlarida faol qatnashaman. Ishim mijozlar ehtiyojini tushunish, mos yechimlarni taklif qilish, professional munosabatlarni saqlash va savdo faoliyatini qo‘llab-quvvatlashni o‘z ichiga oladi. Mijozlar mamnunligini oshirish va biznes rivojiga hissa qo‘shishni maqsad qilaman.",
    communicationTitle:"Muloqot va yetakchilik",
    communicationText:"Samarali muloqot, jamoaviy ish va mas’uliyat kasbiy muvaffaqiyat uchun muhim deb hisoblayman. Vazifalarni muvofiqlashtirish, fikr almashish, turli insonlar bilan ishlash va ish jarayonidagi muammolarga yechim topishni yoqtiraman. Yetakchilik, tashkilotchilik va muammolarni hal qilish ko‘nikmalarimni muntazam rivojlantirib boraman.",
    skillsEyebrow:"MENING KO‘NIKMALARIM", skillsTitle:"Asosiy ko‘nikmalar",
    skillsIntro:"Ish tajribam davomida shakllantirgan kasbiy ko‘nikma va malakalarim.",
    adminTitle:"Kadrlar va ma’muriy boshqaruv",
    adminText:"Kadrlar boshqaruvi, xodimlar hujjatlari, mehnat shartnomalari, ishga qabul qilish jarayonlari, xodimlar ma’muriyati va kompaniyaning rasmiy hujjatlarini tayyorlash. Xodimlar ma’lumotlarini tartibli yuritish va ma’muriy vazifalarni bajarish tajribasi.",
    customerTitle:"Savdo va mijozlar bilan ishlash",
    customerText:"Savdoni boshqarish, mijozlar bilan muloqot, mahsulot taqdimoti, muzokaralar, mijozlar ehtiyojini aniqlash va uzoq muddatli ishbilarmonlik aloqalarini yo‘lga qo‘yish. Mijozlar mamnunligi va savdo maqsadlariga erishishga e’tibor qarataman.",
    digitalTitle:"Raqamli va texnik ko‘nikmalar",
    digitalText:"Microsoft Office, professional hujjatlar tayyorlash, raqamli muloqot, veb-dasturlash asoslari, HTML, CSS va JavaScript. Texnologiyalar va raqamli yechimlarga qiziqaman hamda texnik bilimlarimni muntazam oshirib boraman.",
    contactEyebrow:"LOYIHANGIZ BORMI?", contactTitle:"Birgalikda ishlaylik",
    contactText:"Kadrlar boshqaruvi va savdo yo‘nalishlarida yangi kasbiy imkoniyatlar, biznes hamkorliklari va yangi vazifalarga ochiqman.",
    contactButton:"Men bilan bog‘laning ↗", footerText:"Maqsad bilan yaratilgan. Ishtiyoq bilan qurilgan."
  }
};

let currentLanguage = "en";
const languageButton = document.getElementById("languageToggle");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translatedText = translations[language][key];
    if (translatedText) element.textContent = translatedText;
  });
  languageButton.textContent = language === "en" ? "UZ" : "EN";
  languageButton.setAttribute("aria-label", language === "en" ? "Switch to Uzbek" : "Switch to English");
}

languageButton.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "uz" : "en");
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
setLanguage("en");
