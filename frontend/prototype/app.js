// FixShare Clickable Prototype State & Logic

const CATEGORIES = {
  Tech: ["Computers", "Mobile", "Tablets"],
  "Home Appliances": ["TV", "AC", "Refrigerator"],
  "Wooden Products": ["Furniture", "Doors & Windows", "Cabinets & Polish"],
  "Tailoring Machine": ["Domestic Sewing", "Industrial / Overlock", "Motor & Pedal"],
  "Electrical Products": ["Ceiling Fan", "Mixer / Grinder", "Iron Box & Wiring"]
};

const SAFETY_CATEGORIES = ["Home Appliances", "Electrical Products", "Tailoring Machine"];

const USERS = [
  { id: "u1", name: "Arun Kumar", email: "arun@fixshare.io", password: "Demo@1234", role: "Member", blocked: false, reportsCount: 0, joinedAt: "2026-11-15" },
  { id: "u2", name: "Priya Nair", email: "priya@fixshare.io", password: "Demo@1234", role: "Member", blocked: false, reportsCount: 1, joinedAt: "2026-11-20" },
  { id: "u3", name: "Spammer Bot", email: "spammer@fixshare.io", password: "Demo@1234", role: "Member", blocked: true, reportsCount: 7, joinedAt: "2026-12-01" },
  { id: "u4", name: "Admin Moderator", email: "admin@fixshare.io", password: "Admin@1234", role: "Admin", blocked: false, reportsCount: 0, joinedAt: "2026-10-01" }
];

let EMAIL_NOTIFICATIONS = [
  {
    id: "e1",
    recipientId: "u1",
    recipientEmail: "arun@fixshare.io",
    subject: "New feedback on your solution: Windows 11 Wi-Fi icon missing after system update",
    body: "Priya Nair voted 'Yes, this worked' with note: \"Worked on my Dell Inspiron running Windows 11 23H2!\"",
    sentAt: "2026-12-09 14:20"
  }
];

