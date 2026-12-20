
let selectedLanguage = "English";

const menus = {
  English: [
    "Market Updates",
    "Stock Education",
    "F&O Education",
    "Help & Support",
    "Company Disclosures & Announcements"
  ],
  Tamil: [
    "சந்தை நிலவரம்",
    "பங்குச் சந்தை கல்வி",
    "ஃபியூச்சர்ஸ் மற்றும் ஆப்ஷன்ஸ் கல்வி",
    "உதவி மற்றும் ஆதரவு",
    "நிறுவன அறிவிப்புகள்"
  ]
};

// STOCK EDUCATION
const educationTopics = [
  {
    en: "What is a Share?",
    ta: "பங்கு என்றால் என்ன?",
    explanationEn: "A share represents a small ownership portion of a company. When you own shares, you become a shareholder. Share prices can rise or fall, and you may lose money.",
    explanationTa: "ஒரு நிறுவனத்தின் சிறிய உரிமைப் பங்கைக் குறிக்கிறது ஒரு பங்கு. பங்குகளை வைத்திருப்பவர் பங்குதாரர் எனப்படுவார். பங்குகளின் விலை உயரலாம் அல்லது குறையலாம். பண இழப்பும் ஏற்படலாம்."
  },
  {
    en: "What are NSE and BSE?",
    ta: "NSE மற்றும் BSE என்றால் என்ன?",
    explanationEn: "NSE and BSE are major stock exchanges in India. They provide platforms where eligible securities can be traded through registered brokers.",
    explanationTa: "NSE மற்றும் BSE ஆகியவை இந்தியாவின் முக்கிய பங்குச் சந்தைகள். பதிவு செய்யப்பட்ட தரகர்கள் மூலம் பங்குகள் உள்ளிட்ட பத்திரங்களை வர்த்தகம் செய்ய இவை தளங்களை வழங்குகின்றன."
  },
  {
    en: "What is an IPO?",
    ta: "IPO என்றால் என்ன?",
    explanationEn: "IPO stands for Initial Public Offering. It is when a company offers its shares to the public for the first time. An IPO carries investment risks.",
    explanationTa: "IPO என்பது Initial Public Offering என்பதன் சுருக்கம். ஒரு நிறுவனம் முதன்முறையாக பொதுமக்களுக்கு தனது பங்குகளை வழங்கும் செயல்முறை இது. IPO முதலீட்டிலும் ஆபத்துகள் உள்ளன."
  },
  {
    en: "What is a Demat Account?",
    ta: "Demat கணக்கு என்றால் என்ன?",
    explanationEn: "A Demat account holds securities such as shares in electronic form. It is provided through a registered Depository Participant connected to NSDL or CDSL.",
    explanationTa: "பங்குகள் போன்ற பத்திரங்களை மின்னணு வடிவில் பாதுகாக்கும் கணக்கு Demat கணக்கு எனப்படும். NSDL அல்லது CDSL உடன் இணைந்த பதிவு செய்யப்பட்ட நிறுவனம் மூலம் இந்தக் கணக்கு வழங்கப்படுகிறது."
  },
  {
    en: "Fundamental Analysis",
    ta: "அடிப்படை பகுப்பாய்வு",
    explanationEn: "Fundamental analysis studies a company's financial health and business performance. It includes revenue, profit, debt, cash flow and industry conditions. It cannot guarantee future returns.",
    explanationTa: "ஒரு நிறுவனத்தின் நிதிநிலை மற்றும் வணிக செயல்பாட்டை ஆய்வு செய்வது அடிப்படை பகுப்பாய்வு ஆகும். வருவாய், லாபம், கடன், பணப்புழக்கம் மற்றும் தொழில் நிலை ஆகியவை இதில் அடங்கும். எதிர்கால லாபத்திற்கு உத்தரவாதம் இல்லை."
  },
  {
    en: "Technical Analysis",
    ta: "தொழில்நுட்ப பகுப்பாய்வு",
    explanationEn: "Technical analysis studies historical prices and trading volumes using charts and indicators. It helps understand market behaviour but cannot predict prices with certainty.",
    explanationTa: "விலை வரைபடங்கள் மற்றும் வர்த்தக அளவுகளைப் பயன்படுத்தி சந்தையின் கடந்தகால இயக்கத்தை ஆய்வு செய்வது தொழில்நுட்ப பகுப்பாய்வு ஆகும். இது விலையை உறுதியாக கணிக்காது."
  },
  {
    en: "Risk Management",
    ta: "இடர் மேலாண்மை",
    explanationEn: "Risk management means understanding and controlling possible financial losses. Diversification, careful position sizing and avoiding money you cannot afford to lose are important.",
    explanationTa: "பண இழப்பு ஏற்படும் அபாயத்தைப் புரிந்து கட்டுப்படுத்துவது இடர் மேலாண்மை ஆகும். முதலீடுகளைப் பல்வகைப்படுத்துதல் மற்றும் இழக்க முடியாத பணத்தை முதலீடு செய்யாமல் இருப்பது முக்கியம்."
  }
];

