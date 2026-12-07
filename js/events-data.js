/* =====================================================================
   FLORIDA ORIENTEERING — EVENTS DATA
   ---------------------------------------------------------------------
   BACKUP EVENTS + ANYTIME COURSES
   If a Google Sheet is set up (see js/config.js), live events come from
   the sheet and the EVENTS list below is only a backup.
   If no sheet is set up, edit the EVENTS list below to change events.
   The Events list, Calendar, Map and every Event Detail page are built
   automatically.

   HOW TO ADD AN EVENT
   1. Copy one of the event blocks below (from { to },).
   2. Paste it into the list and change the details.
   3. Give it a unique "id" (lowercase, dashes, no spaces).
   4. Save the file. That's it.

   Anything you leave out is filled in from EVENT_DEFAULTS.
   Anything set to "" or left out shows as "To be announced".

   DATE FORMAT: "YYYY-MM-DD"   e.g. "2027-02-06"
   SERIES: "FLO", "SOAR", "GAOC" (or any other club code)
   ===================================================================== */

/* Information that is usually the same at every FLO event.
   Change it here once instead of in every event. */
const EVENT_DEFAULTS = {
  price: "",                 // e.g. "$10 individual / $15 group"
  startWindow: "",           // e.g. "9:00 AM – 11:00 AM"
  coursesClose: "",          // e.g. "1:00 PM"
  parking: "",
  access: "",
  whatToBring: "",           // e.g. "Water, a compass and trail shoes" — ask the client for their usual wording
  notes: ""
};

/* =====================================================================
   ANYTIME COURSES (MapRun) — rarely change, so they live here.
   lat/lng are CITY-LEVEL APPROXIMATIONS for the map pins.
   ===================================================================== */

/* Permanent courses: physical QR/NFC markers in the park */
const PERMANENT_COURSES = [
  {
    park: "Florida Agricultural Museum", city: "Palm Coast",
    what3words: "https://what3words.com/tailwind.lessening.skirmish",
    lat: 29.52, lng: -81.30,
    maps: [
      { label: "Beginner map", url: "https://floridaorienteering.org/PermanentCourses/FAM/FAM_Perm_Courses.7500_Text_P.Beginner.pdf" },
      { label: "Intermediate map", url: "https://floridaorienteering.org/PermanentCourses/FAM/FAM_Perm_Courses.7500_Text_P.Intermediate.pdf" }
    ],
    results: "https://results.maprun.net/#/events_list?daysHistory=10000&where=USA/Florida/Central%20Florida/FL%20Agricultural%20Museum%20Permanent%20Courses&showSelector=true&showMap=false"
  },
  {
    park: "Kelly Park", city: "Apopka",
    what3words: "https://what3words.com/tombstone.goad.forgot",
    lat: 28.76, lng: -81.50,
    maps: [
      { label: "Beginner map", url: "https://floridaorienteering.org/PermanentCourses/KellyWest/KellyWest_Perm_Beginner_Map_5000.pdf" },
      { label: "Intermediate map", url: "https://floridaorienteering.org/PermanentCourses/KellyWest/KellyWest_Perm_Intermediate_Map_5000.pdf" }
    ],
    results: "https://results.maprun.net/#/events_list?daysHistory=10000&where=USA/Florida/Central%20Florida/Kelly%20Park%20Permanent%20Courses&showSelector=true&showMap=false"
  },
  {
    park: "Moss Park", city: "Orlando",
    what3words: "https://what3words.com/inflame.riches.lanky",
    lat: 28.38, lng: -81.19,
    maps: [
      { label: "Beginner map", url: "https://floridaorienteering.org/PermanentCourses/MossPark/MossPark_BeginnerCourse_5000.pdf" },
      { label: "Intermediate map", url: "https://floridaorienteering.org/PermanentCourses/MossPark/MossPark_IntermediateCourse_5000.pdf" }
    ],
    results: "https://results.maprun.net/#/events_list?daysHistory=10000&where=USA/Florida/Central%20Florida/Moss%20Park%20Permanent%20Courses&showSelector=true&showMap=false"
  },
  {
    park: "Markham Park", city: "Sunrise",
    what3words: "https://what3words.com/crawls.gain.spatula",
    lat: 26.13, lng: -80.35,
    maps: [
      { label: "Beginner map", url: "https://floridaorienteering.org/PermanentCourses/MarkhamPark/MarkhamPark_PermanentCourses.10000_Text_L.Yellow.pdf" },
      { label: "Intermediate map", url: "https://floridaorienteering.org/PermanentCourses/MarkhamPark/MarkhamPark_PermanentCourses.10000_Symb_L.Orange.pdf" },
      { label: "Advanced map", url: "https://floridaorienteering.org/PermanentCourses/MarkhamPark/MarkhamPark_PermanentCourses.10000_Symb_L.Green.pdf" }
    ],
    results: "https://results.maprun.net/#/events_list?daysHistory=10000&where=USA/Florida/South%20Florida/Markham%20Park&showSelector=true&showMap=false"
  }
];