let SOLUTIONS = [
  {
    id: "s1",
    category: "Tech",
    subcategory: "Computers",
    authorId: "u1",
    authorName: "Arun Kumar",
    createdAt: "2026-12-08",
    title: "Windows 11 Wi-Fi icon missing after system update",
    description: "After a Windows 11 cumulative update, the Wi-Fi toggle disappeared from Quick Settings and Device Manager showed a yellow triangle on the WLAN adapter.",
    steps: [
      "Right-click the Start button and open Device Manager.",
      "Expand Network adapters, right-click your Wi-Fi adapter (e.g., Intel Wi-Fi 6), and select Uninstall device (do NOT check delete driver software).",
      "Restart your PC so Windows automatically reinstalls the network driver.",
      "If still missing, open Command Prompt as Administrator and run: netsh winsock reset"
    ],
    tags: ["Windows 11", "Wi-Fi", "PC"],
    workedCount: 42,
    notWorkedCount: 4,
    userVotes: { u2: { didWork: true, note: "Worked on my Dell Inspiron running Windows 11 23H2!" } },
    translations: {
      ta: {
        title: "Windows 11 புதுப்பிப்புக்குப் பிறகு Wi-Fi ஐகான் காணவில்லை",
        description: "Windows 11 புதுப்பிப்புக்குப் பிறகு Quick Settings-ல் Wi-Fi விருப்பம் மறைந்தது மற்றும் Device Manager-ல் மஞ்சள் எச்சரிக்கை காட்டியது.",
        steps: [
          "Start பொத்தானை வலது கிளிக் செய்து Device Manager-ஐ திறக்கவும்.",
          "Network adapters-ஐ விரிவுபடுத்தி, உங்கள் Wi-Fi adapter-ஐ வலது கிளிக் செய்து Uninstall device என்பதைத் தேர்ந்தெடுக்கவும்.",
          "உங்கள் கணினியை Restart செய்யவும்; Windows தானாகவே driver-ஐ மீண்டும் நிறுவும்.",
          "இன்னும் வரவில்லை என்றால் Administrator-ஆக Command Prompt திறந்து இயக்கவும்: netsh winsock reset"
        ]
      },
      hi: {
        title: "Windows 11 अपडेट के बाद Wi-Fi आइकन गायब हो गया",
        description: "Windows 11 अपडेट के बाद Quick Settings से Wi-Fi विकल्प गायब हो गया और Device Manager में पीला त्रिकोण दिखाई दिया।",
        steps: [
          "Start बटन पर राइट-क्लिक करें और Device Manager खोलें।",
          "Network adapters को खोलें, अपने Wi-Fi एडॉप्टर पर राइट-क्लिक करें और Uninstall device चुनें।",
          "अपना PC रीस्टार्ट करें ताकि Windows अपने आप ड्राइवर को फिर से इंस्टॉल कर ले।",
          "यदि समस्या बनी रहे, तो Administrator के रूप में Command Prompt खोलें और चलाएँ: netsh winsock reset"
        ]
      },
      es: {
        title: "Falta el icono de Wi-Fi en Windows 11 después de actualizar",
        description: "Después de una actualización de Windows 11, el botón de Wi-Fi desapareció de Configuración rápida y Device Manager mostró una advertencia.",
        steps: [
          "Haz clic derecho en el botón Inicio y abre Device Manager.",
          "Expande Network adapters, haz clic derecho en tu adaptador Wi-Fi y selecciona Uninstall device.",
          "Reinicia tu PC para que Windows reinstale automáticamente el controlador.",
          "Si continúa fallando, abre Command Prompt como Administrador y ejecuta: netsh winsock reset"
        ]
      }
    }
  },
  {
    id: "s2",
    category: "Home Appliances",
    subcategory: "AC",
    authorId: "u2",
    authorName: "Priya Nair",
    createdAt: "2026-12-09",
    title: "Split AC showing E4 error and not cooling",
    description: "My 1.5 Ton inverter split AC stopped cooling and flashed E4 on the indoor display due to clogged indoor air filters and a dirty coil sensor.",
    steps: [
      "Turn off the AC using the remote AND switch off the main wall MCB breaker for safety.",
      "Lift the front panel of the indoor unit and slide out both mesh air filters.",
      "Wash the filters gently with mild soap and water, then let them dry completely in the shade.",
      "Clean the visible dust around the evaporator fins with a soft brush, reinstall the dry filters, and turn the MCB back on."
    ],
    tags: ["AC", "E4 Error", "Cooling"],
    workedCount: 28,
    notWorkedCount: 5,
    userVotes: { u1: { didWork: true, note: "Cleaning the clogged filter cleared E4 within 15 minutes." } },
    translations: {
      ta: {
        title: "Split AC-ல் E4 பிழை மற்றும் குளிர்ச்சி இல்லாமை",
        description: "என் 1.5 டன் Split AC குளிர்விப்பதை நிறுத்தி E4 பிழையைக் காட்டியது. தூசி அடைந்த filter இதற்குக் காரணம்.",
        steps: [
          "பாதுகாப்பிற்காக ரிமோட் மூலம் AC-ஐ அணைத்து, சுவரில் உள்ள MCB பிரேக்கரையும் அணைக்கவும்.",
          "உட்புற யூனிட்டின் முன் கவரைத் திறந்து இரண்டு காற்று filter-களையும் வெளியே எடுக்கவும்.",
          "சாதாரண சோப்பு நீரில் மெதுவாகக் கழுவி நிழலில் முழுமையாக உலர வைக்கவும்.",
          "உலர்ந்த filter-களை மீண்டும் பொருத்தி MCB-ஐ ஆன் செய்யவும்."
        ]
      },
      hi: {
        title: "Split AC में E4 एरर और कूलिंग न होना",
        description: "मेरा 1.5 टन स्प्लिट AC कूलिंग नहीं कर रहा था और डिस्प्ले पर E4 एरर दिखा रहा था।",
        steps: [
          "सुरक्षा के लिए रिमोट से AC बंद करें और मेन MCB स्विच भी बंद कर दें।",
          "इनडोर यूनिट का फ्रंट पैनल उठाएँ और दोनों एयर फिल्टर बाहर निकालें।",
          "फिल्टर को हल्के साबुन और पानी से धोकर छाया में पूरी तरह सुखाएँ।",
          "सूखे फिल्टर वापस लगाएँ और मेन MCB चालू करें।"
        ]
      },
      es: {
        title: "Aire acondicionado Split muestra error E4 y no enfría",
        description: "Mi aire acondicionado dejó de enfriar y mostró el código E4 debido a filtros obstruidos.",
        steps: [
          "Apaga el equipo con el control remoto y desconecta el interruptor principal (MCB) por seguridad.",
          "Levanta el panel frontal de la unidad interior y retira ambos filtros de aire.",
          "Lava los filtros suavemente con agua y jabón, y déjalos secar por completo.",
          "Vuelve a colocar los filtros secos y enciende el interruptor principal."
        ]
      }
    }
  },
  {
    id: "s5",
    category: "Wooden Products",
    subcategory: "Doors & Windows",
    authorId: "u1",
    authorName: "Arun Kumar",
    createdAt: "2026-12-09",
    title: "Wooden bedroom door swelling and sticking during rainy season",
    description: "Our teak wooden door swelled from humidity and rubbed tightly against the bottom frame, making it hard to latch.",
    steps: [
      "Identify the exact rubbing spot on the door edge by looking for shiny/worn paint marks.",
      "Place a drop cloth underneath and sand the swollen edge lightly using 80-grit sandpaper wrapped around a wood block.",
      "Test closing the door until it latches smoothly, then finish with 180-grit sandpaper.",
      "Apply a thin coat of wood sealer or varnish on the sanded edge to block future moisture."
    ],
    tags: ["Wooden Door", "Swelling", "Carpentry"],
    workedCount: 16,
    notWorkedCount: 1,
    userVotes: {},
    translations: {
      ta: {
        title: "மழைக்காலத்தில் மரக் கதவு வீங்கி பூட்ட முடியாமல் சிக்கிக் கொள்வது",
        description: "ஈரப்பதத்தால் எங்கள் தேக்கு மரக் கதவு வீங்கி சட்டத்தில் உரசியது.",
        steps: [
          "கதவு சட்டத்தில் உரசும் இடத்தை அடையாளம் காணவும்.",
          "80-grit sandpaper கொண்டு வீங்கிய விளிம்பை மெதுவாகத் தேய்க்கவும்.",
          "கதவு எளிதாக மூடும் வரை சரிபார்த்து, 180-grit sandpaper மூலம் மென்மையாக்கவும்.",
          "ஈரப்பதம் உள்ளே செல்லாமல் இருக்க wood sealer அல்லது varnish பூசவும்."
        ]
      }
    }
  },
  {
    id: "s6",
    category: "Tailoring Machine",
    subcategory: "Domestic Sewing",
    authorId: "u2",
    authorName: "Priya Nair",
    createdAt: "2026-12-08",
    title: "Sewing machine skipping stitches and breaking upper thread",
    description: "My Singer domestic tailoring machine started skipping stitches on cotton fabric and snapping the top thread every few inches.",
    steps: [
      "Turn off and unplug the sewing machine motor before touching the needle area.",
      "Remove the old needle and check if it is slightly bent or dull; install a fresh size 14 (90/14) needle with the flat side facing the back.",
      "Completely re-thread the upper thread with the presser foot raised so the thread seats properly inside the tension discs.",
      "Clean lint out of the bobbin case and set the upper tension dial back to 4."
    ],
    tags: ["Sewing Machine", "Thread", "Tailoring"],
    workedCount: 23,
    notWorkedCount: 2,
    userVotes: {},
    translations: {
      ta: {
        title: "தையல் இயந்திரம் தையல் விட்டுப் போவது மற்றும் நூல் அறுவது",
        description: "என் தையல் இயந்திரம் துணியில் தையல் விட்டு விட்டுத் தைத்தது மற்றும் மேல் நூல் அடிக்கடி அறுந்தது.",
        steps: [
          "பாதுகாப்பிற்காக தையல் இயந்திரத்தின் மின்சாரத்தை அணைத்து பிளக்கை எடுக்கவும்.",
          "பழைய ஊசியை கழற்றி, புதிய size 14 ஊசியை தட்டையான பக்கம் பின்புறம் இருக்குமாறு பொருத்தவும்.",
          "Presser foot-ஐ மேலே தூக்கி வைத்து மேல் நூலை மீண்டும் சரியாகக் கோர்க்கவும்.",
          "Bobbin case-ல் உள்ள தூசியை சுத்தம் செய்து tension dial-ஐ 4-ல் வைக்கவும்."
        ]
      }
    }
  },
  {
    id: "s7",
    category: "Electrical Products",
    subcategory: "Ceiling Fan",
    authorId: "u1",
    authorName: "Arun Kumar",
    createdAt: "2026-12-10",
    title: "Ceiling fan spinning very slowly even at full speed",
    description: "Our bedroom ceiling fan rotated at half speed even on regulator level 5, without any bearing noise.",
    steps: [
      "Switch off the main MCB breaker for the room and verify the wall switch is OFF.",
      "Open the top canopy cover near the ceiling and locate the cylindrical white capacitor (typically 2.5 µF).",
      "Note the two wire connections, discharge the old capacitor safely with an insulated screwdriver, and replace it with a new 2.5 µF 440V fan capacitor.",
      "Tighten the terminal screws, close the canopy, and switch the MCB back on."
    ],
    tags: ["Ceiling Fan", "Capacitor", "Slow Speed"],
    workedCount: 34,
    notWorkedCount: 3,
    userVotes: {},
    translations: {
      ta: {
        title: "சீலிங் ஃபேன் முழு வேகத்திலும் மிக மெதுவாகச் சுற்றினால் சரி செய்வது எப்படி",
        description: "எங்கள் அறை சீலிங் ஃபேன் 5-ம் எண்ணிலும் மிக மெதுவாகச் சுற்றியது.",
        steps: [
          "அறையின் மெயின் MCB சுவிட்சை அணைக்கவும்.",
          "ஃபேனின் மேல் உள்ள கவரைத் திறந்து வெள்ளை நிற capacitor (2.5 µF) எங்கே உள்ளது எனப் பார்க்கவும்.",
          "பழைய capacitor-ஐ கழற்றி புதிய 2.5 µF 440V capacitor பொருத்தவும்.",
          "வயர்களை இறுக்கமாக மூடி MCB-ஐ ஆன் செய்யவும்."
        ]
      }
    }
  },
  {
    id: "s4",
    category: "Home Appliances",
    subcategory: "Refrigerator",
    authorId: "u3",
    authorName: "Spammer Bot",
    createdAt: "2026-12-06",
    title: "Fix fridge not cooling by pouring hot water directly on compressor",
    description: "Pour boiling water on the back motor to restart cooling immediately.",
    steps: [
      "Keep the fridge plugged in and pour hot water over the rear compressor wires."
    ],
    tags: ["Refrigerator", "Fake"],
    workedCount: 1,
    notWorkedCount: 18,
    userVotes: {},
    translations: {}
  }
];

