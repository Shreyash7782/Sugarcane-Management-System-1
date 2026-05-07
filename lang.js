const data = {

  en: {
    heading: "Login",
    emailLabel: "Email Address",
    emailPlaceholder: "Enter email",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter password",
    rememberMe: "Remember me",
    forgotPassword: "Forgot password?",
    loginBtn: "Login"
  },

  hi: {
    heading: "लॉगिन",
    emailLabel: "ईमेल पता",
    emailPlaceholder: "ईमेल दर्ज करें",
    passwordLabel: "पासवर्ड",
    passwordPlaceholder: "पासवर्ड दर्ज करें",
    rememberMe: "मुझे याद रखें",
    forgotPassword: "पासवर्ड भूल गए?",
    loginBtn: "लॉगिन करें"
  }

};

function changeLang() {

  let lang = document.getElementById("lang").value;

  localStorage.setItem("lang", lang);

  applyLang(lang);
}

function applyLang(lang) {

  document.querySelectorAll("[data-key]").forEach(el => {

    let key = el.getAttribute("data-key");

    if (el.placeholder !== undefined && el.tagName === "INPUT") {
      el.placeholder = data[lang][key];
    } else {
      el.innerText = data[lang][key];
    }

  });

}

window.onload = function () {

  let lang = localStorage.getItem("lang") || "en";

  document.getElementById("lang").value = lang;

  applyLang(lang);

};

const data = {

  /* ---------------- ENGLISH ---------------- */

  en: {

    home: "Home",
    selectVariety: "Select Variety",
    cropPlan: "Crop Plan",
    spraySchedule: "Spray Schedule",
    fertilizerGuide: "Fertilizer Guide",
    helpContact: "Help Contact",

    logoutBtn: "LogOut Here..!",

    mainHeading:
      "Transforming Sugarcane Farming with AI Management System",

    introTitle: "Introduction",

    introText:
      "Welcome to our Sugarcane Crop Management Platform, a smart and reliable guide designed to help farmers grow healthier and more productive sugarcane crops.",

    varietyTitle: "Sugarcane Variety Information",

    varietyText:
      "The website provides information about different sugarcane varieties suitable for various soil types and climates.",

    prePlantTitle: "15 Days Pre-Planting Management",

    prePlantText:
      "Before planting sugarcane, proper land preparation and planning are important.",

    cropPlanTitle: "340-Day Complete Crop Plan",

    cropPlanText:
      "A detailed crop management plan is provided for the entire sugarcane growth period.",

    sprayTitle: "Preventive Spray Schedule",

    sprayText:
      "The platform guides farmers on preventive sprays required to protect crops.",

    fertilizerTitle: "Fertilizer Management Guide",

    fertilizerText:
      "Farmers can learn about proper fertilizer application.",

    supportTitle: "Problem Help and Support",

    supportText:
      "Farmers can contact experts and receive guidance.",

    footerText:
      "Copyright © 2026 Shreyash Kadam and Team. All Rights Reserved",


    /* LOGIN PAGE */

    heading: "Login",

    emailLabel: "Email Address",

    emailPlaceholder: "Enter email",

    passwordLabel: "Password",

    passwordPlaceholder: "Enter password",

    rememberMe: "Remember me",

    forgotPassword: "Forgot password?",

    loginBtn: "Login"

  },



  /* ---------------- HINDI ---------------- */

  hi: {

    home: "होम",

    selectVariety: "किस्म चुनें",

    cropPlan: "फसल योजना",

    spraySchedule: "स्प्रे शेड्यूल",

    fertilizerGuide: "उर्वरक गाइड",

    helpContact: "सहायता संपर्क",

    logoutBtn: "लॉगआउट करें",

    mainHeading:
      "एआई प्रबंधन प्रणाली के साथ गन्ना खेती में बदलाव",

    introTitle: "परिचय",

    introText:
      "हमारे गन्ना फसल प्रबंधन प्लेटफॉर्म में आपका स्वागत है।",

    varietyTitle: "गन्ना किस्म जानकारी",

    varietyText:
      "यह वेबसाइट विभिन्न गन्ना किस्मों की जानकारी प्रदान करती है।",

    prePlantTitle: "15 दिन पूर्व-रोपण प्रबंधन",

    prePlantText:
      "गन्ना लगाने से पहले भूमि की तैयारी महत्वपूर्ण है।",

    cropPlanTitle: "340-दिवसीय पूर्ण फसल योजना",

    cropPlanText:
      "पूरे गन्ना विकास काल के लिए विस्तृत योजना दी गई है।",

    sprayTitle: "निवारक स्प्रे शेड्यूल",

    sprayText:
      "यह प्लेटफॉर्म स्प्रे की जानकारी देता है।",

    fertilizerTitle: "उर्वरक प्रबंधन गाइड",

    fertilizerText:
      "किसान उचित उर्वरक उपयोग के बारे में सीख सकते हैं।",

    supportTitle: "समस्या सहायता और समर्थन",

    supportText:
      "किसान सहायता अनुभाग का उपयोग कर सकते हैं।",

    footerText:
      "कॉपीराइट © 2026 श्रेयश कदम और टीम। सर्वाधिकार सुरक्षित",


    /* LOGIN PAGE */

    heading: "लॉगिन",

    emailLabel: "ईमेल पता",

    emailPlaceholder: "ईमेल दर्ज करें",

    passwordLabel: "पासवर्ड",

    passwordPlaceholder: "पासवर्ड दर्ज करें",

    rememberMe: "मुझे याद रखें",

    forgotPassword: "पासवर्ड भूल गए?",

    loginBtn: "लॉगिन करें"

  }

};



/* ---------------- LANGUAGE CHANGE ---------------- */

function changeLang() {

  let lang = document.getElementById("lang").value;

  localStorage.setItem("lang", lang);

  applyLang(lang);

}



/* ---------------- APPLY LANGUAGE ---------------- */

function applyLang(lang) {

  document.querySelectorAll("[data-key]").forEach(el => {

    let key = el.getAttribute("data-key");

    /* INPUT PLACEHOLDER */

    if (el.placeholder !== undefined && el.tagName === "INPUT") {

      el.placeholder = data[lang][key];

    }

    /* NORMAL TEXT */

    else {

      el.innerText = data[lang][key];

    }

  });

}



/* ---------------- PAGE LOAD ---------------- */

window.onload = function () {

  let lang = localStorage.getItem("lang") || "en";

  let langDropdown = document.getElementById("lang");

  if (langDropdown) {

    langDropdown.value = lang;

  }

  applyLang(lang);

};