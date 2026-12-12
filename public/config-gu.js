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
  pageTitle: "હિતાર્થી અને ઋત્વિક — લગ્નોત્સવ આમંત્રણ",
  lang: "gu",

  /* Language switch shown in the top-left corner (remove an entry to hide it) */
  languages: [
    { label: "English", href: "english.html" },
    { label: "ગુજરાતી", href: "gujarati.html" }
  ],

  /* Footer */
  footer: {
    show: true,
    copyrightYear: 2027,
    copyrightName: "હિતાર્થી & ઋત્વિક",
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
    title: "શુભ વિવાહ",
    message: "આપને ચિ. હિતાર્થી અને ચિ. ઋત્વિકના લગ્નના શુભ ઉત્સવમાં પધારવા હૃદયપૂર્વક આમંત્રણ છે",
    dateText: "શુક્રવાર, ૧૨ ફેબ્રુઆરી ૨૦૨૭",
    buttonText: "ખોલવા માટે ટેપ કરો",
    guestPrefix: "સ્નેહીશ્રી",
    guestName: "",                // Optional guest name; set here or add ?name=Name to the link
    elephantImage: "",             // optional custom elephant art (used everywhere elephants appear)
    flowerImage: "",               // optional custom flower sprig art
    ganeshImage: "images/ganeshji-photo.jpg",
    bhavaniImage: "images/bhavani-maa.png",
    inviter: {
      label: "નિમંત્રક",
      names: ["શ્રી પંકજકુમાર મોહનલાલ પટેલ", "શ્રીમતી તૃપ્તિબેન પંકજકુમાર પટેલ"],
      contacts: [
        { address: "34, રામબાગ સોસાયટી, બાલીસણા,જિલ્લો પાટણ", phone: "9979255885" },
        { address: "34, મારુતિ નંદન ટાઉનશિપ, ચિત્રા, ભાવનગર", phone: "7043694646" }
      ]
    }
  },

  /* ---------- 2. Hero ---------- */
  hero: {
    show: true,
    brideName: "હિતાર્થી",
    groomName: "ઋત્વિક",
    joiner: "&",
    preTitle: "॥ શ્રી ગણેશાય નમઃ ॥\n॥ શ્રી ભવાની માતાય નમઃ ॥",
    // title: "શુભ વિવાહ",
    subtitle: "આનંદના રૂડા અવસર\n॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ:। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    backgroundImage: ""            // e.g. "images/mandap.jpg"
  },

  /* ---------- 3. Family scrolls ---------- */
  families: {
    show: true,
    heading: "|| મંગલ પરિણય ||",
    intro: "સહર્ષ  જણાવવાનું કે અમારા કુળદેવી શ્રી ભવાની માતાજીની અસીમ કૃપાથી\nઅંતરના હરખથી ભીંજવાતા અવસરના ચોઘડિયા રણક્યા  છે...",
    details: "સાથે સંવત ૨૦૮૩ ને મહા સુદ છઠને શુક્રવાર, તા. ૧૨-૦૨-૨૦૨૭ ના શુભ દિવસે અગ્નિદેવની\nસાક્ષીએ વૈદિક મંત્રોચ્ચાર અને શાસ્ત્રોક્ત વિધિ મુજબ લગ્નના પવિત્ર બંધને બંધાઈ તે શુભ પ્રસંગે\nનવયુગલને આશીર્વાદ આપવા પધારી શોભામાં અભિવૃદ્ધિ કરશો જી...",
    people: [
            {
        parents: ["શ્રી. પંકજકુમાર મોહનલાલ પટેલ", "અ.સૌ. તૃપ્તિ બેન પંકજકુમાર પટેલ"],
        residence: "બાલીસણા નિવાસી (હાલ ભાવનગર)",
        title: "ચિ. હિતાર્થી",
        relation: "પુત્રી",
        grandRelation: "પૌત્રી",
        grandparents: ["શ્રી મોહનલાલ પુંજીરામ પટેલ", "અ.સૌ. કાંતાબેન મોહનલાલ પટેલ"]
      },
      {
        title: "ચિ. ઋત્વિક",
        relation: "પુત્ર",
        parents: ["શ્રી. દિલીપભાઈ મોહનભાઈ પટેલ", "અ.સૌ. ભાવનાબેન દિલીપભાઈ પટેલ"],
        residence: "સંડેર નિવાસી (હાલ અમદાવાદ)",
        grandRelation: "પૌત્ર",
        grandparents: ["શ્રી. મોહનલાલ પટેલ", "અ.સૌ.  નર્મદાબેન પટેલ"]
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
    caption: "સંવત ૨૦૮૩ ને મહા સુદ છઠને શુક્રવાર"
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
      { type: "photo", image: "images/couple-airport-selfie.jpg", caption: "#શરૂઆત" },
      { type: "text", text: "કેટલીક પ્રેમકથાઓ ભવ્ય પ્રસંગોથી શરૂ થાય છે, પરંતુ અમારી પ્રેમગાથાની શરૂઆત એક નાનકડી વાતચીતથી થઈ હતી." },
      { type: "photo", image: "images/couple-night-selfie.jpg", caption: "#સફર" },
      { type: "text", text: "મિત્રતા ધીમે ધીમે પ્રેમમાં પરિણમી અને સમજાયું કે જીવનની સૌથી સુંદર ક્ષણો એ જ છે, જે અમે એકબીજા સાથે વિતાવી છે." },
      { type: "photo", image: "images/couple-evening-selfie.jpg", caption: "#નાનકડીમીઠીયાદો" },
      { type: "text", text: "સગાઈની આ યાદગાર પળે, અમારા પ્રેમને મળ્યું જીવનભરનું વચન."},
      { type: "photo", image: "images/couple-engagement.jpg", alt: "સગાઈના પ્રસંગે હિતાર્થી અને ઋત્વિક", caption: "#સગાઈ"},
      { type: "text", text: "હાથમાં હાથ લઈને, જીવનની દરેક પળ સાથે માણવાની શરૂઆત." },
      { type: "photo", image: "images/couple-engagement-outdoor.jpg", alt: "બગીચામાં હાથ પકડીને ઉભેલા હિતાર્થી અને ઋત્વિક"},
    ]
  },

  /* ---------- 7. Ceremonies ---------- */
  ceremonies: {
    show: true,
    heading: "સમારંભો",
    events: [
      { name: "ગણેશ સ્થાપના ",      venue: "કૌસર - બેન્ક્વેટ હોલ, ઓઢવ એસ.પી. રિંગ રોડ, ઓઢવ ક્રોસ રોડ, અમદાવાદ", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "શુક્ર, 12 ફેબ્રુઆરી 2027", time: "સવારે 06:30", image: "" },
      { name: "મંડપ મુહુર્ત",             venue: "કૌસર - બેન્ક્વેટ હોલ, ઓઢવ એસ.પી. રિંગ રોડ, ઓઢવ ક્રોસ રોડ, અમદાવાદ", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "શુક્ર, 12 ફેબ્રુઆરી 2027", time: "સવારે 07:00", image: "" },
      { name: "જાન આગમન",         venue: "કૌસર - બેન્ક્વેટ હોલ, ઓઢવ એસ.પી. રિંગ રોડ, ઓઢવ ક્રોસ રોડ, અમદાવાદ", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "શુક્ર, 12 ફેબ્રુઆરી 2027", time: "સવારે 10:00 ",  image: "images/baarat.png" },
      { name: "ભોજન સમારંભ",      venue: "કૌસર - બેન્ક્વેટ હોલ, ઓઢવ એસ.પી. રિંગ રોડ, ઓઢવ ક્રોસ રોડ, અમદાવાદ", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "શુક્ર, 12 ફેબ્રુઆરી 2027", time: "સવારે 11:15 થી આપના આગમન સુધી", image: "images/bhojan.svg", stackDateTime: true },
      { name: "હસ્ત મેળાપ",        venue: "કૌસર - બેન્ક્વેટ હોલ, ઓઢવ એસ.પી. રિંગ રોડ, ઓઢવ ક્રોસ રોડ, અમદાવાદ", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "શુક્ર, 12 ફેબ્રુઆરી 2027", time: "સવારે 11:30",  image: "images/wedding.png" },
      { name: "કન્યા વિદાય",       venue: "કૌસર - બેન્ક્વેટ હોલ, ઓઢવ એસ.પી. રિંગ રોડ, ઓઢવ ક્રોસ રોડ, અમદાવાદ", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "શુક્ર, 12 ફેબ્રુઆરી 2027", time: "બપોરે 2:00",         image: "images/kanya-vidai.svg" }
    ]
  },

  /* ---------- 8. Family groups ---------- */
  compliments: {
    show: true,
    intro: {
      heading: "મીઠો ટહુકો",
      // fancyTitle: "શુભ વિવાહ",
      // fancySubtitle: "આનંદના રૂડા અવસર",
      paragraphs: [
        "પત્રિકા લેજો સંભાળી, જો જો  પડી ના જાય, ધીરે ધીરે વાંચો, લીટી રહી ના જાય, સમયની ઘડી છે ન્યારી, કુદરતની કૃપા છે પ્યારી,",
        "અમે રાહ જોઈ રહ્યા છીએ તમારી, તો પછી કરો ને અમારી બહેનના લગ્નમાં આવવાની તૈયારી...."
      ],
      names: ["દેવાંશી", "વૈદેહી", "પરમ", "વ્રજ","હસ્ત", "વૃંદ", "સ્નેહી", "અંશ"]
    },
    groups: [
      {
        heading: "સ્નેહાધીન",
        columns: [
          [
            "સ્વ. દ્વારકાદાસ પુંજીરામ પટેલ",
            "શ્રી મોહનલાલ પુંજીરામ પટેલ",
            "સ્વ. ત્રિકમલાલ પુંજીરામ પટેલ",
            "સ્વ. પ્રવીણભાઈ દ્વારકાદાસ પટેલ",
            "શ્રી ભરતભાઈ દ્વારકાદાસ પટેલ",

          ],
          [
            "શ્રી વિકાસભાઈ દ્વારકાદાસ પટેલ",
            "શ્રી સુહાસભાઈ ત્રિકમલાલ પટેલ",
            "શ્રી પાર્થ ભરતભાઈ પટેલ",
            "શ્રી નીલ ભરતભાઈ પટેલ",
            "શ્રી હેત પંકજકુમાર પટેલ"
          ]
        ]
      },
      {
        heading: "દર્શનાભિલાષી",
        columns: [
          [
            "સ્વ. પશીબેન દ્વારકાદાસ પટેલ",
            "અ.સૌ. કાન્તાબેન મોહનલાલ પટેલ",
            "ગં.સ્વ. મધુબેન ત્રિકમલાલ પટેલ",
            "ગં.સ્વ. સવિતાબેન પ્રવીણભાઈ પટેલ",
            "અ.સૌ. રંજનબેન ભરતભાઈ પટેલ",
          ],
          [
            "અ.સૌ. મીનાબેન વિકાસભાઈ પટેલ",
            "અ.સૌ. પૂજાબેન સુહાસભાઈ પટેલ",
            "અ.સૌ. હેનિલ પાર્થ પટેલ",
            "પૂજા નીલ પટેલ"
          ]
        ]
      },
      {
        heading: "સ્વાગતોત્સુક",
        columns: [
          [
            "સોનલબેન અમિતકુમાર પટેલ",
            "ઉર્મિલાબેન કનૈયાલાલ પટેલ",

          ],
          [
            "રૂપલબેન ચંદ્રેશકુમાર પટેલ",
            "બીનાબેન જયેશકુમાર પટેલ",
          ]
        ]
      }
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
    mapUrl: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7"
    // The calendar button downloads this event (.ics file)
    // calendar: {
    //   title: "Rutvik & Hitarthi — Wedding",
    //   start: "2026-12-12T19:00:00",   // local time, YYYY-MM-DDTHH:MM:SS
    //   end: "2026-12-12T23:59:00",
    //   location: "Kausar - Banquet Hall Ahmedabad"
    // }
  },

  /* ---------- 11. Closing ---------- */
  closing: {
    show: true,
    message: "આપની ઉપસ્થિતિ અને આશીર્વાદ જ અમારા માટે અમૂલ્ય ભેટ છે.",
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
    mapLocationLabel: "Location",
    calendarLabel: "કેલેન્ડરમાં ઉમેરો",
    venueAlt: "લગ્ન સ્થળ",
    logoAlt: "લોગો",
    mapForPrefix: "નકશો ખોલો",
    modalClose: "બંધ કરો",
    backToCover: "Back"
  }
};