let REPORTS = [
  { id: "r1", solutionId: "s4", reason: "Dangerous & false advice (electrical shock hazard)", reporter: "Priya Nair" }
];

const SAMPLE_DRAFTS = {
  ta: {
    title: "டிவி ரிமோட் வேலை செய்யவில்லை என்றால் சரி செய்வது எப்படி",
    description: "புதிய பேட்டரி போட்ட பிறகும் Samsung TV ரிமோட் வேலை செய்யவில்லை.",
    steps: "படி 1: ரிமோட்டில் இருந்து பேட்டரிகளை எடுக்கவும்.\nபடி 2: பவர் பட்டனை 15 வினாடிகள் அழுத்திப் பிடிக்கவும்.\nபடி 3: புதிய பேட்டரிகளை மீண்டும் போட்டு டிவியை ஆன் செய்யவும்.",
    enTitle: "How to fix TV remote not working even with new batteries",
    enDescription: "My Samsung TV remote stopped responding even after inserting brand new batteries.",
    enSteps: "Remove the batteries from the remote.\nPress and hold the Power button on the remote for 15 seconds to drain residual charge.\nReinsert the new batteries and test pointing at the TV IR sensor."
  },
  hi: {
    title: "लैपटॉप का कीबोर्ड अचानक काम करना बंद कर दे तो क्या करें",
    description: "Windows लैपटॉप में कुछ कुंजियाँ काम नहीं कर रही थीं।",
    steps: "चरण 1: लैपटॉप को पूरी तरह शट डाउन करें।\nचरण 2: चार्जर और सभी USB डिवाइस हटा दें।\nचरण 3: पावर बटन को 20 सेकंड दबाकर रखें और फिर चालू करें।",
    enTitle: "How to fix laptop keyboard suddenly stopping working",
    enDescription: "Several keys on my Windows laptop stopped responding after sleep mode.",
    enSteps: "Shut down the laptop completely.\nUnplug the charger and all connected USB devices.\nHold the power button for 20 seconds to perform a hard reset, then power back on."
  },
  es: {
    title: "La tableta no carga al conectar el cable USB",
    description: "Mi tableta no mostraba el icono de carga al conectarla.",
    steps: "Paso 1: Apaga la tableta.\nPaso 2: Limpia suavemente el puerto USB con un palillo de madera.\nPaso 3: Prueba con otro cable certificado y reinicia.",
    enTitle: "Tablet not charging when USB cable is plugged in",
    enDescription: "My tablet did not show the charging indicator when plugged into the wall adapter.",
    enSteps: "Power off the tablet completely.\nGently inspect and clear lint from the USB-C port using a dry wooden toothpick.\nTry a known-working cable and power adapter, then turn the tablet back on."
  }
};