// FUTURES AND OPTIONS EDUCATION
const foTopics = [
  {
    en: "What are Futures?",
    ta: "Futures என்றால் என்ன?",
    enText: "A Futures contract is an agreement to buy or sell an underlying asset at a specified price on a future date. Futures involve leverage and can cause substantial losses.",
    taText: "Futures ஒப்பந்தம் என்பது எதிர்காலத்தில் குறிப்பிட்ட தேதியில் ஒரு சொத்தை நிர்ணயிக்கப்பட்ட விலையில் வாங்க அல்லது விற்கும் ஒப்பந்தமாகும். இதில் அதிக ஆபத்தும் பண இழப்பும் ஏற்படலாம்."
  },
  {
    en: "What are Options?",
    ta: "Options என்றால் என்ன?",
    enText: "An Options contract gives the buyer the right, but not the obligation, to buy or sell an underlying asset at a specified strike price before or on expiry, subject to contract terms.",
    taText: "Options ஒப்பந்தம் என்பது ஒப்பந்த விதிகளுக்கு உட்பட்டு, குறிப்பிட்ட Strike Price விலையில் ஒரு சொத்தை வாங்க அல்லது விற்கும் உரிமையை வழங்குகிறது. வாங்குபவருக்கு கட்டாயம் இல்லை."
  },
  {
    en: "What is a Call Option?",
    ta: "Call Option என்றால் என்ன?",
    enText: "A Call Option gives its buyer the right, but not the obligation, to buy the underlying asset at the strike price under the contract terms. The buyer pays a premium.",
    taText: "Call Option என்பது ஒப்பந்த விதிகளின்படி Strike Price விலையில் அடிப்படை சொத்தை வாங்கும் உரிமையை வழங்குகிறது. இதற்காக வாங்குபவர் Premium செலுத்துகிறார்."
  },
  {
    en: "What is a Put Option?",
    ta: "Put Option என்றால் என்ன?",
    enText: "A Put Option gives its buyer the right, but not the obligation, to sell the underlying asset at the strike price under the contract terms. The buyer pays a premium.",
    taText: "Put Option என்பது ஒப்பந்த விதிகளின்படி Strike Price விலையில் அடிப்படை சொத்தை விற்கும் உரிமையை வழங்குகிறது. இதற்காக வாங்குபவர் Premium செலுத்துகிறார்."
  },
  {
    en: "What is Strike Price?",
    ta: "Strike Price என்றால் என்ன?",
    enText: "The Strike Price is the price specified in an Options contract at which the underlying asset may be bought or sold when exercising the option.",
    taText: "Options ஒப்பந்தத்தில் குறிப்பிடப்படும் விலையே Strike Price ஆகும். அந்த விலையில் ஒப்பந்த விதிகளின்படி அடிப்படை சொத்தை வாங்க அல்லது விற்க முடியும்."
  },
  {
    en: "What is Expiry Date?",
    ta: "Expiry Date என்றால் என்ன?",
    enText: "The Expiry Date is the last date on which an Options or Futures contract remains valid. Contract settlement and expiry rules depend on the exchange specifications.",
    taText: "Futures அல்லது Options ஒப்பந்தம் செல்லுபடியாக இருக்கும் கடைசி தேதியே Expiry Date ஆகும். ஒப்பந்தத்தின் முடிவு மற்றும் தீர்வு விதிகள் சந்தை விதிமுறைகளைப் பொறுத்தது."
  },
  {
    en: "What is Option Premium?",
    ta: "Option Premium என்றால் என்ன?",
    enText: "Option Premium is the price paid by the buyer to purchase an Options contract. The buyer may lose the entire premium. An option seller can face much larger risks.",
    taText: "Options ஒப்பந்தத்தை வாங்குபவர் செலுத்தும் விலையே Option Premium ஆகும். வாங்குபவர் முழு Premium தொகையையும் இழக்கலாம். விற்பவருக்கு அதைவிட அதிக ஆபத்து இருக்கலாம்."
  },
  {
    en: "F&O Risk Management",
    ta: "F&O இடர் மேலாண்மை",
    enText: "F&O trading is highly risky. Understand leverage, margin, liquidity, expiry and possible losses. Never trade with borrowed money or money needed for essential expenses. No strategy guarantees profit.",
    taText: "F&O வர்த்தகம் அதிக ஆபத்துடையது. Leverage, Margin, Liquidity, Expiry மற்றும் பண இழப்புகளைப் புரிந்துகொள்ளுங்கள். கடன் பணத்தையோ அத்தியாவசிய செலவுக்கான பணத்தையோ பயன்படுத்த வேண்டாம். எந்த உத்தியும் லாபத்திற்கு உத்தரவாதம் அளிக்காது."
  }
];

