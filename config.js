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
      address: "Anuvijay Township, Chettikulam,<br>Koodankulam, Tamil Nadu 627120",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Saral+Swaram+Community+Hall+Anuvijay+Township+Chettikulam+Koodankulam+627120",
      photo: "images/venue.jpg",
    },
    {
      label: "Reception · 6 March",
      name: "VMS Mahal",
      address: "28/55, 3rd Main Road, Maharaja Nagar,<br>Tirunelveli, Tamil Nadu 627011",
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
      events: [
        { time: "10:00", ampm: "AM", title: "Nichaya Thambulam", sub: "The Engagement" },
        { time: "2:00", ampm: "PM", title: "Haldi Carnival", sub: "Colours & Laughter" },
        { time: "7:00", ampm: "PM", title: "Sangeet", sub: "Music & Dance" },
      ],
    },
    {
      label: "Day Two",
      weekday: "Thursday",
      date: "4th March, 2027",
      events: [
        { time: "6:40", ampm: "AM", title: "Kasi Yathra", sub: "The Pilgrim's Detour" },
        { time: "7:30", ampm: "AM", title: "Muhurtham", sub: "The Sacred Knot · 7:30 – 9 AM" },
        { time: "12:00", ampm: "PM", title: "Reception", sub: "Onwards · Lunch" },
      ],
    },
    {
      label: "Day Three",
      weekday: "Saturday",
      date: "6th March, 2027",
      place: "Tirunelveli",
      events: [
        { time: "11:30", ampm: "AM", title: "Reception", sub: "Onwards · Tirunelveli" },
      ],
    },
  ],

  /* ---------- Rituals ----------
     "image" can point to your own photo/illustration (jpg/png/svg, portrait ~5:6). */
  rituals: [
    {
      title: "Nichaya Thambulam",
      image: "images/rituals/nichaya-thambulam.svg",
      text: "The formal engagement. Both families exchange thambulam plates of betel leaves, areca nuts, fruit, flowers and new clothes, and the wedding is announced in the presence of the elders. With their blessings, the match is sealed.",
    },
    {
      title: "Haldi Carnival",
      image: "images/rituals/haldi.svg",
      text: "A sunny, messy, joyful afternoon. Family and friends smear turmeric paste on the bride and groom for a bridal glow and good fortune. Expect marigolds, music, games and plenty of yellow!",
    },
    {
      title: "Sangeet",
      image: "images/rituals/sangeet.svg",
      text: "An evening of music and dance where both families take the stage. Songs, choreographed performances and a lot of cheering bring everyone together on the eve of the wedding.",
    },
    {
      title: "Kasi Yathra",
      image: "images/rituals/kasi-yathra.svg",
      text: "A playful favourite. Carrying an umbrella, a fan and a walking stick, the groom sets off for Kasi to renounce worldly life, until the bride's father stops him and persuades him to marry his daughter instead.",
    },
    {
      title: "Maalai Maatral",
      image: "images/rituals/maalai-maatral.svg",
      text: "The garland exchange. Lifted onto the shoulders of their uncles, the bride and groom try to garland each other three times amid laughter and cheering, a joyful sign that they accept one another.",
    },
    {
      title: "Oonjal",
      image: "images/rituals/oonjal.svg",
      text: "The couple sit together on a decorated swing while the women of the family sing traditional songs. Coloured rice balls are waved around them to ward off the evil eye, and the gentle swaying stands for a life that stays steady through its ups and downs.",
    },
    {
      title: "Kanya Dhanam",
      image: "images/rituals/kanya-dhanam.svg",
      text: "Seated on her father's lap, the bride is given in marriage. Her parents place her hand in the groom's, entrusting their daughter to him as he promises to stand by her through dharma, prosperity and love.",
    },
    {
      title: "Mangalya Dharanam",
      image: "images/rituals/mangalya-dharanam.svg",
      text: "The most sacred moment. As the nadaswaram and drums play the Getti Melam, the groom ties the thaali around the bride's neck with three knots, while the gathered elders shower the couple with blessed rice and flowers.",
    },
    {
      title: "Paani Grahanam",
      image: "images/rituals/paani-grahanam.svg",
      text: "The groom holds the bride's hand and leads her around the sacred fire. Agni stands as the eternal witness as he pledges to hold her hand through every season of life.",
    },
    {
      title: "Saptapadhi",
      image: "images/rituals/saptapadhi.svg",
      text: "Seven steps taken together around the fire, each with its own vow: for nourishment, strength, prosperity, happiness, children, long life, and lifelong friendship. With the seventh step, the marriage is complete.",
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
    { key: "day1", date: "3 March", title: "Haldi Carnival & Sangeet", place: "Koodankulam" },
    { key: "day2", date: "4 March", title: "Wedding & Reception", place: "Koodankulam" },
    { key: "day3", date: "6 March", title: "Reception", place: "Tirunelveli" },
  ],
  pollQuestion: "Who will get emotional first during the Mangalya Dharanam?",

  /* ---------- Icon above the names ----------
     Can be .svg, .png, .jpg, .gif, or a video (.mp4/.webm), which loops silently.
     heroIconSize is in pixels (default 70). */
  heroIcon: "images/ganesha.mp4",
  heroIconSize: 100,

  /* ---------- Music ----------
     Put an MP3 at music/song.mp3 (or change the path). */
  music: "music/song.mp3",
};