// App State
let currentUser = null;
let viewerLang = "en";
let selectedCategory = "All";
let selectedSubcategory = "All";
let activeSolutionId = null;
let safetyAcceptedIds = new Set();

// DOM Elements
const loginScreen = document.getElementById("login-screen");
const appShell = document.getElementById("app-shell");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const loginError = document.getElementById("login-error");
const signupError = document.getElementById("signup-error");

// Validation Helpers
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function checkStrongPassword(pw) {
  return {
    len: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    num: /[0-9]/.test(pw),
    sym: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pw)
  };
}

function isStrongPassword(pw) {
  const r = checkStrongPassword(pw);
  return r.len && r.upper && r.lower && r.num && r.sym;
}

// Auth Tab Switching
function switchAuthTab(tab) {
  const isSignIn = tab === "signin";
  document.getElementById("tab-signin").classList.toggle("active", isSignIn);
  document.getElementById("tab-signup").classList.toggle("active", !isSignIn);
  loginForm.classList.toggle("hidden", !isSignIn);
  signupForm.classList.toggle("hidden", isSignIn);
  loginError.classList.add("hidden");
  signupError.classList.add("hidden");
}

// Live Password Strength Indicator
document.getElementById("signup-password").addEventListener("input", (e) => {
  const rules = checkStrongPassword(e.target.value);
  document.getElementById("rule-len").classList.toggle("valid", rules.len);
  document.getElementById("rule-upper").classList.toggle("valid", rules.upper);
  document.getElementById("rule-lower").classList.toggle("valid", rules.lower);
  document.getElementById("rule-num").classList.toggle("valid", rules.num);
  document.getElementById("rule-sym").classList.toggle("valid", rules.sym);
});

function quickLogin(email) {
  switchAuthTab("signin");
  const u = USERS.find((x) => x.email.toLowerCase() === email.toLowerCase());
  document.getElementById("login-email").value = email;
  document.getElementById("login-password").value = u ? u.password : "Demo@1234";
  attemptLogin(email, u ? u.password : "Demo@1234");
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  attemptLogin(email, password);
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-password").value;

  if (name.length < 2) {
    showSignupError("Please enter your full name.");
    return;
  }
  if (!isValidEmail(email)) {
    showSignupError("Please enter a valid email address (e.g., name@domain.com).");
    return;
  }
  if (USERS.some((u) => u.email.toLowerCase() === email)) {
    showSignupError("An account with this email already exists. Please Sign In instead.");
    return;
  }
  if (!isStrongPassword(password)) {
    showSignupError("Please create a strong password meeting all 5 rules below.");
    return;
  }

  const newUser = {
    id: `u${Date.now()}`,
    name,
    email,
    password,
    role: "Member",
    blocked: false,
    reportsCount: 0,
    joinedAt: "2026-12-10"
  };
  USERS.push(newUser);
  EMAIL_NOTIFICATIONS.unshift({
    id: `e${Date.now()}`,
    recipientId: newUser.id,
    recipientEmail: newUser.email,
    subject: "Welcome to FixShare!",
    body: `Hi ${newUser.name}, your account has been created. You will receive email alerts whenever someone leaves feedback on your solutions.`,
    sentAt: "Just now"
  });

  signupError.classList.add("hidden");
  completeLogin(newUser);
  showToast(`Account created! Welcome email sent to ${newUser.email}.`);
});

function attemptLogin(email, password) {
  if (!isValidEmail(email)) {
    showLoginError("Please enter a valid email address.");
    return;
  }
  if (!password || password.length < 8) {
    showLoginError("Password must be at least 8 characters.");
    return;
  }

  const user = USERS.find((u) => u.email.toLowerCase() === email);
  if (!user) {
    showLoginError("No account found for that email. Use 'First-Time Sign Up' to create an account.");
    return;
  }
  if (user.password !== password) {
    showLoginError("Incorrect password. Please try again.");
    return;
  }
  if (user.blocked) {
    showLoginError("Your account has been blocked by an administrator for repeatedly submitting false or unsafe solutions.");
    return;
  }

  loginError.classList.add("hidden");
  completeLogin(user);
  showToast(`Welcome back, ${user.name}!`);
}

function completeLogin(user) {
  currentUser = user;
  document.getElementById("current-user-name").textContent = user.name;
  document.getElementById("current-user-role").textContent = user.role;
  document.getElementById("admin-nav-btn").classList.toggle("hidden", user.role !== "Admin");

  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  navigate("home");
}

function showLoginError(msg) {
  loginError.textContent = msg;
  loginError.classList.remove("hidden");
}

function showSignupError(msg) {
  signupError.textContent = msg;
  signupError.classList.remove("hidden");
}

function logout() {
  currentUser = null;
  appShell.classList.add("hidden");
  loginScreen.classList.remove("hidden");
}

