// Single source for every business fact on the site.
// Facts come from the IFOURHUB Instagram bio, the Google Maps listing and the owner's brief.

export const site = {
  name: "IFOURHUB",
  url: "https://www.ifourhub.dollar44.pro",
  town: "Taliparamba",
  district: "Kannur, Kerala",
  postcode: "670141",
  plus: "29P6+C8 Taliparamba",
  wa: "918848478789",
  waDisplay: "+91 88484 78789",
  storeLine: "+916282200340",
  storeLineDisplay: "+91 62822 00340",
  instagram: "https://www.instagram.com/ifourhub/",
  waGroup: "https://chat.whatsapp.com/Jmt6AMNHkDqJy6RORQineu",
  maps: "https://maps.app.goo.gl/Y63fCThSQK6h1Hdm9",
  lat: 12.0360032,
  lng: 75.3607613,
  hours: [
    { days: "Monday to Saturday", time: "10 am – 9 pm", open: 10, close: 21, dow: [1, 2, 3, 4, 5, 6] },
    { days: "Sunday", time: "10 am – 8 pm", open: 10, close: 20, dow: [0] },
  ],
};

export const wa = (text) => `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;

export const msg = {
  hello: "Hello IFOURHUB, I have a question.",
  visit: "Hello IFOURHUB, I would like to book a doorstep visit.\nDevice:\nWhat I need:\nMy area:",
  trade: "Hello IFOURHUB, I would like a trade-in value for my phone.\nModel:\nStorage:\nBattery health:\nCondition:",
  emi: "Hello IFOURHUB, I would like to buy a phone on EMI. Please tell me the options.\nPhone:",
  watches: "Hello IFOURHUB, I would like to see the watches you have this week.\nStyle:\nBudget:",
};

// Photos. `src` is swapped for the shop's own Instagram photos when they arrive.
const U = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78`;
export const photo = {
  hero: { src: U("1762512949121-c1fc05b36e1a", 1800), alt: "A silver iPhone seen from the back" },
  newPhones: { src: U("1592832122594-c0c6bad718b1"), alt: "An iPhone with a triple camera on a dark surface" },
  preowned: { src: U("1793019157010-ed08e003dbf4"), alt: "A stack of iPhones on a leather surface" },
  watches: { src: U("1634113709155-5c2756711384"), alt: "A steel wristwatch on a dark surface" },
  smartwatch: { src: U("1586568650353-529020f53985"), alt: "A smartwatch on a wrist" },
  audio: { src: U("1606741965326-cb990ae01bb2"), alt: "White wireless earbuds and their case" },
  fragrance: { src: U("1615160460366-2c9a41771b51"), alt: "A glass perfume bottle" },
  cases: { src: U("1623393945964-8f5d573f9358"), alt: "A phone in a protective case" },
  repair: { src: U("1539331586018-346b53b2aaa4"), alt: "A technician working inside an opened iPhone" },
  family: { src: U("1609692814858-f7cd2f0afa4f"), alt: "An iPhone, a watch and earbuds together" },
};

export const credits = [
  ["Ritupon Baishya", "clynt"], ["Filip Baotić", "filipbaotic"], ["Tim Alex", "thelondoner"],
  ["Syed Maaz", "syedmaaz904"], ["Ștefan Iancu", "iiiiiancu"], ["insung yoon", "insungpandora"],
  ["Jan Kopřiva", "jxk"], ["Jascent Leung", "jascentleung"], ["max bushuev", "ib00sh"],
  ["Dennis Brendel", "dnnsbrndl"], ["Faraz Fayaz", "farazfayaz"], ["Jess Bailey", "jessbaileydesigns"],
  ["Nandaperin", "nandaperin"], ["Johannes Schmid", "jonasn_03"],
];