// HELP AND SUPPORT
const helpTopics = [
  {
    en: "Frequently Asked Questions",
    ta: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    enText: "Q: What is a stock market? A: It is a marketplace where securities are bought and sold. Q: Is investing risk-free? A: No. You can lose money. Q: Can beginners learn investing? A: Yes, by studying the basics and risks first.",
    taText: "கே: பங்குச் சந்தை என்றால் என்ன? ப: பங்குகள் மற்றும் பிற பத்திரங்கள் வாங்கி விற்கப்படும் சந்தை. கே: முதலீட்டில் ஆபத்து இல்லையா? ப: இல்லை. பண இழப்பு ஏற்படலாம். கே: தொடக்கநிலையினர் கற்றுக்கொள்ளலாமா? ப: ஆம். முதலில் அடிப்படைகள் மற்றும் ஆபத்துகளைக் கற்றுக்கொள்ள வேண்டும்."
  },
  {
    en: "Demat Account Help",
    ta: "Demat கணக்கு உதவி",
    enText: "A Demat account holds securities electronically. You can open one through a SEBI-registered Depository Participant. Check account charges, annual maintenance fees and service terms before opening an account.",
    taText: "Demat கணக்கில் பங்குகள் போன்ற பத்திரங்கள் மின்னணு வடிவில் வைக்கப்படுகின்றன. SEBI பதிவு செய்த Depository Participant மூலம் கணக்கைத் தொடங்கலாம். கணக்கு கட்டணம், வருடாந்திர பராமரிப்பு கட்டணம் மற்றும் சேவை விதிகளை முன்கூட்டியே சரிபார்க்கவும்."
  },
  {
    en: "Stock Market Terminology",
    ta: "பங்குச் சந்தை சொற்கள்",
    enText: "Share: Ownership in a company. Bull Market: A period of generally rising prices. Bear Market: A period of generally falling prices. Dividend: A distribution made by a company to eligible shareholders. Volume: The quantity traded.",
    taText: "Share: ஒரு நிறுவனத்தின் உரிமைப் பங்கு. Bull Market: பொதுவாக விலைகள் உயரும் சந்தை நிலை. Bear Market: பொதுவாக விலைகள் குறையும் சந்தை நிலை. Dividend: தகுதியுள்ள பங்குதாரர்களுக்கு நிறுவனம் வழங்கும் தொகை. Volume: வர்த்தகம் செய்யப்பட்ட அளவு."
  },
  {
    en: "Investor Complaints & Grievances",
    ta: "முதலீட்டாளர் புகார்கள் மற்றும் குறைகள்",
    enText: "For eligible securities-market complaints, first approach the concerned broker or company. You can also use SEBI's official SCORES grievance redressal platform. Keep your transaction records and complaint reference numbers.",
    taText: "பங்குச் சந்தை தொடர்பான புகார்களுக்கு முதலில் சம்பந்தப்பட்ட தரகர் அல்லது நிறுவனத்தை அணுகவும். SEBI-யின் அதிகாரப்பூர்வ SCORES புகார் தீர்வு தளத்தையும் பயன்படுத்தலாம். பரிவர்த்தனை பதிவுகள் மற்றும் புகார் எண்களைப் பாதுகாப்பாக வைத்திருக்கவும்."
  },
  {
    en: "Official Support Websites",
    ta: "அதிகாரப்பூர்வ உதவி இணையதளங்கள்",
    enText: "Use the official NSE, BSE and SEBI websites for verified information. Never share your OTP, password or trading PIN with anyone.",
    taText: "உறுதிப்படுத்தப்பட்ட தகவல்களுக்கு NSE, BSE மற்றும் SEBI அதிகாரப்பூர்வ இணையதளங்களைப் பயன்படுத்தவும். உங்கள் OTP, கடவுச்சொல் அல்லது Trading PIN-ஐ யாரிடமும் பகிர வேண்டாம்."
  }
];