// Navigation
function navigate(viewName) {
  document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
  document.getElementById(`view-${viewName}`).classList.remove("hidden");

  if (viewName === "home") renderHome();
  if (viewName === "post") initPostForm();
  if (viewName === "profile") renderProfile();
  if (viewName === "admin") renderAdmin();
}

// Language Selector
document.getElementById("viewer-language").addEventListener("change", (e) => {
  viewerLang = e.target.value;
  if (!document.getElementById("view-detail").classList.contains("hidden") && activeSolutionId) {
    renderDetail(activeSolutionId);
  }
  showToast(`Viewer language set to ${e.target.options[e.target.selectedIndex].text}`);
});

// Search & Sort
document.getElementById("global-search").addEventListener("input", () => {
  if (!document.getElementById("view-home").classList.contains("hidden")) {
    renderSolutionsGrid();
  }
});
document.getElementById("sort-select").addEventListener("change", renderSolutionsGrid);

// Home Rendering
function renderHome() {
  renderCategoryPills();
  renderSubcategoryPills();
  renderSolutionsGrid();
}

function renderCategoryPills() {
  const container = document.getElementById("category-pills");
  const cats = ["All", ...Object.keys(CATEGORIES)];
  container.innerHTML = cats
    .map(
      (c) =>
        `<button class="pill ${selectedCategory === c ? "active" : ""}" onclick="selectCategory('${c}')">${c}</button>`
    )
    .join("");
}

function renderSubcategoryPills() {
  const container = document.getElementById("subcategory-pills");
  if (selectedCategory === "All") {
    container.innerHTML = "";
    return;
  }
  const subs = ["All", ...CATEGORIES[selectedCategory]];
  container.innerHTML = subs
    .map(
      (s) =>
        `<button class="pill sub ${selectedSubcategory === s ? "active" : ""}" onclick="selectSubcategory('${s}')">${s}</button>`
    )
    .join("");
}

function selectCategory(cat) {
  selectedCategory = cat;
  selectedSubcategory = "All";
  renderHome();
}

function selectSubcategory(sub) {
  selectedSubcategory = sub;
  renderHome();
}

function getSuccessRate(sol) {
  const total = sol.workedCount + sol.notWorkedCount;
  if (total === 0) return 0;
  return Math.round((sol.workedCount / total) * 100);
}