/* ROYO (Run On Your Own) courses: no markers, MapRun uses phone GPS.
   Printable maps for each are on the old ROYO page (ROYO_PAGE). */
const ROYO_PAGE = "https://floridaorienteering.org/ROYO.htm";
const ROYO_COURSES = [
  { park: "Croom North", city: "Brooksville", w3w: "pads.barge.flasks", lat: 28.60, lng: -82.30 },
  { park: "Croom South", city: "Brooksville", w3w: "activism.flow.doves", lat: 28.55, lng: -82.30 },
  { park: "Dunns Creek State Park", city: "Palatka", w3w: "applaud.nutmeg.gladiators", lat: 29.58, lng: -81.60 },
  { park: "Flaming Arrow Scout Reserve", city: "Lake Wales", w3w: "creates.clash.comfy", lat: 27.90, lng: -81.48, note: "Scouts only" },
  { park: "Florida Agricultural Museum", city: "Palm Coast", w3w: "enter.underscore.detonate", lat: 29.53, lng: -81.29 },
  { park: "GT Bray Park", city: "Bradenton", w3w: "slope.mats.secrets", lat: 27.47, lng: -82.60 },
  { park: "Kelly Park", city: "Apopka", w3w: "liking.grub.ignore", lat: 28.77, lng: -81.51 },
  { park: "Lake Louisa State Park (Beach Start)", city: "Clermont", w3w: "hamster.bakery.matting", lat: 28.46, lng: -81.73 },
  { park: "Lake Louisa State Park (Dixie Lake Start)", city: "Clermont", w3w: "parts.headset.tinfoil", lat: 28.45, lng: -81.74 },
  { park: "Little Big Econ / Snow Hill", city: "Oviedo", w3w: "subplots.comfy.cages", lat: 28.68, lng: -81.13 },
  { park: "Mead Garden", city: "Winter Park", w3w: "bearings.modern.wink", lat: 28.59, lng: -81.36, note: "Training map" },
  { park: "Moss Park – Split Oak Forest", city: "Orlando", w3w: "chattered.sailing.pitiful", lat: 28.37, lng: -81.20 },
  { park: "Newnans Lake State Forest", city: "Gainesville", w3w: "prompt.muscular.feathered", lat: 29.66, lng: -82.22 },
  { park: "Rock Springs Run State Reserve", city: "Apopka", w3w: "mild.masks.smuggler", lat: 28.80, lng: -81.44 },
  { park: "Silver Springs State Park", city: "Silver Springs", w3w: "brash.frog.liquids", lat: 29.20, lng: -82.04 },
  { park: "Split Oak Forest / Eagles Roost", city: "Orlando", w3w: "devour.nylon.pivot", lat: 28.36, lng: -81.21 },
  { park: "Tom Brown Park", city: "Tallahassee", w3w: "gravel.melons.oatmeal", lat: 30.45, lng: -84.23 },
  { park: "Woodpecker West", city: "Pittman", w3w: "term.ousting.scribble", lat: 29.00, lng: -81.65 }
];

/* LIVE EVENTS — 2026/2027 season.
   Copied from the current events page. Addresses, prices, start windows
   and parking details are blank because the current site does not list
   them — fill them in from the Monday event email.
   lat/lng are CITY-LEVEL APPROXIMATIONS for the map; replace them with
   the exact staging location when known. */