// LANGUAGE SELECTION
function selectLanguage(language) {
  selectedLanguage = language;

  document.getElementById("language").hidden = true;
  document.getElementById("menu").hidden = false;

  document.getElementById("menuTitle").textContent =
    language === "Tamil"
      ? "உங்களுக்கு தேவையான சேவையைத் தேர்வு செய்யவும்"
      : "Please select a service";

  menus[language].forEach((service, index) => {
    document.getElementById(`service${index}`).textContent = service;
  });

  document.getElementById("message").replaceChildren();
}

// COMMON FUNCTIONS
function addHeading(message, heading) {
  const title = document.createElement("p");
  title.textContent = heading;
  message.appendChild(title);
}

function addLinks(message, links) {
  const list = document.createElement("ul");

  links.forEach((link) => {
    const item = document.createElement("li");
    const anchor = document.createElement("a");

    anchor.textContent = link.name;
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    item.appendChild(anchor);
    list.appendChild(item);
  });

  message.appendChild(list);
}

function addBackButton(message, callback, text) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.addEventListener("click", callback);
  message.appendChild(button);
}

// STOCK EDUCATION MENU
function showEducation() {
  const message = document.getElementById("message");
  message.replaceChildren();

  addHeading(
    message,
    selectedLanguage === "Tamil"
      ? "கற்றுக்கொள்ள ஒரு தலைப்பைத் தேர்ந்தெடுக்கவும்:"
      : "Choose a topic to learn:"
  );

  educationTopics.forEach((topic, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent =
      selectedLanguage === "Tamil" ? topic.ta : topic.en;

    button.style.display = "block";
    button.style.margin = "8px 0";

    button.addEventListener("click", () => {
      showEducationTopic(index);
    });

    message.appendChild(button);
  });
}

function showEducationTopic(index) {
  const message = document.getElementById("message");
  const topic = educationTopics[index];

  message.replaceChildren();

  addHeading(
    message,
    selectedLanguage === "Tamil" ? topic.ta : topic.en
  );

  const explanation = document.createElement("p");
  explanation.textContent =
    selectedLanguage === "Tamil"
      ? topic.explanationTa
      : topic.explanationEn;

  message.appendChild(explanation);

  const disclaimer = document.createElement("p");
  disclaimer.textContent =
    selectedLanguage === "Tamil"
      ? "குறிப்பு: இது கல்வி நோக்கத்திற்காக மட்டுமே. முதலீட்டு ஆலோசனை அல்ல."
      : "Note: Educational information only. This is not investment advice.";

  message.appendChild(disclaimer);

  addBackButton(
    message,
    showEducation,
    selectedLanguage === "Tamil"
      ? "← தலைப்புகளுக்குத் திரும்பு"
      : "← Back to Topics"
  );
}