export const range = [
  { id: "new", name: "New iPhones", line: "Current models, sealed in the box.", detail: "Ask for the model, colour and storage you want and we will tell you what is in stock today.", photo: photo.newPhones, ask: "new iPhones" },
  { id: "preowned", name: "Pre-owned iPhones", line: "Every phone listed with its battery health and storage.", detail: "Hold it, test it and check it before you pay, at the shop or at your door.", photo: photo.preowned, ask: "pre-owned iPhones" },
  { id: "watches", name: "Premium watches", line: "Classic pieces for everyday wear.", detail: "Ask for photos of what is on the shelf this week.", photo: photo.watches, ask: "premium watches" },
  { id: "smartwatch", name: "Smartwatches", line: "For calls, fitness and the time.", detail: "We can pair and set it up with your iPhone before you leave.", photo: photo.smartwatch, ask: "smartwatches" },
  { id: "audio", name: "Earbuds and speakers", line: "Wireless sound for the phone you have.", detail: "Tell us your phone and budget and we will suggest a pair.", photo: photo.audio, ask: "earbuds and speakers" },
  { id: "fragrance", name: "Fragrances", line: "Premium scents, wrapped for gifting.", detail: "Ask what has arrived and we will send photos.", photo: photo.fragrance, ask: "fragrances" },
  { id: "cases", name: "Cases and screen glass", line: "Premium cases, and glass fitted while you wait.", detail: "Bring the phone in or ask us to bring the glass to you.", photo: photo.cases, ask: "cases and screen glass" },
];

export const repairs = [
  { name: "Display and touch", note: "Screen replacement, touch faults, lines on the screen, brightness issues and glass damage." },
  { name: "Battery and power", note: "Battery replacement, battery health checks, fast drain, random shutdown and no power." },
  { name: "Charging", note: "Charging port repair, loose connector, slow charging, cable and adapter checks." },
  { name: "Camera", note: "Front and rear cameras, focus problems, camera glass and flash." },
  { name: "Audio", note: "Earpiece, loudspeaker, microphone and call audio." },
  { name: "Body and buttons", note: "Back glass, frame, power and volume buttons and the mute switch." },
  { name: "Software", note: "Updates, boot loops, restore and reset, and software faults." },
  { name: "Chip-level and board-level", note: "Motherboard diagnosis, micro-soldering and chip-level repair, done in our workshop." },
  { name: "Liquid damage", note: "Inspection and corrosion cleaning. Recovery cannot be guaranteed." },
  { name: "Setup and transfer", note: "New-phone setup and moving your photos, chats and contacts." },
  { name: "Protection fitting", note: "Tempered glass, camera protector and case fitting." },
];

export const repairIntro = "We repair every fault on iPhone and Android, from a cracked screen to chip-level work on the motherboard.";

export const repairDevices = {
  iphone: {
    title: "iPhone repairs", h1: "iPhone repairs, down to the chip.",
    lead: "Every iPhone fault, from screen and battery to Face ID, charging and chip-level work on the board. The estimate is agreed on WhatsApp before we start.",
    seo: ["iPhone Repair in Taliparamba", "iPhone screen, battery, charging port, camera, Face ID and chip-level repairs at IFOURHUB, Taliparamba. Estimate agreed before work starts."],
    models: ["iPhone 17 series", "iPhone Air", "iPhone 16 series", "iPhone 15 series", "iPhone 14 series", "iPhone 13 series", "iPhone 12 series", "iPhone 11 series", "iPhone XS and XR", "Older iPhones"],
    extra: [
      { name: "Face ID and True Depth", note: "Face ID not working, front camera and proximity sensor faults." },
      { name: "Back glass", note: "Cracked back glass replaced without changing the frame." },
      { name: "No service and network", note: "No signal, searching, Wi-Fi and Bluetooth faults." },
    ],
  },
  android: {
    title: "Android repairs", h1: "Android repairs for every brand.",
    lead: "Samsung, OnePlus, Xiaomi, Redmi, Vivo, OPPO, Realme, Motorola, iQOO, Nothing and more. All repairs, including chip-level work on the board.",
    seo: ["Android Phone Repair in Taliparamba", "Samsung, OnePlus, Xiaomi, Vivo, OPPO and Realme repairs at IFOURHUB, Taliparamba: screens, batteries, charging, software and chip-level faults."],
    models: ["Samsung Galaxy", "OnePlus", "Xiaomi and Redmi", "POCO", "Vivo", "OPPO", "Realme", "Motorola", "iQOO", "Nothing and CMF", "Google Pixel", "Other brands"],
    extra: [
      { name: "Dead phone", note: "No power, boot loops and phones stuck on the logo." },
      { name: "Fingerprint and sensors", note: "Fingerprint reader, proximity and auto-brightness faults." },
      { name: "No service and network", note: "No signal, SIM not detected, Wi-Fi and Bluetooth faults." },
    ],
  },
};