function renderSolutionsGrid() {
  const query = document.getElementById("global-search").value.trim().toLowerCase();
  const sortBy = document.getElementById("sort-select").value;

  let visible = SOLUTIONS.filter((s) => {
    const author = USERS.find((u) => u.id === s.authorId);
    if (author && author.blocked) return false;
    if (selectedCategory !== "All" && s.category !== selectedCategory) return false;
    if (selectedSubcategory !== "All" && s.subcategory !== selectedSubcategory) return false;
    if (query) {
      const hay = `${s.title} ${s.description} ${s.tags.join(" ")} ${s.category} ${s.subcategory}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (sortBy === "success") {
    visible.sort((a, b) => getSuccessRate(b) - getSuccessRate(a));
  } else if (sortBy === "votes") {
    visible.sort((a, b) => b.workedCount + b.notWorkedCount - (a.workedCount + a.notWorkedCount));
  } else {
    visible.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  document.getElementById("stat-solutions").textContent = visible.length;
  const avg = visible.length
    ? Math.round(visible.reduce((acc, s) => acc + getSuccessRate(s), 0) / visible.length)
    : 0;
  document.getElementById("stat-verified").textContent = `${avg}%`;
  document.getElementById("results-count").textContent = `Showing ${visible.length} solution(s)`;

  const grid = document.getElementById("solutions-grid");
  if (visible.length === 0) {
    grid.innerHTML = `<div class="card"><p class="muted">No matching solutions found. Try clearing filters or share your own fix!</p></div>`;
    return;
  }

  grid.innerHTML = visible
    .map((s) => {
      const rate = getSuccessRate(s);
      const total = s.workedCount + s.notWorkedCount;
      const isSafety = SAFETY_CATEGORIES.includes(s.category);
      const rateClass = rate >= 70 ? "badge-success" : "badge-danger";
      return `
      <div class="card solution-card" onclick="openSolution('${s.id}')">
        <div>
          <div class="card-badges">
            <span class="badge">${s.category} → ${s.subcategory}</span>
            ${isSafety ? `<span class="badge badge-safety">⚠ Safety Notice</span>` : ""}
          </div>
          <h3 style="margin-top:10px;">${escapeHtml(s.title)}</h3>
          <p style="margin-top:6px;">${escapeHtml(s.description.slice(0, 110))}${s.description.length > 110 ? "..." : ""}</p>
        </div>
        <div class="card-footer">
          <span class="badge ${rateClass}">${total > 0 ? `${rate}% Worked (${s.workedCount}/${total})` : "New"}</span>
          <span class="muted">by ${escapeHtml(s.authorName)}</span>
        </div>
      </div>`;
    })
    .join("");
}

// Solution Detail View
function openSolution(id) {
  activeSolutionId = id;
  navigate("detail");
  renderDetail(id);
}

function getTranslatedContent(sol, lang) {
  if (lang === "en") {
    return { title: sol.title, description: sol.description, steps: sol.steps, isTranslated: false };
  }
  if (sol.translations && sol.translations[lang]) {
    return { ...sol.translations[lang], isTranslated: true };
  }
  const labels = { ta: "தமிழ் (Auto)", hi: "हिन्दी (Auto)", es: "Español (Auto)" };
  return {
    title: `[${labels[lang]}] ${sol.title}`,
    description: `[${labels[lang]}] ${sol.description}`,
    steps: sol.steps.map((st) => `[${labels[lang]}] ${st}`),
    isTranslated: true
  };
}

function renderDetail(id) {
  const sol = SOLUTIONS.find((s) => s.id === id);
  if (!sol) return;

  const content = getTranslatedContent(sol, viewerLang);
  const total = sol.workedCount + sol.notWorkedCount;
  const rate = getSuccessRate(sol);
  const requiresSafety = SAFETY_CATEGORIES.includes(sol.category);
  const safetyAccepted = !requiresSafety || safetyAcceptedIds.has(sol.id);
  const myVote = sol.userVotes[currentUser.id];

  const notesHtml = Object.entries(sol.userVotes)
    .filter(([, v]) => v.note)
    .map(([uid, v]) => {
      const u = USERS.find((x) => x.id === uid);
      return `<div class="note-item">
        <strong>${v.didWork ? "✅ Worked" : "❌ Didn't work"}</strong> — ${escapeHtml(v.note)}
        <span class="muted small">(${u ? u.name : "User"})</span>
      </div>`;
    })
    .join("");

  document.getElementById("detail-container").innerHTML = `
    <div class="card">
      <div class="detail-header">
        <div>
          <div class="card-badges">
            <span class="badge">${sol.category} → ${sol.subcategory}</span>
            <span class="badge ${rate >= 70 ? "badge-success" : "badge-danger"}">
              ${total > 0 ? `${rate}% Worked (${sol.workedCount} of ${total})` : "Needs Verification"}
            </span>
          </div>
          <h2 style="margin:10px 0 4px;">${escapeHtml(content.title)}</h2>
          <span class="muted small">Posted in English by <strong>${escapeHtml(sol.authorName)}</strong> on ${sol.createdAt}</span>
        </div>
        <button class="btn btn-outline btn-sm btn-danger-outline" onclick="reportSolution('${sol.id}')">⚑ Report False / Unsafe</button>
      </div>

      <div class="translate-bar">
        <div>
          <strong>Language:</strong>
          ${content.isTranslated ? "Translated from English" : "Original English"}
        </div>
        <div class="draft-controls">
          <select onchange="changeDetailLanguage(this.value)">
            <option value="en" ${viewerLang === "en" ? "selected" : ""}>English (Original)</option>
            <option value="ta" ${viewerLang === "ta" ? "selected" : ""}>தமிழ் (Tamil)</option>
            <option value="hi" ${viewerLang === "hi" ? "selected" : ""}>हिन्दी (Hindi)</option>
            <option value="es" ${viewerLang === "es" ? "selected" : ""}>Español (Spanish)</option>
          </select>
          ${viewerLang !== "en" ? `<button class="btn btn-outline btn-sm" onclick="changeDetailLanguage('en')">View Original English</button>` : ""}
        </div>
      </div>

      ${
        requiresSafety
          ? `<div class="safety-box">
              <strong>⚠ Safety &amp; Liability Disclaimer:</strong> Always unplug power / turn off the main breaker before inspecting appliances, electrical products, or tailoring machines. High-voltage or mechanical repairs should be handled by certified technicians. FixShare and contributors are not liable for injury or hardware damage.
              ${
                !safetyAccepted
                  ? `<div style="margin-top:10px;"><button class="btn btn-primary btn-sm" onclick="acceptSafety('${sol.id}')">I Understand — Show Repair Steps</button></div>`
                  : `<div class="small" style="margin-top:6px;">✔ Safety disclaimer acknowledged</div>`
              }
            </div>`
          : ""
      }

      <p>${escapeHtml(content.description)}</p>

      ${
        safetyAccepted
          ? `<h3 style="margin-top:18px;">Step-by-Step Solution</h3>
             <div class="steps-list">
               ${content.steps
                 .map(
                   (step, idx) => `
                 <div class="step-item">
                   <div class="step-num">${idx + 1}</div>
                   <div>${escapeHtml(step)}</div>
                 </div>`
                 )
                 .join("")}
             </div>`
          : `<p class="muted"><em>Steps are hidden until you acknowledge the safety disclaimer above.</em></p>`
      }

      <div class="vote-box">
        <strong>Did this solution work for you?</strong>
        <p class="muted small" style="margin:2px 0 8px;">Your feedback helps other users and sends an email notification to the author.</p>
        <div class="vote-buttons">
          <button class="btn ${myVote && myVote.didWork ? "btn-success" : "btn-outline"} btn-sm" onclick="castVote('${sol.id}', true)">
            👍 Yes, this worked (${sol.workedCount})
          </button>
          <button class="btn ${myVote && !myVote.didWork ? "btn-danger" : "btn-outline"} btn-sm" onclick="castVote('${sol.id}', false)">
            👎 No, didn't work (${sol.notWorkedCount})
          </button>
        </div>
        <div style="display:flex; gap:8px; margin-top:8px;">
          <input type="text" id="vote-note-input" placeholder="Optional note (e.g. Worked on Windows 11, or failed on v2.0)" style="flex:1; padding:7px 10px; border:1px solid var(--border); border-radius:8px;" value="${myVote ? escapeHtml(myVote.note || "") : ""}" />
        </div>
        ${notesHtml ? `<div class="notes-list">${notesHtml}</div>` : ""}
      </div>
    </div>
  `;
}

function changeDetailLanguage(lang) {
  viewerLang = lang;
  document.getElementById("viewer-language").value = lang;
  renderDetail(activeSolutionId);
}

function acceptSafety(solId) {
  safetyAcceptedIds.add(solId);
  renderDetail(solId);
}

function castVote(solId, didWork) {
  const sol = SOLUTIONS.find((s) => s.id === solId);
  if (!sol) return;
  const noteInput = document.getElementById("vote-note-input");
  const note = noteInput ? noteInput.value.trim() : "";
  const prev = sol.userVotes[currentUser.id];

  if (prev) {
    if (prev.didWork) sol.workedCount--;
    else sol.notWorkedCount--;
  }
  if (didWork) sol.workedCount++;
  else sol.notWorkedCount++;

  sol.userVotes[currentUser.id] = { didWork, note };

  // Send email notification to the solution author
  const author = USERS.find((u) => u.id === sol.authorId);
  if (author) {
    const verdict = didWork ? "Yes, this worked" : "No, didn't work";
    EMAIL_NOTIFICATIONS.unshift({
      id: `e${Date.now()}`,
      recipientId: author.id,
      recipientEmail: author.email,
      subject: `New feedback on your solution: ${sol.title}`,
      body: `${currentUser.name} voted "${verdict}"${note ? ` with note: "${note}"` : ""}.`,
      sentAt: "Just now"
    });
    showToast(`Feedback saved! Email notification sent to ${author.email}.`);
  } else {
    showToast(didWork ? "Marked as Worked!" : "Marked as Didn't Work.");
  }

  renderDetail(solId);
}

function reportSolution(solId) {
  REPORTS.push({
    id: `r${REPORTS.length + 1}`,
    solutionId: solId,
    reason: "Reported as false or unsafe by user",
    reporter: currentUser.name
  });
  const sol = SOLUTIONS.find((s) => s.id === solId);
  const author = USERS.find((u) => u.id === sol.authorId);
  if (author) author.reportsCount++;
  showToast("Solution reported to Admin for review.");
}

// Profile View
function renderProfile() {
  const mySolutions = SOLUTIONS.filter((s) => s.authorId === currentUser.id);
  const totalWorked = mySolutions.reduce((acc, s) => acc + s.workedCount, 0);
  const totalVotes = mySolutions.reduce((acc, s) => acc + s.workedCount + s.notWorkedCount, 0);
  const avgRate = totalVotes ? Math.round((totalWorked / totalVotes) * 100) : 0;
  const myEmails = EMAIL_NOTIFICATIONS.filter((e) => e.recipientId === currentUser.id);

  document.getElementById("profile-container").innerHTML = `
    <div class="card">
      <div class="detail-header">
        <div>
          <h2 style="margin:0;">${escapeHtml(currentUser.name)}</h2>
          <p class="muted" style="margin:4px 0 0;">${escapeHtml(currentUser.email)} · Joined ${currentUser.joinedAt}</p>
        </div>
        <span class="badge badge-success">Status: Active</span>
      </div>

      <div class="stats-row" style="margin-top:12px; flex-wrap:wrap;">
        <div class="stat-box"><strong>${mySolutions.length}</strong><span>Solutions Posted</span></div>
        <div class="stat-box"><strong>${totalWorked}</strong><span>"Worked" Votes Received</span></div>
        <div class="stat-box"><strong>${avgRate}%</strong><span>Avg Success Rate</span></div>
      </div>
    </div>

    <div class="card">
      <h3>My Shared Solutions (${mySolutions.length})</h3>
      ${
        mySolutions.length === 0
          ? `<p class="muted">You haven't shared any solutions yet. Click "+ Share Solution" to post your first fix!</p>`
          : `<div class="stack-sm">
              ${mySolutions
                .map(
                  (s) => `
                <div class="note-item" style="display:flex; justify-content:space-between; align-items:center; gap:10px; cursor:pointer;" onclick="openSolution('${s.id}')">
                  <div>
                    <strong>${escapeHtml(s.title)}</strong>
                    <div class="muted small">${s.category} → ${s.subcategory} · ${s.createdAt}</div>
                  </div>
                  <span class="badge badge-success">${getSuccessRate(s)}% Worked</span>
                </div>`
                )
                .join("")}
            </div>`
      }
    </div>

    <div class="card">
      <h3>Email Notifications Sent to You (${myEmails.length})</h3>
      <p class="muted small">Whenever someone gives feedback on your answers, FixShare automatically sends an email to <strong>${escapeHtml(currentUser.email)}</strong>.</p>
      ${
        myEmails.length === 0
          ? `<p class="muted">No email notifications yet.</p>`
          : `<div class="stack-sm">
              ${myEmails
                .map(
                  (m) => `
                <div class="email-log-item">
                  <div style="display:flex; justify-content:space-between; gap:8px;">
                    <strong>✉ ${escapeHtml(m.subject)}</strong>
                    <span class="muted small">${escapeHtml(m.sentAt)}</span>
                  </div>
                  <div class="muted" style="margin-top:4px;">${escapeHtml(m.body)}</div>
                </div>`
                )
                .join("")}
            </div>`
      }
    </div>
  `;
}

// Post Solution & Draft-to-English Translation
function initPostForm() {
  const catSel = document.getElementById("post-category");
  catSel.innerHTML = Object.keys(CATEGORIES)
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");
  updatePostSubcategories();
  catSel.onchange = updatePostSubcategories;
}

function updatePostSubcategories() {
  const cat = document.getElementById("post-category").value;
  const subSel = document.getElementById("post-subcategory");
  subSel.innerHTML = CATEGORIES[cat].map((s) => `<option value="${s}">${s}</option>`).join("");
  document.getElementById("post-safety-box").classList.toggle("hidden", !SAFETY_CATEGORIES.includes(cat));
}

function loadSampleDraft() {
  let lang = document.getElementById("draft-source-lang").value;
  if (lang === "en") {
    lang = "ta";
    document.getElementById("draft-source-lang").value = "ta";
  }
  const sample = SAMPLE_DRAFTS[lang];
  document.getElementById("post-title").value = sample.title;
  document.getElementById("post-description").value = sample.description;
  document.getElementById("post-steps").value = sample.steps;
  document.getElementById("draft-translate-status").textContent = "Loaded sample draft. Click 'Translate Draft to English' to convert before posting.";
}

function translateDraftToEnglish() {
  const lang = document.getElementById("draft-source-lang").value;
  const statusEl = document.getElementById("draft-translate-status");
  if (lang === "en") {
    statusEl.textContent = "Draft is already set to English.";
    return;
  }

  const titleEl = document.getElementById("post-title");
  const descEl = document.getElementById("post-description");
  const stepsEl = document.getElementById("post-steps");
  const sample = SAMPLE_DRAFTS[lang];

  if (sample && titleEl.value.trim() === sample.title) {
    titleEl.value = sample.enTitle;
    descEl.value = sample.enDescription;
    stepsEl.value = sample.enSteps;
  } else {
    titleEl.value = titleEl.value.trim() ? `[English] ${titleEl.value.trim()}` : "";
    descEl.value = descEl.value.trim() ? `[Translated to English] ${descEl.value.trim()}` : "";
    stepsEl.value = stepsEl.value
      .split("\n")
      .filter((l) => l.trim())
      .map((l) => l.replace(/^(படி|चरण|Paso)\s*\d+:\s*/i, ""))
      .join("\n");
  }

  document.getElementById("draft-source-lang").value = "en";
  statusEl.textContent = "✔ Draft translated to English! Review and click Publish.";
  showToast("Draft translated to English!");
}

document.getElementById("post-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const cat = document.getElementById("post-category").value;
  const sub = document.getElementById("post-subcategory").value;

  if (SAFETY_CATEGORIES.includes(cat) && !document.getElementById("post-safety-check").checked) {
    showToast(`Please confirm the Safety & Liability checkbox for ${cat}.`);
    return;
  }

  const newSol = {
    id: `s${Date.now()}`,
    category: cat,
    subcategory: sub,
    authorId: currentUser.id,
    authorName: currentUser.name,
    createdAt: "2026-12-10",
    title: document.getElementById("post-title").value.trim(),
    description: document.getElementById("post-description").value.trim(),
    steps: document
      .getElementById("post-steps")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    tags: document
      .getElementById("post-tags")
      .value.split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    workedCount: 0,
    notWorkedCount: 0,
    userVotes: {},
    translations: {}
  };

  SOLUTIONS.unshift(newSol);
  document.getElementById("post-form").reset();
  document.getElementById("draft-translate-status").textContent = "";
  showToast("Solution published in English!");
  openSolution(newSol.id);
});

// Admin Panel
function renderAdmin() {
  const tbody = document.getElementById("admin-users-tbody");
  tbody.innerHTML = USERS.filter((u) => u.role !== "Admin")
    .map((u) => {
      const userSols = SOLUTIONS.filter((s) => s.authorId === u.id);
      const totalVotes = userSols.reduce((a, s) => a + s.workedCount + s.notWorkedCount, 0);
      const falseVotes = userSols.reduce((a, s) => a + s.notWorkedCount, 0);
      const falseRate = totalVotes ? Math.round((falseVotes / totalVotes) * 100) : 0;

      return `
      <tr>
        <td><strong>${escapeHtml(u.name)}</strong><br><span class="muted small">${escapeHtml(u.email)}</span></td>
        <td>${userSols.length}</td>
        <td><span class="badge ${falseRate >= 50 ? "badge-danger" : "badge-success"}">${falseRate}% Didn't Work</span></td>
        <td>${u.reportsCount}</td>
        <td><span class="badge ${u.blocked ? "badge-danger" : "badge-success"}">${u.blocked ? "Blocked" : "Active"}</span></td>
        <td>
          <button class="btn btn-sm ${u.blocked ? "btn-outline" : "btn-danger"}" onclick="toggleBlockUser('${u.id}')">
            ${u.blocked ? "Unblock User" : "Block User"}
          </button>
        </td>
      </tr>`;
    })
    .join("");

  const reportsList = document.getElementById("admin-reports-list");
  if (REPORTS.length === 0) {
    reportsList.innerHTML = `<p class="muted">No pending reports.</p>`;
  } else {
    reportsList.innerHTML = REPORTS.map((r) => {
      const sol = SOLUTIONS.find((s) => s.id === r.solutionId);
      if (!sol) return "";
      return `
      <div class="note-item" style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <div>
          <strong>${escapeHtml(sol.title)}</strong>
          <div class="muted small">Reason: ${escapeHtml(r.reason)} · Reported by ${escapeHtml(r.reporter)}</div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-sm btn-danger" onclick="removeSolution('${sol.id}', '${r.id}')">Remove Solution</button>
          <button class="btn btn-sm btn-outline" onclick="dismissReport('${r.id}')">Dismiss</button>
        </div>
      </div>`;
    }).join("");
  }
}

function toggleBlockUser(userId) {
  const u = USERS.find((x) => x.id === userId);
  if (!u) return;
  u.blocked = !u.blocked;
  renderAdmin();
  showToast(u.blocked ? `${u.name} has been blocked.` : `${u.name} has been unblocked.`);
}

function removeSolution(solId, reportId) {
  SOLUTIONS = SOLUTIONS.filter((s) => s.id !== solId);
  REPORTS = REPORTS.filter((r) => r.id !== reportId);
  renderAdmin();
  showToast("False solution removed.");
}

function dismissReport(reportId) {
  REPORTS = REPORTS.filter((r) => r.id !== reportId);
  renderAdmin();
  showToast("Report dismissed.");
}

// Helpers
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.add("hidden"), 3500);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