// F&O EDUCATION MENU
function showFOEducation() {
  const message = document.getElementById("message");
  message.replaceChildren();

  addHeading(
    message,
    selectedLanguage === "Tamil"
      ? "F&O பாடத்தைத் தேர்ந்தெடுக்கவும்:"
      : "Choose an F&O Lesson:"
  );

  foTopics.forEach((topic, index) => {
    const button = document.createElement("button");
    button.type = "button";

    button.textContent =
      selectedLanguage === "Tamil" ? topic.ta : topic.en;

    button.style.display = "block";
    button.style.margin = "8px 0";

    button.addEventListener("click", () => {
      showFOTopic(index);
    });

    message.appendChild(button);
  });

  const warning = document.createElement("p");
  warning.textContent =
    selectedLanguage === "Tamil"
      ? "எச்சரிக்கை: F&O வர்த்தகத்தில் கணிசமான பண இழப்பு ஏற்படலாம்."
      : "Warning: F&O trading can result in substantial financial losses.";

  message.appendChild(warning);
}

function showFOTopic(index) {
  const message = document.getElementById("message");
  const topic = foTopics[index];

  message.replaceChildren();

  addHeading(
    message,
    selectedLanguage === "Tamil" ? topic.ta : topic.en
  );

  const explanation = document.createElement("p");
  explanation.textContent =
    selectedLanguage === "Tamil" ? topic.taText : topic.enText;

  message.appendChild(explanation);

  const disclaimer = document.createElement("p");
  disclaimer.textContent =
    selectedLanguage === "Tamil"
      ? "குறிப்பு: இது கல்வி நோக்கத்திற்காக மட்டுமே. வாங்க அல்லது விற்கும் பரிந்துரை அல்ல. F&O வர்த்தகம் அதிக ஆபத்துடையது."
      : "Note: Educational information only. This is not a buy or sell recommendation. F&O trading is highly risky.";

  message.appendChild(disclaimer);

  addBackButton(
    message,
    showFOEducation,
    selectedLanguage === "Tamil"
      ? "← F&O தலைப்புகளுக்குத் திரும்பு"
      : "← Back to F&O Topics"
  );
}

// HELP AND SUPPORT MENU
function showHelpTopics() {
  const message = document.getElementById("message");
  message.replaceChildren();

  addHeading(
    message,
    selectedLanguage === "Tamil"
      ? "உதவி தலைப்பைத் தேர்ந்தெடுக்கவும்:"
      : "Choose a Help & Support Topic:"
  );

  helpTopics.forEach((topic, index) => {
    const button = document.createElement("button");
    button.type = "button";

    button.textContent =
      selectedLanguage === "Tamil" ? topic.ta : topic.en;

    button.style.display = "block";
    button.style.margin = "8px 0";

    button.addEventListener("click", () => {
      showHelpTopic(index);
    });

    message.appendChild(button);
  });
}

