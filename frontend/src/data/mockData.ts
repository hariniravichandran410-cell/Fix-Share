import type { EmailNotification, LanguageCode, ReportItem, Solution, User } from "../types";

export const CATEGORIES: Record<string, string[]> = {
  Tech: ["Computers", "Mobile", "Tablets"],
  "Home Appliances": ["TV", "AC", "Refrigerator"],
  "Wooden Products": ["Furniture", "Doors & Windows", "Cabinets & Polish"],
  "Tailoring Machine": ["Domestic Sewing", "Industrial / Overlock", "Motor & Pedal"],
  "Electrical Products": ["Ceiling Fan", "Mixer / Grinder", "Iron Box & Wiring"]
};

export const SAFETY_CATEGORIES = [
  "Home Appliances",
  "Electrical Products",
  "Tailoring Machine"
];

export const INITIAL_USERS: User[] = [
  {
    id: "u1",
    name: "Arun Kumar",
    email: "arun@fixshare.io",
    password: "Demo@1234",
    role: "Member",
    blocked: false,
    reportsCount: 0,
    joinedAt: "2026-11-15"
  },
  {
    id: "u2",
    name: "Priya Nair",
    email: "priya@fixshare.io",
    password: "Demo@1234",
    role: "Member",
    blocked: false,
    reportsCount: 1,
    joinedAt: "2026-11-20"
  },
  {
    id: "u3",
    name: "Spammer Bot",
    email: "spammer@fixshare.io",
    password: "Demo@1234",
    role: "Member",
    blocked: true,
    reportsCount: 7,
    joinedAt: "2026-12-01"
  },
  {
    id: "u4",
    name: "Admin Moderator",
    email: "admin@fixshare.io",
    password: "Admin@1234",
    role: "Admin",
    blocked: false,
    reportsCount: 0,
    joinedAt: "2026-10-01"
  }
];

export const INITIAL_EMAILS: EmailNotification[] = [
  {
    id: "e1",
    recipientId: "u1",
    recipientEmail: "arun@fixshare.io",
    subject: "New feedback on your solution: Windows 11 Wi-Fi icon missing after system update",
    body: 'Priya Nair voted "Yes, this worked" with note: "Worked on my Dell Inspiron running Windows 11 23H2!"',
    sentAt: "2026-12-09 14:20"
  }
];

export const INITIAL_REPORTS: ReportItem[] = [
  {
    id: "r1",
    solutionId: "s4",
    reason: "Dangerous & false advice (electrical shock hazard)",
    reporter: "Priya Nair"
  }
];

