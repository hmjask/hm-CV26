const PERSON = {
  fullName: "Hicham Choukrane",
  dob: "04/03/2003",
  address: "Galliate (NO), Italy",
  phone: "3248454214",
  email: "hichamchokrane9@gmail.com",
  nationality: {
    en: "Moroccan",
    it: "Marocchino",
    ar: "مغربي"
  }
};

const I18N = {
  en: {
    meta: { lang:"en", dir:"ltr", code:"EN" },
    nav: { about:"About", exp:"Experience", skills:"Skills", langs:"Languages", edu:"Education" },
    brand: { tag:"Modern CV" },
    hero: {
      role:"Warehouse Operator / Logistics Assistant / Multiservice Worker",
      availability:"Available immediately",
      about:
        "Reliable and versatile worker with experience in warehouse operations, logistics, fast food delivery, meat processing, printing support, gardening, and drywall/cartongesso work. Strong computer and technology skills, fast learner, adaptable, and ready for full-time work with a stable contract."
    },
    labels: {
      personal:"Personal info",
      name:"Full name",
      dob:"Date of birth",
      address:"Address",
      phone:"Phone",
      email:"Email",
      nationality:"Nationality"
    },
    sections: {
      about:{ title:"About", hint:"Profile" },
      exp:{ title:"Experience", hint:"Main roles" },
      skills:{ title:"Skills", hint:"Strengths" },
      langs:{ title:"Languages", hint:"Levels" },
      edu:{ title:"Education", hint:"Studies" }
    },
    aboutBox:{
      headline:"Motivated, reliable, and ready to grow professionally",
      sub:"Fast learning • Teamwork • Flexibility",
      bullets:[
        "Experienced in warehouse operations, goods handling, picking, packing, and stock organization.",
        "Worked at Amazon Italia Logistica and gained practical experience using warehouse technologies and scanners.",
        "Background in fast food delivery, meat processing, gardening, printing support, and drywall/cartongesso work.",
        "Legally authorized to work in Italy, immediately available, and open to relocation including Rome."
      ]
    },
    experience:[
      {
        title:"Warehouse Associate — Amazon Italia Logistica",
        sub:"Adecco Italia Spa • 18/11/2025 – 18/04/2026",
        bullets:[
          "Received and checked incoming products.",
          "Stored, picked, packed, and prepared goods for shipment.",
          "Used advanced warehouse technologies and scanning tools.",
          "Followed strict safety and quality procedures in daily operations."
        ]
      },
      {
        title:"Fast Food Delivery Driver (Part-time)",
        sub:"Current position",
        bullets:[
          "Delivered food orders efficiently and on time.",
          "Managed routes and customer handovers with reliability and punctuality.",
          "Worked under pressure while maintaining service quality."
        ]
      },
      {
        title:"Warehouse Worker",
        sub:"General warehouse support",
        bullets:[
          "Supported loading, unloading, stock organization, and handling operations.",
          "Maintained order and efficiency in storage areas.",
          "Worked in physically demanding environments with discipline and consistency."
        ]
      },
      {
        title:"Butchery / Meat Processing Support",
        sub:"Rome • 1 year",
        bullets:[
          "Worked in the meat sector with operational support duties.",
          "Handled meat storage and organization in refrigerated environments.",
          "Supported routine processing tasks while respecting hygiene standards."
        ]
      },
      {
        title:"Other Practical Work Experience",
        sub:"Multisector experience",
        bullets:[
          "Gardening and green area maintenance.",
          "Drywall / cartongesso and gypsum-related work.",
          "Printing shop / copy center support.",
          "Forklift driving experience."
        ]
      }
    ],
    skillsChips:[
      "Warehouse operations",
      "Picking & packing",
      "Goods handling",
      "Stock organization",
      "Scanner use",
      "Forklift",
      "Computer skills",
      "Microsoft Office",
      "Fast learning",
      "Teamwork",
      "Time management",
      "Punctuality",
      "Discipline",
      "Flexibility",
      "Physical stamina",
      "Reliability"
    ],
    languages:[
      { label:"Arabic", level:"Native" },
      { label:"Italian", level:"A2" },
      { label:"English", level:"Intermediate / Good" }
    ],
    education:[
      {
        title:"Baccalaureate in Life and Earth Sciences",
        sub:"2021",
        bullets:[
          "Completed secondary education with specialization in Life and Earth Sciences."
        ]
      }
    ],
    footer:"Updated to match the current professional CV version."
  },

  it: {
    meta: { lang:"it", dir:"ltr", code:"IT" },
    nav: { about:"Profilo", exp:"Esperienza", skills:"Competenze", langs:"Lingue", edu:"Formazione" },
    brand: { tag:"CV moderno" },
    hero: {
      role:"Magazziniere / Addetto Logistica / Operatore Multiservizi",
      availability:"Disponibile da subito",
      about:
        "Lavoratore affidabile e versatile con esperienza in magazzino, logistica, consegne fast food, macelleria, supporto in tipografia, giardinaggio e lavori in cartongesso. Ottime competenze informatiche e tecnologiche, apprendimento rapido, grande adattabilità e disponibilità a un lavoro full-time con contratto stabile."
    },
    labels: {
      personal:"Informazioni personali",
      name:"Nome completo",
      dob:"Data di nascita",
      address:"Indirizzo",
      phone:"Telefono",
      email:"Email",
      nationality:"Nazionalità"
    },
    sections: {
      about:{ title:"Profilo", hint:"Presentazione" },
      exp:{ title:"Esperienza", hint:"Esperienze principali" },
      skills:{ title:"Competenze", hint:"Punti di forza" },
      langs:{ title:"Lingue", hint:"Livelli" },
      edu:{ title:"Formazione", hint:"Studi" }
    },
    aboutBox:{
      headline:"Motivato, affidabile e pronto a crescere professionalmente",
      sub:"Apprendimento rapido • Lavoro di squadra • Flessibilità",
      bullets:[
        "Esperienza nelle operazioni di magazzino, movimentazione merci, picking, packing e organizzazione dello stock.",
        "Esperienza in Amazon Italia Logistica con utilizzo di tecnologie e strumenti di scansione di magazzino.",
        "Esperienza anche nelle consegne fast food, nella macelleria, nel giardinaggio, nel supporto in tipografia e nei lavori di cartongesso.",
        "Autorizzato legalmente a lavorare in Italia, disponibile da subito e disponibile anche al trasferimento, inclusa Roma."
      ]
    },
    experience:[
      {
        title:"Addetto alle operazioni di magazzino — Amazon Italia Logistica",
        sub:"Adecco Italia Spa • 18/11/2025 – 18/04/2026",
        bullets:[
          "Ricezione e controllo dei prodotti in arrivo.",
          "Stoccaggio, prelievo, imballaggio e preparazione della merce per la spedizione.",
          "Utilizzo di tecnologie avanzate e strumenti di scansione di magazzino.",
          "Applicazione rigorosa delle procedure di sicurezza e qualità."
        ]
      },
      {
        title:"Addetto alle consegne fast food (Part-time)",
        sub:"Posizione attuale",
        bullets:[
          "Consegna ordini in modo puntuale ed efficiente.",
          "Gestione dei percorsi e del contatto con il cliente con affidabilità e precisione.",
          "Capacità di lavorare sotto pressione mantenendo la qualità del servizio."
        ]
      },
      {
        title:"Magazziniere",
        sub:"Esperienza generale di supporto al magazzino",
        bullets:[
          "Supporto nelle attività di carico, scarico, movimentazione e organizzazione merci.",
          "Mantenimento dell’ordine e dell’efficienza nelle aree di stoccaggio.",
          "Lavoro in ambienti fisicamente impegnativi con disciplina e costanza."
        ]
      },
      {
        title:"Supporto operativo nel settore macelleria",
        sub:"Roma • 1 anno",
        bullets:[
          "Esperienza nel settore della macelleria con mansioni di supporto operativo.",
          "Gestione e organizzazione della carne in ambiente refrigerato.",
          "Supporto alle attività quotidiane nel rispetto delle norme igieniche."
        ]
      },
      {
        title:"Altre esperienze pratiche",
        sub:"Esperienza multisettoriale",
        bullets:[
          "Giardinaggio e manutenzione del verde.",
          "Lavori in gesso, cartongesso e supporto operativo manuale.",
          "Supporto in tipografia / copisteria.",
          "Esperienza nella guida del carrello elevatore."
        ]
      }
    ],
    skillsChips:[
      "Operazioni di magazzino",
      "Picking e packing",
      "Movimentazione merci",
      "Organizzazione stock",
      "Uso scanner",
      "Carrello elevatore",
      "Competenze informatiche",
      "Microsoft Office",
      "Apprendimento rapido",
      "Lavoro di squadra",
      "Gestione del tempo",
      "Puntualità",
      "Disciplina",
      "Flessibilità",
      "Resistenza fisica",
      "Affidabilità"
    ],
    languages:[
      { label:"Arabo", level:"Madrelingua" },
      { label:"Italiano", level:"A2" },
      { label:"Inglese", level:"Intermedio / Buono" }
    ],
    education:[
      {
        title:"Diploma di Baccalaureato in Scienze della Vita e della Terra",
        sub:"2021",
        bullets:[
          "Formazione scolastica conclusa con indirizzo scientifico."
        ]
      }
    ],
    footer:"CV aggiornato in linea con la versione professionale del curriculum."
  },

  ar: {
    meta: { lang:"ar", dir:"rtl", code:"AR" },
    nav: { about:"نبذة", exp:"الخبرات", skills:"المهارات", langs:"اللغات", edu:"التعليم" },
    brand: { tag:"سيرة ذاتية حديثة" },
    hero: {
      role:"عامل مستودع / لوجستيك / عامل متعدد المهام",
      availability:"متاح للعمل فورًا",
      about:
        "عامل موثوق ومتعدد المهارات لديه خبرة في المستودعات واللوجستيك، توصيل الوجبات السريعة، العمل في مجال اللحوم، الدعم في الطباعة، البستنة، وأعمال الجبس بورد. يمتلك مهارات قوية في الحاسوب والتكنولوجيا، سريع التعلّم، مرن، وجاهز للعمل بدوام كامل بعقد مستقر."
    },
    labels: {
      personal:"المعلومات الشخصية",
      name:"الاسم الكامل",
      dob:"تاريخ الميلاد",
      address:"العنوان",
      phone:"الهاتف",
      email:"البريد الإلكتروني",
      nationality:"الجنسية"
    },
    sections: {
      about:{ title:"نبذة", hint:"تعريف سريع" },
      exp:{ title:"الخبرات", hint:"الخبرات الرئيسية" },
      skills:{ title:"المهارات", hint:"نقاط القوة" },
      langs:{ title:"اللغات", hint:"المستويات" },
      edu:{ title:"التعليم", hint:"الدراسة" }
    },
    aboutBox:{
      headline:"متحمس، موثوق، وجاهز للتطور مهنيًا",
      sub:"تعلّم سريع • عمل جماعي • مرونة",
      bullets:[
        "خبرة في عمليات المستودع، مناولة البضائع، التجهيز والتغليف وتنظيم المخزون.",
        "عمل في Amazon Italia Logistica واكتسب خبرة عملية في استخدام تقنيات وأجهزة المسح داخل المستودع.",
        "لديه خبرة أيضًا في توصيل الوجبات السريعة، والجزارة، والبستنة، والدعم في الطباعة، وأعمال الجبس بورد.",
        "مصرح له قانونيًا بالعمل في إيطاليا، متاح فورًا، ومستعد أيضًا للانتقال بما في ذلك روما."
      ]
    },
    experience:[
      {
        title:"عامل عمليات مستودع — Amazon Italia Logistica",
        sub:"Adecco Italia Spa • 18/11/2025 – 18/04/2026",
        bullets:[
          "استلام وفحص المنتجات الواردة.",
          "تخزين وسحب وتغليف وتحضير البضائع للشحن.",
          "استخدام تقنيات متقدمة وأجهزة المسح الخاصة بالمستودع.",
          "الالتزام الصارم بإجراءات السلامة والجودة."
        ]
      },
      {
        title:"عامل توصيل وجبات سريعة (دوام جزئي)",
        sub:"العمل الحالي",
        bullets:[
          "توصيل الطلبات بكفاءة وفي الوقت المحدد.",
          "إدارة المسارات والتعامل مع الزبائن بموثوقية ودقة.",
          "القدرة على العمل تحت الضغط مع الحفاظ على جودة الخدمة."
        ]
      },
      {
        title:"عامل مستودع",
        sub:"خبرة عامة في دعم المستودعات",
        bullets:[
          "المساعدة في التحميل والتنزيل وتنظيم ومناولة البضائع.",
          "الحفاظ على النظام والكفاءة في مناطق التخزين.",
          "العمل في بيئات تتطلب مجهودًا بدنيًا بانضباط وثبات."
        ]
      },
      {
        title:"دعم عملي في مجال الجزارة",
        sub:"روما • سنة واحدة",
        bullets:[
          "خبرة في قطاع الجزارة مع مهام دعم عملي.",
          "تنظيم وإدارة اللحوم داخل بيئة مبردة.",
          "المساعدة في الأعمال اليومية مع احترام قواعد النظافة."
        ]
      },
      {
        title:"خبرات عملية أخرى",
        sub:"خبرة في عدة مجالات",
        bullets:[
          "البستنة وصيانة المساحات الخضراء.",
          "أعمال الجبس والجبس بورد والدعم اليدوي العملي.",
          "الدعم في الطباعة / النسخ.",
          "خبرة في قيادة الرافعة الشوكية."
        ]
      }
    ],
    skillsChips:[
      "عمليات المستودعات",
      "التجهيز والتغليف",
      "مناولة البضائع",
      "تنظيم المخزون",
      "استخدام الماسح",
      "الرافعة الشوكية",
      "مهارات الحاسوب",
      "Microsoft Office",
      "سرعة التعلّم",
      "العمل الجماعي",
      "إدارة الوقت",
      "الالتزام بالمواعيد",
      "الانضباط",
      "المرونة",
      "القدرة البدنية",
      "الموثوقية"
    ],
    languages:[
      { label:"العربية", level:"اللغة الأم" },
      { label:"الإيطالية", level:"A2" },
      { label:"الإنجليزية", level:"متوسط / جيد" }
    ],
    education:[
      {
        title:"بكالوريا في علوم الحياة والأرض",
        sub:"2021",
        bullets:[
          "إتمام الدراسة الثانوية في المسار العلمي."
        ]
      }
    ],
    footer:"تم تحديث الصفحة لتطابق السيرة الذاتية الحالية."
  }
};

module.exports = { PERSON, I18N };