// INDIVIDUAL HELP TOPIC
function showHelpTopic(index) {
  const message = document.getElementById("message");
  const topic = helpTopics[index];

  message.replaceChildren();

  addHeading(
    message,
    selectedLanguage === "Tamil" ? topic.ta : topic.en
  );

  const explanation = document.createElement("p");
  explanation.textContent =
    selectedLanguage === "Tamil" ? topic.taText : topic.enText;

  message.appendChild(explanation);

  if (index === 3) {
    addLinks(message, [
      {
        name: "SEBI SCORES - Investor Complaints",
        url: "https://scores.sebi.gov.in/"
      },
      {
        name: "SEBI Official Website",
        url: "https://www.sebi.gov.in/"
      }
    ]);
  }

  if (index === 4) {
    addLinks(message, [
      {
        name: "NSE Official Website",
        url: "https://www.nseindia.com/"
      },
      {
        name: "BSE Official Website",
        url: "https://www.bseindia.com/"
      },
      {
        name: "SEBI Official Website",
        url: "https://www.sebi.gov.in/"
      }
    ]);
  }

  const disclaimer = document.createElement("p");
  disclaimer.textContent =
    selectedLanguage === "Tamil"
      ? "குறிப்பு: இது பொதுவான கல்வித் தகவல் மட்டுமே."
      : "Note: This is general educational information only.";

  message.appendChild(disclaimer);

  addBackButton(
    message,
    showHelpTopics,
    selectedLanguage === "Tamil"
      ? "← உதவி தலைப்புகளுக்குத் திரும்பு"
      : "← Back to Help Topics"
  );
}

// MAIN SERVICES
function showService(index) {
  const message = document.getElementById("message");
  message.replaceChildren();

  const tamil = selectedLanguage === "Tamil";

  // MARKET UPDATES
  if (index === 0) {
    addHeading(
      message,
      tamil
        ? "அதிகாரப்பூர்வ சந்தை இணையதளங்கள்:"
        : "Official Stock Market Websites:"
    );

    addLinks(message, [
      {
        name: tamil ? "NSE - அதிகாரப்பூர்வ இணையதளம்" : "NSE - Official Website",
        url: "https://www.nseindia.com/"
      },
      {
        name: tamil ? "BSE - அதிகாரப்பூர்வ இணையதளம்" : "BSE - Official Website",
        url: "https://www.bseindia.com/"
      },
      {
        name: tamil ? "SEBI - அதிகாரப்பூர்வ அறிவிப்புகள்" : "SEBI - Official Updates",
        url: "https://www.sebi.gov.in/"
      }
    ]);

    const note = document.createElement("p");
    note.textContent = tamil
      ? "நேரடி சந்தை தரவு இன்னும் இந்த சாட்பாட்டுடன் இணைக்கப்படவில்லை."
      : "Live market data is not connected to this chatbot yet.";

    message.appendChild(note);
  }

  // STOCK EDUCATION
  else if (index === 1) {
    showEducation();
  }

  // F&O EDUCATION
  else if (index === 2) {
    showFOEducation();
  }

  // HELP AND SUPPORT
  else if (index === 3) {
    showHelpTopics();
  }

  // COMPANY DISCLOSURES
  else if (index === 4) {
    addHeading(
      message,
      tamil
        ? "அதிகாரப்பூர்வ நிறுவன அறிவிப்புகள்:"
        : "Official Company Disclosures & Announcements:"
    );

    addLinks(message, [
      {
        name: tamil ? "NSE - நிறுவன அறிவிப்புகள்" : "NSE - Corporate Announcements",
        url: "https://www.nseindia.com/companies-listing/corporate-filings-announcements"
      },
      {
        name: tamil ? "BSE - நிறுவன அறிவிப்புகள்" : "BSE - Corporate Announcements",
        url: "https://www.bseindia.com/corporates/ann.html"
      },
      {
        name: tamil ? "SEBI - அதிகாரப்பூர்வ அறிவிப்புகள்" : "SEBI - Official Updates",
        url: "https://www.sebi.gov.in/"
      }
    ]);
  }
}

// RETURN TO LANGUAGE SELECTION
function goBack() {
  document.getElementById("menu").hidden = true;
  document.getElementById("language").hidden = false;
  document.getElementById("message").replaceChildren();
}

// BUTTON EVENT LISTENERS
document.getElementById("englishButton").addEventListener("click", () => {
  selectLanguage("English");
});

document.getElementById("tamilButton").addEventListener("click", () => {
  selectLanguage("Tamil");
});

for (let i = 0; i < 5; i++) {
  document.getElementById(`service${i}`).addEventListener("click", () => {
    showService(i);
  });
}

document.getElementById("backButton").addEventListener("click", goBack);