export const repairSteps = [
  { title: "Tell us", text: "Your phone model and what is wrong. A photo helps." },
  { title: "Assessment", text: "Bring it in, or book a doorstep visit or collection." },
  { title: "Approval", text: "You get the estimate, timing, parts and warranty before any work starts." },
  { title: "Repair and test", text: "We do the approved work and check every function." },
  { title: "Collection", text: "Collect the phone, or we bring it back, with the invoice and warranty details." },
];

// Services done at the customer's door. Free visit within 5 km of the shop.
export const doorServices = [
  { icon: "repair", title: "Phone repairs", text: "Screen, battery, charging port, camera and speaker, fixed where you are." },
  { icon: "chip", title: "Chip-level repairs", text: "Board faults collected from your door and brought back fixed." },
  { icon: "box", title: "Phone delivery", text: "Pick on WhatsApp, check it in your hand, then pay." },
  { icon: "battery", title: "Pre-owned phone check", text: "See battery health and condition before you decide." },
  { icon: "swap", title: "Trade-in valuation", text: "Your old phone checked at home and its value confirmed." },
  { icon: "transfer", title: "Setup and data transfer", text: "Photos, chats and contacts moved to your new phone." },
  { icon: "shield", title: "Screen glass and case fitting", text: "Tempered glass, camera protector and case fitted on the spot." },
  { icon: "plug", title: "Accessories delivery", text: "Chargers, cables, earbuds and power banks brought to you." },
];

export const visitSteps = [
  { title: "Message us", text: "Tell us the phone, what it needs and your area. A photo of the problem helps." },
  { title: "We confirm", text: "We agree a time with you. If you are more than 5 km from the shop, we tell you the fuel charge first." },
  { title: "We come to you", text: "At home, at work or at your shop, for repairs, setup, delivery or collection." },
];

export const faqs = [
  { q: "Is the doorstep visit really free?", a: "Yes, if you are within 5 km of our shop in Taliparamba. There is no visit charge; you pay only for the part or service." },
  { q: "What if I live further than 5 km?", a: "We still come. We add a small charge to cover fuel and tell you the amount on WhatsApp before we set off." },
  { q: "Can every repair be done at my door?", a: "Many can, such as screen glass, batteries and setup. If a repair needs the workshop, we collect the phone and bring it back to you." },
  { q: "Can I buy a phone without visiting the shop?", a: "Yes. Choose on WhatsApp, and we deliver it and let you check it before you pay. EMI is available." },
];

export const shopNav = [
  { href: "/shop/iphones", label: "iPhone" },
  { href: "/shop/android", label: "Android" },
  { href: "/shop/accessories", label: "Accessories" },
  { href: "/shop/audio", label: "Audio" },
  { href: "/shop/watches", label: "Watches" },
  { href: "/shop/wearables", label: "Wearables" },
  { href: "/shop/gadgets", label: "Gadgets" },
];
export const nav = [
  { href: "/shop", label: "Shop", sub: shopNav },
  { href: "/pre-owned", label: "Pre-owned" },
  { href: "/repairs", label: "Repairs", sub: [{ href: "/repairs", label: "All repairs" }, { href: "/repairs/iphone", label: "iPhone repairs" }, { href: "/repairs/android", label: "Android repairs" }] },
  { href: "/free-doorstep", label: "Free doorstep" },
  { href: "/trade-in", label: "Trade-in" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];
