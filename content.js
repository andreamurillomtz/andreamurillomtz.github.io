/* ==========================================================================
   content.js — ALL the words, links and lists on the site live in this file.

   To change the site, edit the text between the quotes and save.
   You should not need to touch index.html, style.css or main.js for
   ordinary updates (new project, new award, new job, new photo).

   Rules of thumb:
   - Keep the commas and quotes exactly as they are.
   - To add an item to a list, copy an existing { ... } block, paste it
     where you want it to appear, and change the text.
   - To remove an item, delete its whole { ... } block (and its comma).
   - Leave a field as "" to hide it.
   - Basic HTML is allowed inside text, e.g. <a href="...">link</a>, <em>…</em>.
   ========================================================================== */

const SITE = {

  /* ---- Basics ---------------------------------------------------------- */
  name: "Andrea Murillo Martínez",
  pageTitle: "Andrea Murillo Martínez, electrical engineer",
  role: "PhD student in Electrical Engineering at Stanford, Stanford Graduate Fellow",
  headline:
    "I design analog and mixed-signal circuits together with the devices they are built on, so AI hardware can do more with less energy.",

  /* Contact links. Phone number is intentionally left off the public site. */
  email: "andreamu@stanford.edu",          // TODO: swap for your Stanford address if you prefer
  links: [
    { label: "LinkedIn",         url: "https://www.linkedin.com/in/amuma/" },
    { label: "GitHub",           url: "https://github.com/andreamurillomtz" },
    { label: "Stanford profile", url: "https://profiles.stanford.edu/andrea-murillo-martinez" },
  ],
  contactLine: "Open to research collaborations, internships and good conversations.",
  resumeFile: "",                         // e.g. "assets/Andrea_Murillo_CV.pdf" — adds a "Download CV" link

  /* ---- Top of the page --------------------------------------------------- */
  greeting: "Hello, I'm",
  tagline: "Analog and mixed-signal IC designer",

  /* ---- Band under the top: four short credentials ---------------------------
     "title" is the large line, "label" the small line under it. */
  stats: [
    { title: "Stanford University",        label: "PhD student, Electrical Engineering" },
    { title: "Stanford Graduate Fellow",   label: "Sequoia Capital Fellow, 2026 – 2029" },
    { title: "Analog, mixed-signal and RF IC design", label: "Research interests" },
    { title: "Next Gen Circuit Designer",  label: "IEEE SSCS, ISSCC 2026" },
  ],

  /* ---- About ----------------------------------------------------------- */
  /* Photo: put an image in the assets folder and write its path here,
     e.g. "assets/andrea.jpg". While empty, your initials are shown instead. */
  photo: "assets/portrait.jpg",
  photoAlt: "Portrait of Andrea Murillo Martínez",

  about: [
    "I'm a first-year PhD student in Electrical Engineering at Stanford, supported by a Stanford Graduate Fellowship. My work sits in analog, mixed-signal and RF integrated circuit design, with a focus on designing circuits and devices together to build energy-efficient AI hardware.",
    "I'm originally from Mexico and earned my bachelor's at the University of Hawaiʻi at Mānoa. I started in mechanical engineering, moved through computer engineering, and settled in electrophysics because I wanted to understand what was happening at the transistor level. Along the way I taped out a memory array in TSMC 180 nm, co-directed a student venture fund, and spent a lot of hours in the FabLab.",
  ],

  facts: [
    { label: "Now",       value: "Stanford University, PhD in Electrical Engineering" },
    { label: "Before",    value: "University of Hawaiʻi at Mānoa, B.S. Electrical Engineering (Electrophysics), GPA 3.97" },
    { label: "Interests", value: "Analog and mixed-signal IC design, RF, memory, device and circuit co-design" },
    { label: "Tools",     value: "Cadence Virtuoso, Spectre, Innovus, Verilog, KLayout, LTSpice, Python, C++, MATLAB, SolidWorks" },
  ],

  /* ---- Photo gallery ------------------------------------------------------
     HOW TO ADD A PHOTO
     1. Put the image file in the assets folder (JPG, PNG or WebP;
        about 1600 px wide is plenty).
     2. Write its path in "src" below, e.g. src: "assets/gain-cell-chip.jpg".
     3. Write a caption, and "alt": one sentence describing the picture.
     Only entries with a src are shown. The section stays hidden until
     at least one photo is added. */
  gallery: [
    { src: "", caption: "2T gain-cell memory array, TSMC 180 nm",       alt: "" },
    { src: "", caption: "Chip micrograph or layout view",              alt: "" },
    { src: "", caption: "Decimation filter on TinyTapeout",            alt: "" },
    { src: "", caption: "Sleep Sense prototype at TreeHacks 2026",     alt: "" },
    { src: "", caption: "In the FabLab at UH Mānoa",                   alt: "" },
  ],

  /* ---- Experience (newest first) ---------------------------------------- */
  experience: [
    {
      dates: "2026 – now",
      title: "PhD student, Electrical Engineering",
      place: "Stanford University",
      text: "Stanford Graduate Fellow. Research in analog and mixed-signal circuits for energy-efficient computing.",
    },
    /* Your LinkedIn mentions a summer at Apple (machine learning and
       AI-driven design automation for on-chip passive components).
       Fill in the dates and remove the two comment markers to show it.
    {
      dates: "Summer 20XX",
      title: "Intern",
      place: "Apple",
      text: "Machine learning and AI-driven design automation for on-chip passive components.",
    },
    */
    {
      dates: "Jun – Nov 2025",
      title: "Undergraduate research intern, Nanoelectronics Lab",
      place: "Stanford University, with Prof. H.-S. Philip Wong and Prof. Boris Murmann",
      text: "Designed and verified readout and peripheral circuitry for an oxide-semiconductor 2T gain-cell image-buffer memory, in collaboration with Meta. Built an automated padring layout flow with mflowgen for a chip with more than 200 I/O pads.",
    },
    {
      dates: "Jul – Aug 2024",
      title: "MEMS foundry engineering intern",
      place: "SiTime, Santa Clara",
      text: "Wrote a Python app connecting internal SQL databases, shared drives and vendor FTP servers, automating wafer pick-map retrieval and transfer. Presented the workflow to the executive team.",
    },
    {
      dates: "2022 – 2026",
      title: "FabLab monitor",
      place: "University of Hawaiʻi at Mānoa, College of Engineering",
      text: "Helped students with 3D printers, the laser cutter, soldering and SolidWorks, kept the equipment running, and recorded video tutorials for it.",
    },
    {
      dates: "2022 – 2023",
      title: "Undergraduate researcher, Applied Materials and Nanosystems Lab",
      place: "University of Hawaiʻi at Mānoa, with Prof. Joseph J. Brown",
      text: "Automated a thermal measurement system with a Raspberry Pi, and programmed serial interfaces to mass-flow and pressure controllers for automated quartz crystal microbalance measurements.",
    },
  ],

  /* ---- Projects ---------------------------------------------------------
     Order matters: the first three are the ones visible on the home page,
     the rest are reached by scrolling sideways. All of them appear on the
     "All projects" page (projects.html).
     Give a project a picture with  image: "assets/your-file.jpg"  (a 4:3
     chip photo works well). Until then its card shows a plain tinted panel. */
  projects: [
    {
      title: "2T gain-cell dynamic memory array",
      image: "",
      date: "2025",
      tools: "Cadence Virtuoso, TSMC 180 nm",
      text: "A 2T gain-cell memory array with its sense-amplifier periphery, designed for low-power memory. I characterized retention, write margin and leakage in simulation, took it through layout, and submitted the GDS for tapeout.",
      url: "",
    },
    {
      title: "Decimation filter ASIC",
      image: "",
      date: "2024",
      tools: "Verilog, TinyTapeout",
      text: "A 16-bit decimation filter for incremental and free-running delta-sigma ADCs, verified with my own testbenches and submitted for fabrication through TinyTapeout.",
      url: "",
    },
    {
      title: "Sleep Sense",
      image: "",
      date: "TreeHacks 2026",
      tools: "ESP32, EMG sensing, agentic software",
      text: "A clip-on module for a standard sleep mask that picks up jaw clenching with an EMG muscle sensor, paired with an agentic platform that turns the data into reports on sleep patterns.",
      url: "",
    },
    {
      title: "MopedSafe",
      image: "",
      date: "Honolulu Tech Week 2024",
      tools: "Arduino Nano, accelerometer, Bluetooth",
      text: "A hardware and app system that detects when a parked moped is being moved and alerts the owner's phone. Won Best Hardware-Related Project and the People's Choice Award, $2,000 in total.",
      url: "",
    },
    {
      title: "TinyML keyword spotting",
      image: "",
      date: "2024",
      tools: "TensorFlow Lite, Arduino Nano 33",
      text: "An on-device keyword spotting model, quantized and pruned to run real-time inference within a microcontroller's memory.",
      url: "",
    },
    {
      title: "COCO",
      image: "",
      date: "2022 – now",
      tools: "Founder",
      text: "An app that reduces household food waste: it scans receipts to keep an inventory, warns before food expires, and suggests recipes. Semifinalist in the 2025 University of Hawaiʻi Venture Competition.",
      url: "",
    },
    {
      title: "Energy forecasting for an IoT monitoring system",
      image: "",
      date: "2023",
      tools: "Python",
      text: "Wrote the program that generates weather, load and solar forecasts for an integrated energy monitoring and control system.",
      url: "",
    },
  ],

  /* ---- Publications ------------------------------------------------------ */
  publications: [
    {
      authors: "Matthew Nakamura, Kailer Okura, <strong>Andrea Murillo</strong>, Joseph J. Brown",
      title: "Rapid Cross-Plane Thermal Conductivity Characterization From Data Automation and System Miniaturization",
      venue: "ASME IMECE 2023, paper IMECE2023-111923",
      url: "",
    },
  ],

  /* ---- Recognition -------------------------------------------------------- */
  awards: [
    { year: "2026", text: "Stanford Graduate Fellowship (2026 – 2029), believed to be the first awarded to a UH Mānoa graduate" },
    { year: "2026", text: "Next Generation Circuit Designer, IEEE SSCS Women in Circuits workshop at ISSCC" },
    { year: "2025", text: "IEEE-Eta Kappa Nu Scholarship Excellence Award" },
    { year: "2025", text: "Semifinalist, University of Hawaiʻi Venture Competition (COCO)" },
    { year: "2024", text: "Best Hardware-Related Project and People's Choice Award, Honolulu Tech Week hackathon" },
    { year: "",     text: "Dean's List every semester; International Merit Award Scholarship; Breakthrough Innovation Challenge finalist" },
  ],

  press: [
    {
      title: "UH electrical engineering student awarded top PhD fellowship",
      source: "University of Hawaiʻi News, April 2026",
      url: "https://www.hawaii.edu/news/2026/04/22/murillo-top-phd-fellowship/",
    },
    {
      title: "Bridging Institutions Through Semiconductor Research",
      source: "California-Pacific-Northwest AI Hardware Hub, November 2025",
      url: "https://nw-ai-hub.org/node/233",
    },
  ],

  /* ---- Leadership ---------------------------------------------------------- */
  leadership: [
    { role: "Co-Director", org: "Calvin Shindo Student Venture Fund", text: "Led student teams sourcing and evaluating Hawaiʻi startups, after starting as an associate writing investment memos." },
    { role: "Treasurer",   org: "IEEE-Eta Kappa Nu, UH Mānoa",        text: "Managed the chapter budget and tutored first- and second-year EE students every week." },
    { role: "Vice President of IT", org: "Engineers' Council at UH", text: "Also webmaster for the IEEE Student Branch." },
  ],

  /* ---- Outside the lab ------------------------------------------------------ */
  outside: [
    { label: "Running",   value: "Eight half marathons and one full marathon so far." },
    { label: "Dance",     value: "Fourteen years of ballet and three of competitive jazz." },
    { label: "Languages", value: "Spanish (native), English, French (intermediate)." },
    { label: "Party trick", value: "I can name every country in the world." },
  ],

  /* ---- Quote (leave text as "" to hide it) ----------------------------------- */
  quote: {
    text: "Under any circumstance, simply do your best.",
    source: "Miguel Ruiz, The Four Agreements",
  },

  footerNote: "Last updated December 2026.",
};
