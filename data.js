// CATALOG mimics what your FastAPI /catalog endpoint will return.
// Set API_URL to your server later; the app then loads catalog + alerts from it.
export const API_URL = null; // e.g. "https://your-api.onrender.com"

export const CATALOG = {
  sources: [
    { id: "mgu", group: "Universities", name: "MG University", icon: "school-outline",
      courses: ["BCA - Sem 2", "BCA - Sem 4", "BCom - Sem 2", "BSc CS - Sem 6", "MA / MSc / MCom", "Online / distance"],
      topics: [{ id: "results", label: "Results" }, { id: "timetable", label: "Timetables" }, { id: "revaluation", label: "Revaluation" },
               { id: "supplementary", label: "Backlog / supplementary" }, { id: "hallticket", label: "Hall tickets" }, { id: "circular", label: "Circulars" }] },
    { id: "ku", group: "Universities", name: "Kerala University", icon: "school-outline", soon: true, topics: [] },
    { id: "cu", group: "Universities", name: "Calicut University", icon: "school-outline", soon: true, topics: [] },
    { id: "ktu", group: "Universities", name: "KTU", icon: "school-outline", soon: true, topics: [] },
    { id: "psc", group: "Jobs and exams", name: "Kerala PSC", icon: "briefcase-outline",
      topics: [{ id: "psc-degree", label: "Degree level" }, { id: "psc-sslc", label: "SSLC level" }, { id: "psc-plustwo", label: "Plus two level" },
               { id: "psc-admit", label: "Admit cards" }, { id: "psc-exam", label: "Exam dates" }, { id: "psc-confirm", label: "Confirmation deadlines" }] },
    { id: "central", group: "Jobs and exams", name: "Central govt jobs (SSC, UPSC)", icon: "business-outline", soon: true, topics: [] },
    { id: "scholar", group: "Scholarships", name: "State scholarship portal", icon: "ribbon-outline",
      topics: [{ id: "scholarship", label: "New scholarships" }, { id: "sch-deadline", label: "Last dates" }] },
    { id: "nsp", group: "Scholarships", name: "National Scholarship Portal", icon: "ribbon-outline", soon: true, topics: [] },
  ],
};

export const SAMPLE = [
  { id: "1", src: "mgu", topic: "results", course: null, cat: "Results", time: "12 min ago", title: "BCA Semester 4 results published",
    en: "MG University has published BCA Semester 4 results. Revaluation applications are open for a limited time.",
    ml: "എംജി യൂണിവേഴ്സിറ്റി ബിസിഎ നാലാം സെമസ്റ്റർ ഫലം പ്രസിദ്ധീകരിച്ചു. റീവാല്യൂവേഷന് അപേക്ഷിക്കാം.",
    source: "MG University", url: "https://www.mgu.ac.in",
    dates: [{ label: "Revaluation last date", days: 5 }, { label: "Fee payment ends", days: 4 }] },
  { id: "2", src: "psc", topic: "psc-degree", cat: "PSC", time: "1 hr ago", title: "Degree-level preliminary exam notification",
    en: "Kerala PSC has issued a notification for the degree-level preliminary exam. Apply online before the last date.",
    ml: "ഡിഗ്രി തല പ്രാഥമിക പരീക്ഷയ്ക്കുള്ള വിജ്ഞാപനം കേരള പിഎസ്‌സി പുറത്തിറക്കി. അവസാന തീയതിക്കു മുൻപ് അപേക്ഷിക്കുക.",
    source: "Kerala PSC", url: "https://www.keralapsc.gov.in",
    dates: [{ label: "Application last date", days: 12 }] },
  { id: "3", src: "scholar", topic: "scholarship", cat: "Scholarships", time: "Yesterday", title: "Post-matric scholarship applications open",
    en: "Applications for the post-matric scholarship are open on the state portal. Keep income and caste certificates ready.",
    ml: "പോസ്റ്റ്-മെട്രിക് സ്കോളർഷിപ്പിന് അപേക്ഷകൾ ആരംഭിച്ചു. വരുമാന, ജാതി സർട്ടിഫിക്കറ്റുകൾ തയ്യാറാക്കുക.",
    source: "State scholarship portal", url: "https://scholarships.gov.in",
    dates: [{ label: "Apply by", days: 20 }] },
  { id: "5", src: "mgu", topic: "supplementary", course: null, cat: "Backlog", time: "3 days ago", title: "Supplementary exam registration open",
    en: "Registration for supplementary exams is open. Students with backlogs can pay the fee online.",
    ml: "സപ്ലിമെന്ററി പരീക്ഷയ്ക്കുള്ള രജിസ്ട്രേഷൻ ആരംഭിച്ചു. ബാക്ക്‌ലോഗ് ഉള്ളവർക്ക് ഓൺലൈനായി ഫീസ് അടയ്ക്കാം.",
    source: "MG University", url: "https://www.mgu.ac.in",
    dates: [{ label: "Registration last date", days: 6 }] },
  { id: "4", src: "mgu", topic: "timetable", course: null, cat: "Timetables", time: "2 days ago", title: "BCom Semester 2 exam timetable released",
    en: "The Semester 2 BCom exam timetable is out. Exams begin next month.",
    ml: "ബികോം രണ്ടാം സെമസ്റ്റർ പരീക്ഷാ ടൈംടേബിൾ പ്രസിദ്ധീകരിച്ചു.",
    source: "MG University", url: "https://www.mgu.ac.in",
    dates: [{ label: "First exam", days: 25 }] },
];
