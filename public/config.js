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
  pageTitle: "Hitarthi & Rutvik — Wedding Invitation",
  lang: "en",

  /* Language switch shown in the top-left corner (remove an entry to hide it) */
  languages: [
    { label: "English", href: "english.html" },
    { label: "ગુજરાતી", href: "gujarati.html" }
  ],

  /* Footer */
  footer: {
    show: true,
    copyrightYear: 2027,
    copyrightName: "Hitarthi & Rutvik",
    poweredText: "Powered and secured by {brand}.",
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
    blessing: "श्री गणेशाय नमः",
    message: "We warmly invite you to celebrate the wedding of Hitarthi and Rutvik with us.",
    dateText: "Friday, 12 February 2027",
    buttonText: "Tap to open",
    guestPrefix: "Dear",
    guestName: "",                 // Optional guest name; set here or add ?name=Name to the link
    elephantImage: "",             // optional custom elephant art (used everywhere elephants appear)
    flowerImage: "",               // optional custom flower sprig art
    ganeshImage: "images/ganeshji-photo.jpg",
    bhavaniImage: "images/bhavani-maa.png",
    inviter: {
      label: "Hosts",
      names: ["Shri Pankajkumar Mohanlal Patel", "Smt. Truptiben Pankajkumar Patel"],
      contacts: [
        { address: "34, Rambag Society, Balisana, Dist Patan", phone: "9979255885" },
        { address: "34, Maruti Anand Township, Chitra, Bhavnagar", phone: "7043694646" }
      ]
    }
  },

  /* ---------- 2. Hero ---------- */
  hero: {
    show: true,
    brideName: "Hitarthi",
    groomName: "Rutvik",
    joiner: "&",
    backgroundImage: ""            // e.g. "images/mandap.jpg"
  },

  /* ---------- 3. Family scrolls ---------- */
  families: {
    show: true,
    intro: "By the grace of our family deity, Shri Bhavani Mataji, we are delighted to share the joyful news of Hitarthi and Rutvik's wedding.",
    details: "On Friday, 12 February 2027 (Maha Sud Shashti, Vikram Samvat 2083), Hitarthi and Rutvik will be united in marriage in front of Agnidev, accompanied by Vedic chants and traditional rites.\nPlease join us to bless the couple and celebrate this joyous occasion.",
    people: [
            {
        title: "Hitarthi",
        relation: "Beloved Daughter of",
        parents: ["Shri. Pankajkumar Mohanlal Patel", "Smt. Truptiben Pankajkumar Patel"],
        residence: "Balisana resident (currently in Bhavnagar)",
        grandRelation: "Granddaughter of",
        grandparents: ["Shri Mohanlal Punjiram Patel", "Smt. Kantaben Mohanlal Patel"]
      },
      {
        title: "Rutvik",
        relation: "Beloved Son of",
        parents: ["Shri. Dilipbhai Mohanbhai Patel", "Smt. Bhavanaben Dilipbhai Patel"],
        residence: "Sander resident (currently in Ahmedabad)",
        grandRelation: "Grandson of",
        grandparents: ["Shri. Mohanlal Patel", "Smt. Narmada Patel"]
      },

    ]
  },

  /* ---------- 4. Save the date ---------- */
  saveTheDate: {
    show: true,
    labels: { day: "Date", month: "Month", year: "Year" },
    day: "12",
    month: "FEB",
    year: "2027",
    caption: "\n Vikram Samvat 2083,\n Maha Sud Shashti, Friday"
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
      { type: "photo", image: "images/couple-airport-selfie.jpg", caption: "#howitstarted" },
      { type: "text", text: "Some stories begin with grand gestures. Ours started with a simple conversation." },
      { type: "photo", image: "images/couple-night-selfie.jpg", caption: "#adventures" },
      { type: "text", text: "Friendship grew into something more, and we realized life's best moments were the ones we shared together." },
      { type: "photo", image: "images/couple-evening-selfie.jpg", caption: "#thelittlethings" },
      { type: "text", text: "Every moment with you feels like a beautiful beginning." },
      { type: "photo", image: "images/couple-engagement.jpg", caption: "A moment to treasure", wide: true },
      { type: "photo", image: "images/couple-engagement-outdoor.jpg", caption: "Hand in hand, always.", wide: true }
    ]
  },

  /* ---------- 7. Ceremonies ---------- */
  ceremonies: {
    show: true,
    heading: "Ceremonies",
    events: [
      { name: "Ganesh Sthapana",  venue: "Kausar - Banquet Hall, Odhav S.P Ring Road, Odhav Cross Road, Ahmedabad", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "Fri, 12 Feb 2027", time: "06:30 AM", image: "" },
      { name: "Mandap Muhurat",   venue: "Kausar - Banquet Hall, Odhav S.P Ring Road, Odhav Cross Road, Ahmedabad", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "Fri, 12 Feb 2027", time: "07:00 AM", image: "" },
      { name: "Jan Agaman",       venue: "Kausar - Banquet Hall, Odhav S.P Ring Road, Odhav Cross Road, Ahmedabad", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "Fri, 12 Feb 2027", time: "10:00 AM", image: "images/baarat.png" },
      { name: "Bhojan Samarambh", venue: "Kausar - Banquet Hall, Odhav S.P Ring Road, Odhav Cross Road, Ahmedabad", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "Fri, 12 Feb 2027", time: "11:15 AM onwards ", image: "images/bhojan.svg" },
      { name: "Hast Melap",       venue: "Kausar - Banquet Hall, Odhav S.P Ring Road, Odhav Cross Road, Ahmedabad", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "Fri, 12 Feb 2027", time: "11:30 AM", image: "images/wedding.png" },
      { name: "Kanya Vidai",      venue: "Kausar - Banquet Hall, Odhav S.P Ring Road, Odhav Cross Road, Ahmedabad", mapLink: "https://maps.app.goo.gl/kNjzYmsfd9wKttek7", date: "Fri, 12 Feb 2027", time: "02:00 PM", image: "images/kanya-vidai.svg" }
    ]
  },

  /* ---------- 8. Family groups ---------- */
  compliments: {
    show: true,
    intro: {
      heading: "A Sweet Note",
      paragraphs: [
        "Please keep this invitation safe and read it carefully, line by line, so no detail is missed. Nature has blessed us with this special moment.",
        "We are eagerly waiting for you. Please join us to celebrate our sister's wedding!"
      ],
      names: ["Het", "Devanshi", "Vaidehi", "Param", "Vraj","Hast","Vrund","Snehi","Ansh"]
    },
    groups: [
      {
        heading: "With Love",
        columns: [
          [
            "Late Dwarkadas Punjiram Patel",
            "Shri Mohanlal Punjiram Patel",
            "Late Trikamlal Punjiram Patel",
            "Late Pravinbhai Dwarkadas Patel",
            "Shri Bharatbhai Dwarkadas Patel"
          ],
          [
            "Shri Vikasbhai Dwarkadas Patel",
            "Shri Suhasbhai Trikamlal Patel",
            "Shri Parthbhai Bharatbhai Patel",
            "Shri Neel Bharatbhai Patel",
            "Shri Het Pankajkumar Patel"
          ]
        ]
      },
      {
        heading: "Looking Forward to Seeing You",
        columns: [
          [
            "Late Pashiben Dwarkadas Patel",
            "Smt. Kantaben Mohanlal Patel",
            "Gangaswaroop Madhuben Trikamlal Patel",
            "Gangaswaroop Savitaben Pravinbhai Patel",
            "Smt. Ranjanben Bharatbhai Patel"
          ],
          [
            "Smt. Meenaben Vikasbhai Patel",
            "Smt. Poojaben Suhasbhai Patel",
            "Smt. Henil Parthbhai Patel",
            "Pooja Neel Patel"
          ]
        ]
      },
      {
        heading: "Eager to Welcome You",
        columns: [
          [
            "Sonalben Amitkumar Patel",
            "Urmilaben Kaniyalal Patel"
          ],
          [
            "Rupalben Chandreshkumar Patel",
            "Binaben Jayeshkumar Patel"
          ]
        ]
      }
    ]
  },

  /* ---------- 9. Things to note ---------- */
  notes: {
    show: false,
    heading: "Things to Note",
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
    message: "Your presence means everything to us.",
    backgroundImage: ""            // e.g. "images/palace-sunset.jpg"
  },

  /* ---------- UI Labels ---------- */
  ui: {
    languageLabel: "Language",
    musicPlay: "Play music",
    musicPause: "Pause music",
    quickLinksLabel: "Quick links",
    instagramLabel: "Instagram",
    mapLabel: "Open map",
    mapLocationLabel: "Google Location",
    calendarLabel: "Add to calendar",
    venueAlt: "Wedding venue",
    logoAlt: "Logo",
    mapForPrefix: "Open map for",
    modalClose: "Close",
    backToCover: "Back to cover"
  }
};