export const INITIAL_SOLUTIONS: Solution[] = [
  {
    id: "s1",
    category: "Tech",
    subcategory: "Computers",
    authorId: "u1",
    authorName: "Arun Kumar",
    createdAt: "2026-12-08",
    title: "Windows 11 Wi-Fi icon missing after system update",
    description:
      "After a Windows 11 cumulative update, the Wi-Fi toggle disappeared from Quick Settings and Device Manager showed a yellow triangle on the WLAN adapter.",
    steps: [
      "Right-click the Start button and open Device Manager.",
      "Expand Network adapters, right-click your Wi-Fi adapter (e.g., Intel Wi-Fi 6), and select Uninstall device (do NOT check delete driver software).",
      "Restart your PC so Windows automatically reinstalls the network driver.",
      "If still missing, open Command Prompt as Administrator and run: netsh winsock reset"
    ],
    tags: ["Windows 11", "Wi-Fi", "PC"],
    workedCount: 42,
    notWorkedCount: 4,
    userVotes: {
      u2: { didWork: true, note: "Worked on my Dell Inspiron running Windows 11 23H2!" }
    },
    translations: {
      ta: {
        title: "Windows 11 புதுப்பிப்புக்குப் பிறகு Wi-Fi ஐகான் காணவில்லை",
        description:
          "Windows 11 புதுப்பிப்புக்குப் பிறகு Quick Settings-ல் Wi-Fi விருப்பம் மறைந்தது மற்றும் Device Manager-ல் மஞ்சள் எச்சரிக்கை காட்டியது.",
        steps: [
          "Start பொத்தானை வலது கிளிக் செய்து Device Manager-ஐ திறக்கவும்.",
          "Network adapters-ஐ விரிவுபடுத்தி, உங்கள் Wi-Fi adapter-ஐ வலது கிளிக் செய்து Uninstall device என்பதைத் தேர்ந்தெடுக்கவும்.",
          "உங்கள் கணினியை Restart செய்யவும்; Windows தானாகவே driver-ஐ மீண்டும் நிறுவும்.",
          "இன்னும் வரவில்லை என்றால் Administrator-ஆக Command Prompt திறந்து இயக்கவும்: netsh winsock reset"
        ]
      },
      hi: {
        title: "Windows 11 अपडेट के बाद Wi-Fi आइकन गायब हो गया",
        description:
          "Windows 11 अपडेट के बाद Quick Settings से Wi-Fi विकल्प गायब हो गया और Device Manager में पीला त्रिकोण दिखाई दिया।",
        steps: [
          "Start बटन पर राइट-क्लिक करें और Device Manager खोलें।",
          "Network adapters को खोलें, अपने Wi-Fi एडॉप्टर पर राइट-क्लिक करें और Uninstall device चुनें।",
          "अपना PC रीस्टार्ट करें ताकि Windows अपने आप ड्राइवर को फिर से इंस्टॉल कर ले।",
          "यदि समस्या बनी रहे, तो Administrator के रूप में Command Prompt खोलें और चलाएँ: netsh winsock reset"
        ]
      },
      es: {
        title: "Falta el icono de Wi-Fi en Windows 11 después de actualizar",
        description:
          "Después de una actualización de Windows 11, el botón de Wi-Fi desapareció de Configuración rápida y Device Manager mostró una advertencia.",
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
    description:
      "My 1.5 Ton inverter split AC stopped cooling and flashed E4 on the indoor display due to clogged indoor air filters and a dirty coil sensor.",
    steps: [
      "Turn off the AC using the remote AND switch off the main wall MCB breaker for safety.",
      "Lift the front panel of the indoor unit and slide out both mesh air filters.",
      "Wash the filters gently with mild soap and water, then let them dry completely in the shade.",
      "Clean the visible dust around the evaporator fins with a soft brush, reinstall the dry filters, and turn the MCB back on."
    ],
    tags: ["AC", "E4 Error", "Cooling"],
    workedCount: 28,
    notWorkedCount: 5,
    userVotes: {
      u1: { didWork: true, note: "Cleaning the clogged filter cleared E4 within 15 minutes." }
    },
    translations: {
      ta: {
        title: "Split AC-ல் E4 பிழை மற்றும் குளிர்ச்சி இல்லாமை",
        description:
          "என் 1.5 டன் Split AC குளிர்விப்பதை நிறுத்தி E4 பிழையைக் காட்டியது. தூசி அடைந்த filter இதற்குக் காரணம்.",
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
    description:
      "Our teak wooden door swelled from humidity and rubbed tightly against the bottom frame, making it hard to latch.",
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
    description:
      "My Singer domestic tailoring machine started skipping stitches on cotton fabric and snapping the top thread every few inches.",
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
    description:
      "Our bedroom ceiling fan rotated at half speed even on regulator level 5, without any bearing noise.",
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
    steps: ["Keep the fridge plugged in and pour hot water over the rear compressor wires."],
    tags: ["Refrigerator", "Fake"],
    workedCount: 1,
    notWorkedCount: 18,
    userVotes: {},
    translations: {}
  }
];

export const SAMPLE_DRAFTS: Record<
  Exclude<LanguageCode, "en">,
  {
    title: string;
    description: string;
    steps: string;
    enTitle: string;
    enDescription: string;
    enSteps: string;
  }
> = {
  ta: {
    title: "டிவி ரிமோட் வேலை செய்யவில்லை என்றால் சரி செய்வது எப்படி",
    description: "புதிய பேட்டரி போட்ட பிறகும் Samsung TV ரிமோட் வேலை செய்யவில்லை.",
    steps:
      "படி 1: ரிமோட்டில் இருந்து பேட்டரிகளை எடுக்கவும்.\nபடி 2: பவர் பட்டனை 15 வினாடிகள் அழுத்திப் பிடிக்கவும்.\nபடி 3: புதிய பேட்டரிகளை மீண்டும் போட்டு டிவியை ஆன் செய்யவும்.",
    enTitle: "How to fix TV remote not working even with new batteries",
    enDescription: "My Samsung TV remote stopped responding even after inserting brand new batteries.",
    enSteps:
      "Remove the batteries from the remote.\nPress and hold the Power button on the remote for 15 seconds to drain residual charge.\nReinsert the new batteries and test pointing at the TV IR sensor."
  },
  hi: {
    title: "लैपटॉप का कीबोर्ड अचानक काम करना बंद कर दे तो क्या करें",
    description: "Windows लैपटॉप में कुछ कुंजियाँ काम नहीं कर रही थीं।",
    steps:
      "चरण 1: लैपटॉप को पूरी तरह शट डाउन करें।\nचरण 2: चार्जर और सभी USB डिवाइस हटा दें।\nचरण 3: पावर बटन को 20 सेकंड दबाकर रखें और फिर चालू करें।",
    enTitle: "How to fix laptop keyboard suddenly stopping working",
    enDescription: "Several keys on my Windows laptop stopped responding after sleep mode.",
    enSteps:
      "Shut down the laptop completely.\nUnplug the charger and all connected USB devices.\nHold the power button for 20 seconds to perform a hard reset, then power back on."
  },
  es: {
    title: "La tableta no carga al conectar el cable USB",
    description: "Mi tableta no mostraba el icono de carga al conectarla.",
    steps:
      "Paso 1: Apaga la tableta.\nPaso 2: Limpia suavemente el puerto USB con un palillo de madera.\nPaso 3: Prueba con otro cable certificado y reinicia.",
    enTitle: "Tablet not charging when USB cable is plugged in",
    enDescription: "My tablet did not show the charging indicator when plugged into the wall adapter.",
    enSteps:
      "Power off the tablet completely.\nGently inspect and clear lint from the USB-C port using a dry wooden toothpick.\nTry a known-working cable and power adapter, then turn the tablet back on."
  }
};
