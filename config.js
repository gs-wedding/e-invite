/* =====================================================================
   WEDDING INVITE — ALL CONTENT LIVES HERE
   Edit the values below; you never need to touch index.html or script.js.
   Everything marked PLACEHOLDER must be replaced with your real details.
   ===================================================================== */

window.INVITE = {
  /* ---------- The couple (PLACEHOLDER) ---------- */
  bride: {
    name: "Rajagowri G",
    parents: "Daughter of Mr. Giridharan K & Mrs. Rajeshwari G",
  },
  groom: {
    name: "Arunsivaram R",
    parents: "Son of Mr. Ramamurthy P & Mrs. Shanmugalakshmi R",
  },
  // Initials shown on the envelope
  monogram: ["G", "S"],

  // Text shown in the browser tab (keep it short; WhatsApp uses the full names separately)
  tabTitle: "G & S · Wedding Invitation",

  // Line above the names
  blessing:
    "With the blessings of our families,<br>we joyfully invite you to celebrate<br>the sacred union of",

  /* ---------- Muhurtham date & time (PLACEHOLDER) ----------
     Used for the scratch-to-reveal date and the live countdown.
     Format: YYYY-MM-DDTHH:MM:SS+05:30  (India time)              */
  weddingDateTime: "2027-03-04T07:30:00+05:30",

  // Line that appears with the countdown once all three hearts are scratched
  countdownLine: "The start of a beautiful journey…",

  /* ---------- Venues ----------
     The first is the main venue. Add more for other events (each gets its own card).
     The "label" shows above the venue name; leave "" for none. */
  venues: [
    {
      label: "Wedding · 3 & 4 March",
      name: "Saral Swaram Community Hall",
      address: "Anuvijay Township, Kudankulam",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Saral+Swaram+Community+Hall+Anuvijay+Township+Chettikulam+Kudankulam+627120",
      photo: "images/venue.jpg",
    },
    {
      label: "Reception · 6 March",
      name: "VMS Mahal",
      address: "Maharaja Nagar, Tirunelveli",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=VMS+Mahal+3rd+Main+Rd+Maharaja+Nagar+Tirunelveli+627011",
      photo: "images/venue-2.jpg",
    },
  ],

  /* ---------- Timeline ---------- */
  days: [
    {
      label: "Day One",
      weekday: "Wednesday",
      date: "3rd March, 2027",
      place: "Anuvijay Township",
      events: [
        { time: "10:00", ampm: "AM", title: "Nichaya Thambulam", sub: "The Engagement" },
        { time: "2:00", ampm: "PM", title: "Haldi Carnival", sub: "Flowers & Laughter" },
        { time: "7:00", ampm: "PM", title: "Sangeet", sub: "Music & Dance" },
      ],
    },
    {
      label: "Day Two",
      weekday: "Thursday",
      date: "4th March, 2027",
      place: "Anuvijay Township",
      events: [
        { time: "6:40", ampm: "AM", title: "Kasi Yatra", sub: "The Pilgrim's Detour" },
        { time: "7:30", ampm: "AM", title: "Muhurtham", sub: "The Sacred Knot" },
        { time: "12:00", ampm: "PM", title: "Reception", sub: "Blessings & Lunch" },
        { time: "5:30", ampm: "PM", title: "Nalangu", sub: "Games" },
      ],
    },
    {
      label: "Day Three",
      weekday: "Saturday",
      date: "6th March, 2027",
      place: "Tirunelveli",
      events: [
        { time: "11:30", ampm: "AM", title: "Reception", sub: "Blessings & Lunch" },
      ],
    },
  ],

  /* ---------- Rituals ----------
     "image" can point to your own photo/illustration (jpg/png/svg, portrait ~5:6). */
  rituals: [
    {
      title: "Nichaya Thambulam",
      image: "images/rituals/nichaya-thambulam.svg",
      text: "Official betrothal and engagement ceremony where both families exchange plates of fruits, betel leaves, and clothes to formally confirm the alliance.",
    },
    {
      title: "Haldi Carnival",
      image: "images/rituals/haldi.svg",
      text: "A colourful, carefree carnival to kick off the celebrations. Family and friends shower the bride and groom with flowers, followed by music, games and plenty of laughter all afternoon.",
    },
    {
      title: "Sangeet",
      image: "images/rituals/sangeet.svg",
      text: "An evening of music and dance where both families take the stage. Songs, choreographed performances and a lot of cheering bring everyone together on the eve of the wedding.",
    },
    {
      title: "Kasi Yatra",
      image: "images/rituals/kasi-yathra.svg",
      text: "Mock pilgrimage where the groom pretends to renounce worldly life for Kasi, and the bride's father persuades him to return and embrace married life.",
    },
    {
      title: "Malai Matral",
      image: "images/rituals/maalai-maatral.svg",
      text: "Playful exchange of flower garlands between the bride and groom, often involving uncles lifting the couple while cheering.",
    },
    {
      title: "Oonjal",
      image: "images/rituals/oonjal.svg",
      text: "The couple sits on a decorated swing while married women sing traditional songs, offer milk and bananas, and ward off the evil eye.",
    },
    {
      title: "Kanniha Dhanam",
      image: "images/rituals/kanya-dhanam.svg",
      text: "The bride's parents formally give away their daughter to the groom, entrusting her care and companionship to him.",
    },
    {
      title: "Mangalya Dharanam",
      image: "images/rituals/mangalya-dharanam.svg",
      text: "The auspicious moment where the groom ties the sacred Thirumangalyam (Thali) around the bride's neck amidst Nadaswaram music.",
    },
    {
      title: "Pani Grahanam",
      image: "images/rituals/paani-grahanam.svg",
      text: "The groom holds the bride's right hand, promising to stand by her and take lifelong responsibility for her well-being.",
    },
    {
      title: "Saptapadi",
      image: "images/rituals/saptapadhi.svg",
      text: "The couple takes seven sacred steps together around the ceremonial fire, sealing their marriage vows and lifelong partnership.",
    },
    {
      title: "Nalangu",
      image: "images/rituals/nalangu.svg",
      text: "Post-wedding lighthearted games and rituals involving turmeric, sandalwood, and rolling coconuts to help the couple relax and bond.",
    },
  ],

  /* ---------- Families ----------
     Use "" (empty string) to add a small gap between groups. */
  brideFamily: [
    "Mr. Giridharan K", "Mrs. Rajeshwari G",
  ],
  groomFamily: [
    "Mr. Ramamurthy P", "Mrs. Shanmugalakshmi R", "",
    "Mr. Jayavishnu R",
    "Appu 🐾",
  ],

  /* ---------- Contacts (footer) ----------
     Shown at the bottom of the invite; tapping one opens the phone dialler.
     Numbers are stored scrambled ("code") so they don't appear as plain digits in the files
     or in searches; the page unscrambles them for guests. To make a code for a new 10-digit
     mobile number, open any browser's console (F12 → Console) and run:
       btoa("9876543210".split("").reverse().join(""))
     with the new number in place of 9876543210, and paste the result as the code.
     +91 is added automatically. (A plain number: "9876543210" also still works.) */
  contactsTitle: "Contact us",
  contacts: [
    { side: "Bride's Family", people: [
      { name: "Giridharan", code: "MjA4OTUzMzQ0OQ==" },
      { name: "Gowri", code: "MDg2ODQwNTI5OA==" },
    ] },
    { side: "Groom's Family", people: [
      { name: "Ramamurthy", code: "OTAyNjUzMjQ0OQ==" },
      { name: "Sivaram", code: "MTU4NjUzMjQ0OQ==" },
    ] },
  ],

  /* ---------- Note from the couple ---------- */
  note: [
    "Amid all the rituals, laughter and celebration ahead, what matters most to us is having the people we love beside us.",
    "Your presence is the greatest blessing we could ask for. We can't wait to begin this new chapter with you.",
  ],

  /* ---------- RSVP ----------
     Paste your Google Apps Script web-app URL here (see README).
     Leave empty while testing: responses will only be logged in the browser. */
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbztMfFvE7I7fI33GY_hzOQJQuGe5__GEr2-DJKFbToO_8F6RUQA4jDa0vPrHWRkIzuj4Q/exec",

  // Days guests can pick in the RSVP (each becomes a Yes/No column in the sheet).
  // Keep the "key" values as they are: the Google Apps Script uses them.
  rsvpDays: [
    { key: "day1", date: "3 March", title: "Haldi Carnival & Sangeet", place: "Kudankulam", travel: "kdk" },
    { key: "day2", date: "4 March", title: "Wedding and Reception", place: "Kudankulam", travel: "kdk" },
    { key: "day3", date: "6 March", title: "Reception", place: "Tirunelveli", travel: "tvl" },
  ],

  /* ---------- Venues and travel questions in the RSVP ----------
     The days above are grouped under each venue (`place`) by their `travel` key.
     A venue's travel rows appear once one of its days is ticked.
     All travel answers are optional. `from`/`to` set the first and last date guests
     can pick (format YYYY-MM-DDThh:mm; only the date part is used). If both are the same day,
     guests only pick a time for that day. A `note` appears above that row; leave it "" for none.
     Write a choice as "Short | Full name" to show a short label in the box and save the full name in the sheet. */
  travel: [
    {
      key: "kdk",
      place: "Kudankulam",
      sub: "",
      modes: ["Bus", "Train", "Flight", "Self (Car/Van) | Self Transport (Car/Van)"],
      arrival: {
        note: "We'll be waiting to welcome you at any of these points. Please plan your arrival accordingly.",
        places: ["Kanyakumari Railway Station", "Nagercoil Railway Station", "Valliyoor Railway Station", "Directly to Township"],
        from: "2027-03-02T00:00", to: "2027-03-04T23:59",
      },
      departure: {
        note: "Choose the point where you'd like us to drop you for your onward journey.",
        places: ["Kanyakumari Railway Station", "Nagercoil Railway Station", "Valliyoor Railway Station", "Directly from Township", "Township to Tirunelveli Reception"],
        from: "2027-03-03T00:00", to: "2027-03-06T23:59",
      },
    },
    {
      key: "tvl",
      place: "Tirunelveli",
      sub: "",
      modes: ["Bus", "Train", "Flight", "Self (Car/Van) | Self Transport (Car/Van)"],
      arrival: {
        note: "We'll be waiting to welcome you at any of these points. Please plan your arrival accordingly.",
        places: ["Tirunelveli Railway Station", "Tirunelveli Bus Stand", "Directly to Mandap"],
        from: "2027-03-06T00:00", to: "2027-03-06T23:59",
      },
      departure: {
        note: "Choose the point where you'd like us to drop you for your onward journey.",
        places: ["Tirunelveli Railway Station", "Tirunelveli Bus Stand", "Directly from Mandap"],
        from: "2027-03-06T00:00", to: "2027-03-06T23:59",
      },
    },
  ],
  pollQuestion: "Who will get emotional first during the Mangalya Dharanam?",

  /* ---------- Icon above the names ----------
     Can be .svg, .png, .jpg, .gif, or a video (.mp4/.webm), which loops silently.
     heroIconSize is in pixels (default 70). */
  heroIcon: "images/ganesha.mp4",
  heroIconSize: 135,

  /* ---------- Music ----------
     Put an MP3 at music/song.mp3 (or change the path). */
  music: "music/song.mp3",
};
