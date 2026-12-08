/**
 * BIRTHDAY WEBSITE CONFIGURATION
 * -------------------------------------------------------------------------
 * All photos are loaded from `assets/photo gallery/` in chronological order.
 * Only timeline dates are shown under photos (no descriptions).
 */

window.BIRTHDAY_CONFIG = {
  // General & Hero Details
  brotherName: "Satheesani",
  celebrationTitle: "Happy Birthday Satheesaniiiii",
  monogram: "S",
  editionLabel: "DEC 22 · SCRAPBOOK",
  birthdayDate: "December 22, 2026",
  birthdayMonth: 12,
  birthdayDay: 22,
  ageOrMilestone: "2014 to 2026 · Good times & bigger smiles ★",
  heroEyebrow: "BROTHER'S DAY · DEC 22",
  heroHeadline: "Happy Birthday Satheesaniiiii",
  heroSubtitle:
    "All our old phone clicks, blurry selfies, and growing-up memories from 2014 to right now.",
  heroPhoto: {
    src: "assets/photo gallery/WhatsApp Image 2026-11-01 at 6.03.36 PM.jpeg",
    alt: "Satheesani and brother",
    date: "Nov 1, 2026"
  },

  // Theme & Accent ("light" or "dark" default)
  defaultTheme: "light",

  // Prologue / Intro Quote
  prologue: {
    label: "MEMORY BOOK",
    quote:
      "We didn't realize we were making memories back then — we just knew we were having fun.",
    note:
      "Scroll through all our old clicks from 2014 to 2026, tap any Polaroid to zoom in, and open your card at the bottom!"
  },

  // Chronological Photo Timeline (Year by Year — Dates Only, No Descriptions)
  timelineSection: {
    label: "FLASHBACKS",
    title: "Through the Years",
    subtitle: "2014 — 2026"
  },
  timeline: [
    {
      chapter: "01",
      year: "2014",
      dateRange: "Jun 14 – Dec 22, 2014",
      photo: {
        src: "assets/photo gallery/IMG-20141222-WA0001.jpg",
        alt: "Photo from December 22, 2014",
        date: "Dec 22, 2014"
      }
    },
    {
      chapter: "02",
      year: "2015",
      dateRange: "Jul 13, 2015",
      photo: {
        src: "assets/photo gallery/WP_20150713_007.jpg",
        alt: "Photo from July 13, 2015",
        date: "Jul 13, 2015"
      }
    },
    {
      chapter: "03",
      year: "2016",
      dateRange: "Apr 19 – Dec 31, 2016",
      photo: {
        src: "assets/photo gallery/WP_20160814_002.jpg",
        alt: "Photo from August 14, 2016",
        date: "Aug 14, 2016"
      }
    },
    {
      chapter: "04",
      year: "2017",
      dateRange: "Jan 1 – Aug 15, 2017",
      photo: {
        src: "assets/photo gallery/IMG-20170413-WA0001.jpg",
        alt: "Photo from April 13, 2017",
        date: "Apr 13, 2017"
      }
    },
    {
      chapter: "05",
      year: "2018",
      dateRange: "Feb 12 – Sep 4, 2018",
      photo: {
        src: "assets/photo gallery/IMG_20180822_100746969.jpg",
        alt: "Photo from August 22, 2018",
        date: "Aug 22, 2018"
      }
    },
    {
      chapter: "06",
      year: "2026",
      dateRange: "Oct 30 – Nov 1, 2026",
      photo: {
        src: "assets/photo gallery/WhatsApp Image 2026-11-01 at 6.02.57 PM.jpeg",
        alt: "Photo from November 1, 2026",
        date: "Nov 1, 2026"
      }
    }
  ],

  // Full Photo Gallery (All 29 Photos Sorted by Timeline — Date Only Under Photos)
  gallerySection: {
    label: "PHOTO ALBUM",
    title: "All Frames (2014 – 2026)",
    subtitle: "Tap any Polaroid to swipe full screen."
  },
  gallery: [
    {
      src: "assets/photo gallery/photo0749.jpg",
      date: "Jun 14, 2014",
      category: "2014",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/1398708_582315855175964_294657139_o.jpg",
      date: "Jun 16, 2014",
      category: "2014",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/IMG_20140720_101615.jpg",
      date: "Jul 20, 2014",
      category: "2014",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/photo0868.jpg",
      date: "Aug 10, 2014",
      category: "2014",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/CYMERA_20141030_151652.jpg",
      date: "Oct 30, 2014",
      category: "2014",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/photo1021.jpg",
      date: "Nov 1, 2014",
      category: "2014",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/1419177678815.jpg",
      date: "Dec 21, 2014",
      category: "2014",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/IMG-20141222-WA0001.jpg",
      date: "Dec 22, 2014",
      category: "2014",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/WP_20150713_007.jpg",
      date: "Jul 13, 2015",
      category: "2015",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/WP_20160419_029.jpg",
      date: "Apr 19, 2016",
      category: "2016",
      aspect: "landscape"
    },
    {
      src: "assets/photo gallery/WP_20160814_002.jpg",
      date: "Aug 14, 2016",
      category: "2016",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/WP_20160911_07_45_48_Pro.jpg",
      date: "Sep 11, 2016",
      category: "2016",
      aspect: "landscape"
    },
    {
      src: "assets/photo gallery/WP_20161102_14_19_31_Pro.jpg",
      date: "Nov 2, 2016",
      category: "2016",
      aspect: "landscape"
    },
    {
      src: "assets/photo gallery/WP_20161231_22_57_55_Pro.jpg",
      date: "Dec 31, 2016",
      category: "2016",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/WP_20170101_02_42_25_Pro.jpg",
      date: "Jan 1, 2017",
      category: "2017",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/IMG-20170413-WA0001.jpg",
      date: "Apr 13, 2017",
      category: "2017",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/IMG-20170815-WA0002.jpg",
      date: "Aug 15, 2017",
      category: "2017",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/20180212_175827.jpg",
      date: "Feb 12, 2018",
      category: "2018",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/20180312_095105.jpg",
      date: "Mar 12, 2018",
      category: "2018",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/IMG_20180727_100649324.jpg",
      date: "Jul 27, 2018",
      category: "2018",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/IMG_20180727_100833753.jpg",
      date: "Jul 27, 2018",
      category: "2018",
      aspect: "landscape"
    },
    {
      src: "assets/photo gallery/IMG_20180822_100746969.jpg",
      date: "Aug 22, 2018",
      category: "2018",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/IMG_20180904_174156606.jpg",
      date: "Sep 4, 2018",
      category: "2018",
      aspect: "landscape"
    },
    {
      src: "assets/photo gallery/WhatsApp Image 2026-10-30 at 12.49.17 PM.jpeg",
      date: "Oct 30, 2026",
      category: "2026",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/WhatsApp Image 2026-10-30 at 12.49.33 PM.jpeg",
      date: "Oct 30, 2026",
      category: "2026",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/WhatsApp Image 2026-10-30 at 12.54.29 PM.jpeg",
      date: "Oct 30, 2026",
      category: "2026",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/1.jpeg",
      date: "Oct 2026",
      category: "2026",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/WhatsApp Image 2026-11-01 at 6.02.57 PM.jpeg",
      date: "Nov 1, 2026",
      category: "2026",
      aspect: "portrait"
    },
    {
      src: "assets/photo gallery/WhatsApp Image 2026-11-01 at 6.03.36 PM.jpeg",
      date: "Nov 1, 2026",
      category: "2026",
      aspect: "landscape"
    }
  ],

  // Digital Birthday Card & Heartfelt Letter
  letterSection: {
    label: "SURPRISE CARD",
    title: "A Birthday Note",
    subtitle: "Tap the star sticker to open your birthday card!"
  },
  card: {
    frontEyebrow: "DEC 22 · FOR MY BRO",
    frontTitle: "Happy Birthday Satheesaniiiii!",
    frontSubtitle: "From 2014 to 2026 — tap to open",
    sealInitial: "★",
    salutation: "Dear Satheesaniii,",
    paragraphs: [
      "I wanted to put together something fun with all our old photos — from those 2014 phone camera days right up to now.",
      "Looking back at every picture, what never changed is how funny, kind, and real you've always been. Even when we're doing completely random stuff at home like teaching maths that i never gonna forget it and the hotel food we had that time it was nostalgic then time you had promotion to advice me as guide the decision maker ,situation handler,strongest person, family entertainer i think we got closer after get married before that we had not that much closer but i have fun with you and has fear to coz of all the time you ask me to say the tables that really makes me fear to talk after marraige you gave comfortable that i can share anything and you gave me trust that you never open my talks to others ,at the time of your marraige it felts like something i am gonna  miss nu but the first hug when i am leaving from the chennai after that akka vah church la pathutu varumbothu that leaving time i just want to simple hug and  i try to say i am happy satheesani but the word havn't come from my mouth instead that my tears comes ,after that shoulder becomes the place where i can bring out tears.",
      "I hope this year brings you huge laughs, zero stress, good food, and every single thing you've been wishing for.",
      "we have the responsiblity and power to develop this family ,I'll be the biggest support for you ",
      "Happy Birthday Satheesaniiiii! Always proud to be your brother and greatest role of being father."
    ],
    closing: "Lots of pasam,",
    signature: "Your Brother 🎈"
  }
};