const EVENTS = [
  {
    id: "2026-12-05-phipps-park",
    date: "2026-12-05",
    series: "SOAR",
    name: "Elinor Klapp Phipps Park – Area 10 NNOC Qualifier",
    park: "Elinor Klapp Phipps Park",
    city: "Tallahassee",
    address: "",
    staging: "",
    what3words: "https://what3words.com/kept.hacking.outspoken",
    lat: 30.52, lng: -84.27,
    tags: ["NNOC Qualifier"],
    registration: [
      { label: "Register (EventReg)", url: "https://suncoastorienteering.com/event-elinor-klapp-phipps-park/" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/1GHD8RqfA6UV9Y7mzDTAuyjt_N0TAe0khombu97abSb8" }
    ],
    externalPage: "https://suncoastorienteering.com/event-elinor-klapp-phipps-park/"
  },
  {
    id: "2026-12-12-san-felasco",
    date: "2026-12-12",
    series: "FLO",
    name: "San Felasco Hammock Preserve – Area 11 & 12 NNOC Qualifier",
    park: "San Felasco Hammock Preserve",
    city: "Alachua",
    address: "",
    staging: "",
    what3words: "https://what3words.com/silly.huddle.formal",
    lat: 29.73, lng: -82.45,
    tags: ["NNOC Qualifier"],
    registration: [
      { label: "Register (EventReg)", url: "https://eventreg.orienteeringusa.org/register/san-felasco" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/1FL5_rLFrXcHgNTGly-hHf2e4QBhPYOCfctjf5MKY-OE" }
    ]
  },
  {
    id: "2027-01-09-lake-louisa",
    date: "2027-01-09",
    series: "FLO",
    name: "Lake Louisa",
    park: "Lake Louisa",
    city: "Clermont",
    address: "",
    staging: "",
    what3words: "https://what3words.com/flake.residual.grunt",
    lat: 28.46, lng: -81.73,
    registration: [
      { label: "Register (EventReg)", url: "https://eventreg.orienteeringusa.org/register/lake-louisa" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/1JjfrCnR8bEGhXVpajx6trfgpsI6XGMZKkIc7zzlYdLY" }
    ]
  },
  {
    id: "2027-01-16-carlton-reserve",
    date: "2027-01-16",
    series: "SOAR",
    name: "T. Mabry Carlton Reserve",
    park: "T. Mabry Carlton Reserve",
    city: "Venice",
    address: "",
    staging: "",
    what3words: "https://what3words.com/chatter.overwork.profiled",
    lat: 27.10, lng: -82.35,
    registration: [
      { label: "Register (EventReg)", url: "https://eventreg.orienteeringusa.org/register/mabrycarltonreserve" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/1lxl2uztegfSYIA31KD8Svp4RzFZKe6m_bdtjzyhe2t8" }
    ],
    externalPage: "https://eventreg.orienteeringusa.org/register/mabrycarltonreserve"
  },
  {
    id: "2027-01-15-georgia-navigator-cup",
    date: "2027-01-15",
    endDate: "2027-01-18",
    series: "GAOC",
    name: "Georgia Navigator Cup",
    park: "",
    city: "Rutledge, GA",
    address: "",
    staging: "",
    what3words: "https://what3words.com/delirious.tester.slab",
    lat: 33.63, lng: -83.61,
    registration: [],
    externalPage: "https://gaorienteering.org/Special_Events/GNC2026/GOFindex.htm"
  },
  {
    id: "2027-01-30-sand-hills",
    date: "2027-01-30",
    series: "SOAR",
    name: "Sand Hills Scout Reservation",
    park: "Sand Hills Scout Reservation",
    city: "Brooksville",
    address: "",
    staging: "",
    what3words: "https://what3words.com/zapped.beehive.otters",
    lat: 28.62, lng: -82.42,
    registration: [
      { label: "Register (EventReg)", url: "https://eventreg.orienteeringusa.org/register/sandhillsscout" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/1RtWEPnG-v6cjIXR_izwkjDd9afSLKykuGyJzWF0fiHI" }
    ],
    externalPage: "https://eventreg.orienteeringusa.org/register/sandhillsscout"
  },
  {
    id: "2027-02-06-silver-springs",
    date: "2027-02-06",
    series: "FLO",
    name: "Silver Springs Equestrian Area",
    park: "Silver Springs Equestrian Area",
    city: "Silver Springs",
    address: "",
    staging: "",
    what3words: "https://what3words.com/viewings.helpers.push",
    lat: 29.21, lng: -82.05,
    tags: ["New map!"],
    registration: [
      { label: "Public Pre-registration", url: "https://docs.google.com/spreadsheets/d/19JIBkChaEJuPlSUh05Pk45eP9Hyq9P1pQE1i27Ly9DE" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/15UtUgzdzctkO2-o7ztsrgex2D2gpWB7FkZtDr7EMCho" }
    ]
  },
  {
    id: "2027-02-13-north-fl-tbd",
    date: "2027-02-13",
    series: "SOAR",
    name: "North Florida (venue TBD)",
    park: "",
    city: "North Florida",
    address: "",
    staging: "",
    what3words: "",
    tags: ["Venue TBD"],
    registration: []
  },
  {
    id: "2027-02-20-myakkahatchee",
    date: "2027-02-20",
    series: "SOAR",
    name: "Myakkahatchee Creek Environmental Park",
    park: "Myakkahatchee Creek Environmental Park",
    city: "North Port",
    address: "",
    staging: "",
    what3words: "https://what3words.com/guarded.choral.maverick",
    lat: 27.06, lng: -82.21,
    registration: [
      { label: "Register (EventReg)", url: "https://eventreg.orienteeringusa.org/register/myakahattchee" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/1nWY2m9bJrkVzl6h-TkxjNnskIqbFn4QhM2jkSHb_09c" }
    ],
    externalPage: "https://eventreg.orienteeringusa.org/register/myakahattchee"
  },
  {
    id: "2027-02-27-stephen-wortham",
    date: "2027-02-27",
    series: "SOAR",
    name: "Stephen Wortham Park – SOAR Score-O Championships",
    park: "Stephen Wortham Park",
    city: "Riverview",
    address: "",
    staging: "",
    what3words: "https://what3words.com/continuously.writing.plans",
    lat: 27.87, lng: -82.33,
    tags: ["Championship"],
    registration: [
      { label: "Register (EventReg)", url: "https://eventreg.orienteeringusa.org/register/stephenwortham" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/1I4QWlTUjRZwe2OZTAByCMPoic8ZjHgiPimwRf1f6IQk" }
    ],
    externalPage: "https://eventreg.orienteeringusa.org/register/stephenwortham"
  },
  {
    id: "2027-03-06-croom",
    date: "2027-03-06",
    series: "FLO",
    name: "Croom Smith Prairie Trailhead",
    park: "Croom Smith Prairie Trailhead",
    city: "Brooksville",
    address: "",
    staging: "",
    what3words: "https://what3words.com/crank.shank.steroids",
    lat: 28.58, lng: -82.30,
    tags: ["New map!"],
    registration: [
      { label: "Public Pre-registration", url: "https://docs.google.com/spreadsheets/d/1YC50x2CeJJfHgdBYZp_zGqv_YqqZME00uBTudc5CvE0" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/1qgoQlo9LQOzh8aIeqUQwIbJ-gt2vd-NkSDzUHNaLwyg" }
    ]
  },
  {
    id: "2027-04-03-soar-championships",
    date: "2027-04-03",
    series: "SOAR",
    name: "SOAR Orienteering Championships",
    park: "",
    city: "",
    address: "",
    staging: "",
    what3words: "",
    tags: ["Venue TBD", "Championship"],
    registration: []
  },
  {
    id: "2027-04-10-flo-tbd",
    date: "2027-04-10",
    series: "FLO",
    name: "FLO Event (venue TBD)",
    park: "",
    city: "",
    address: "",
    staging: "",
    what3words: "",
    tags: ["Venue TBD"],
    registration: []
  },
  {
    id: "2027-05-08-ag-museum",
    date: "2027-05-08",
    series: "FLO",
    name: "Florida Agricultural Museum",
    park: "Florida Agricultural Museum",
    city: "Palm Coast",
    address: "",
    staging: "",
    what3words: "https://what3words.com/flirt.narrowest.delirious",
    lat: 29.52, lng: -81.30,
    registration: [
      { label: "Public Pre-registration", url: "https://docs.google.com/spreadsheets/d/1_MqaO18dlriGHDSonBGS4Nutd5JRpnmblOlZCX9LiDI" },
      { label: "JROTC Registration", url: "https://docs.google.com/spreadsheets/d/10UKTr_Te-X-JuxXd0doL6vTTgbGthpdougB2n9SQtkc" }
    ]
  },
  {
    id: "2027-06-12-little-big-econ",
    date: "2027-06-12",
    series: "FLO",
    name: "Little Big Econ State Forest (Barr St)",
    park: "Little Big Econ State Forest",
    city: "Oviedo",
    address: "",
    staging: "",
    what3words: "https://what3words.com/swordfish.arranging.earbuds",
    lat: 28.68, lng: -81.17,
    registration: [
      { label: "Public Pre-registration", url: "https://docs.google.com/spreadsheets/d/1ZmctY4EGN3PUB41QMF8pwgWxypZHfwjvwjzmYZxYu-Q" }
    ]
  }

  /* EXAMPLE of a fully filled-in event (copy this pattern):
  ,{
    id: "2027-03-20-moss-park",
    date: "2027-03-20",
    series: "FLO",
    name: "Moss Park",
    park: "Moss Park",
    city: "Orlando",
    address: "Full street address here",
    staging: "Pavilion name / where to check in",
    what3words: "https://what3words.com/word.word.word",
    lat: 28.39, lng: -81.20,
    price: "$10 individual / $15 group",
    startWindow: "9:00 AM – 11:00 AM",
    coursesClose: "1:00 PM",
    parking: "The park does NOT take cash. Buy your parking pass online before you arrive.",
    access: "",
    notes: "",
    registration: [
      { label: "Pre-register", url: "https://..." }
    ]
  }
  */
];
