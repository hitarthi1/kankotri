/*
 * ============================================================
 *  WEDDING INVITATION — EDIT EVERYTHING HERE
 * ============================================================
 *  - Change any text, name, date, venue, link or colour below.
 *  - Images: put your files in the "images" folder and write the
 *    path, e.g.  "images/hero.jpg".  Leave "" to use the built-in
 *    illustration instead.
 *  - Set any section's "show" to false to hide it.
 *  - Save the file and refresh index.html in the browser.
 * ============================================================
 */
window.INVITATION = {
  /* Browser tab title and page language */
  pageTitle: "હિતાર્થી અને રુત્વિક — લગ્નોત્સવ આમંત્રણ",
  lang: "gu",

  /* Language switch shown in the top-left corner (remove an entry to hide it) */
  languages: [
    { label: "English", href: "index.html" },
    { label: "ગુજરાતી", href: "index-gu.html" }
  ],

  /* Footer — the year is added automatically */
  footer: {
    show: true,
    copyrightName: "હિતાર્થી & રુત્વિક",
    poweredText: "{brand} દ્વારા સુરક્ષિત.",
    brand: "RUHI"
  },

  /* Theme colours */
  colors: {
    maroon: "#6E1C27",      // main deep red
    maroonDark: "#4E1119",  // darker red for shadows / sections
    gold: "#C9A24A",        // gold accents and text on maroon
    goldLight: "#EED9A0",
    cream: "#F7F2E8",       // page background
    rose: "#E7A3B1",        // flowers and lotus
    leaf: "#7C9A6B",        // leaves
    ink: "#3B2A26"          // body text on cream
  },

  /* Background music (optional). Example: "images/shehnai.mp3" */
  music: "images/bg-song.mp3",

  /* ---------- 1. Opening cover (doors) ---------- */
  cover: {
    show: true,
    logoImage: "",                 // e.g. "images/ganesha.png" (leave "" for built-in symbol)
    logoSymbol: "ॐ",               // used when logoImage is empty
    blessing: "શ્રી ગણેશાય નમઃ",
    message: "આપ સૌને રુત્વિક અને હિતાર્થીના લગ્નના શુભ ઉત્સવમાં પધારવા હૃદયપૂર્વક આમંત્રણ છે",
    buttonText: "ખોલવા માટે ટેપ કરો",
    guestPrefix: "પ્રિય",
    elephantImage: "",             // optional custom elephant art (used everywhere elephants appear)
    flowerImage: ""                // optional custom flower sprig art
  },

  /* ---------- 2. Hero ---------- */
  hero: {
    show: true,
    brideName: "હિતાર્થી",
    groomName: "રુત્વિક",
    joiner: "&",
    backgroundImage: ""            // e.g. "images/mandap.jpg"
  },

  /* ---------- 3. Family scrolls ---------- */
  families: {
    show: true,
    intro: "સર્વે જણાવવાનું કે",
    people: [
      {
        title: "ચી. રુત્વિક",
        relation: "પુત્ર",
        parents: ["શ્રી. દિલીપભાઈ મોહનભાઈ પટેલ", "શ્રીમતી ભાવનાબેન દિલીપભાઈ પટેલ"],
        grandRelation: "પૌત્ર",
        grandparents: ["શ્રી. મોહનલાલ પટેલ", "શ્રીમતી નર્મદાબેન પટેલ"]
      },
      {
        title: "ચી. હિતાર્થી",
        relation: "પુત્રી",
        parents: ["શ્રી. પંકજકુમાર મોહનલાલ પટેલ", "શ્રીમતી ત્રુપ્તિબેન પંકજકુમાર પટેલ"],
        grandRelation: "પૌત્રી",
        grandparents: ["શ્રી મોહનલાલ પુંજીરામ પટેલ", "શ્રીમતી કાંતાબેન મોહનલાલ પટેલ"]
      }
    ]
  },

  /* ---------- 4. Save the date ---------- */
  saveTheDate: {
    show: true,
    labels: { day: "તારીખ", month: "મહિનો", year: "વર્ષ" },
    day: "12",
    month: "FEB",
    year: "2027",
    buttonText: "તારીખ જુઓ",
    afterRevealText: "આ તારીખ યાદ રાખજો",
    // Optional: names shown while the month reel spins (defaults to JAN–DEC)
    monthNames: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
  },

  /* ---------- 5. Venue picture ---------- */
  venue: {
    show: true,
    image: ""                      // e.g. "images/venue.jpg"
  },

  /* ---------- 6. Our story (hanging frames) ---------- */
  story: {
    show: true,
    // type "photo": image + caption   |   type "text": a short note
    frames: [
      { type: "photo", image: "images/1.png", caption: "#અમારાપ્રારંભ" },
      { type: "text", text: "કેટલીક વાર્તાઓ વિશાળ gesturesથી શરૂ થાય છે. અમારી વાર્તા એક સરળ વાતચીતથી શરૂ થઈ." },
      { type: "photo", image: "images/2.jpg", caption: "#સાહસો" },
      { type: "text", text: "મિત્રત્વ પ્રેમમાં રૂપાંતરિત થયું અને જીવનના સૌથી સુંદર क्षણો આપણે સાથે શૅર કરીએ તે સમજાયું." },
      { type: "photo", image: "images/3.jpg", caption: "#નાનીવિશેષબાતો" }
    ]
  },

  /* ---------- 7. Ceremonies ---------- */
  ceremonies: {
    show: true,
    heading: "સમારંભો",
    events: [
      { name: "મંડપ",   venue: "રુદ્રાક્ષ પાર્ટી પ્લોટ, સુરત.", mapLink: "https://maps.app.goo.gl/Qk6Yjz8geCUaD9Hb6", date: "શુક્ર, 11 ડિસેમ્બર 2026", time: "01:00 PM", image: "" },
      { name: "વારાત પ્રવેશ",    venue: "મયુર મોટર્સ, કેનાલ રોડ, સુરત.", mapLink: "https://maps.app.goo.gl/5bQri465XPbAqst5A", date: "શનિ, 12 ડિસેમ્બર 2026", time: "3:00 PM",  image: "images/baarat.png" },
      { name: "લગ્ન",    venue: "રુદ્રાક્ષ પાર્ટી પ્લોટ, સુરત.", mapLink: "https://maps.app.goo.gl/Qk6Yjz8geCUaD9Hb6", date: "શનિ, 12 ડિસેમ્બર 2026", time: "6:30 PM",  image: "images/wedding.png" }
    ]
  },

  /* ---------- 8. Best compliments ---------- */
  compliments: {
    show: true,
    heading: "શુભ આશીર્વાદદાતાઓ:",
    names: [
      "શ્રી સુરેશભાઈ બાવચંદભાઈ ઉસડાડીયા અને પરિવાર",
      "શ્રીમતી મહેશ & નિમેશ વેકરીયા અને પરિવાર (ભાનેજ)",
      "શ્રી સુરેશભાઈ ચોદવાડીયા અને પરિવાર (મામા-મામી)"
    ]
  },

  /* ---------- 9. Things to note ---------- */
  notes: {
    show: false,
    heading: "નોધો",
    items: [
      "Complimentary valet parking is available at the main entrance of The Grand Oak Estate for our wedding day."
    ]
  },

  /* ---------- 10. Quick links ---------- */
  links: {
    show: true,
    instagramUrl: "https://www.instagram.com/itsallaboutprHitarthi/",
    instagramPopup: {
      title: "Follow the Couple",
      message: "Would you like to open the couple's Instagram page?",
      confirmText: "Open Instagram",
      cancelText: "Not now"
    },
    mapUrl: "https://maps.app.goo.gl/Qk6Yjz8geCUaD9Hb6"
    // The calendar button downloads this event (.ics file)
    // calendar: {
    //   title: "Rutvik & Hitarthi — Wedding",
    //   start: "2026-12-12T19:00:00",   // local time, YYYY-MM-DDTHH:MM:SS
    //   end: "2026-12-12T23:59:00",
    //   location: "Rudraksh Party Plot, Surat."
    // }
  },

  /* ---------- 11. Closing ---------- */
  closing: {
    show: true,
    message: "તમારી હાજરી અમારા માટે વિશ્વથી વધુ મહત્વપૂર્ણ છે",
    backgroundImage: ""            // e.g. "images/palace-sunset.jpg"
  },

  /* ---------- Centralized interface labels ---------- */
  ui: {
    languageLabel: "ભાષા",
    musicPlay: "સંગીત ચલાવો",
    musicPause: "સંગીત બંધ કરો",
    quickLinksLabel: "ઝડપી લિંક્સ",
    instagramLabel: "ઇન્સ્ટાગ્રામ",
    mapLabel: "નકશો ખોલો",
    calendarLabel: "કેલેન્ડરમાં ઉમેરો",
    venueAlt: "લગ્ન સ્થળ",
    logoAlt: "લોગો",
    mapForPrefix: "નકશો ખોલો",
    modalClose: "બંધ કરો"
  }
};
