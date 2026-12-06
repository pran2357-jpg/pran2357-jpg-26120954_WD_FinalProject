/* =========================================================
   1. EDIT YOUR DETAILS HERE
   ========================================================= */
const C = {
  name: "Your Bridal Studio", artist: "Trisha", phone: "+91 90000 00000", wa: "919000000000", // wa = country code + number
  email: "hello@example.com", insta: "https://instagram.com/yourhandle", location: "Your City, Tamil Nadu",
  tagline: "Four ways to feel unforgettable.",
  /* Optional real facts about the artist. Leave "" to hide a line. */
  experience: "", training: "",
  artistImg: "images/artist-trisha.jpg",   // your portrait, e.g. "images/artist.jpg"
  acceptingTrials: true,  // false = calendar shows "Free trial bookings are closed"
  /* Booked dates as "YYYY-MM-DD". Sample dates near today are generated; REPLACE with real ones. */
  bookedDates: [2, 3, 6, 9, 10, 13, 17, 20, 24].map(n => iso(new Date(Date.now() + n * 864e5)))
};

/* Photos: three come from your reference screenshots. Replace any with your own: img:"images/yours.jpg" */
const IMG = { bride: "images/bride.jpg", artist: "images/artist-trisha.jpg", mehendi: "images/mehendi.jpg", makeup: "images/makeup.jpg", draping: "images/draping.jpg", shoot: "images/bridal-shoot.jpg", arabic: "images/mehendi-arabic.jpg", trad: "images/mehendi-traditional.jpg" };
/* Other images are generated ornamental placeholders (offline, no hotlinking) in the studio's colours */
const PAL = [["6B3541", "B39A5B"], ["F1E8DA", "6B3541"], ["B39A5B", "5A2B36"], ["5A2B36", "E9DCD3"], ["8A5A64", "F6F1E9"]];
function ph(label, i = 0) {
  const [bg, fg] = PAL[i % 5]; let p = "";
  for (let k = 0; k < 12; k++) p += `<g transform="rotate(${k * 30} 300 330)"><ellipse cx="300" cy="225" rx="20" ry="78" fill="none" stroke="${"#" + fg}" stroke-width="2"/></g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750"><rect width="600" height="750" fill="#${bg}"/>${p}<circle cx="300" cy="330" r="36" fill="#${fg}" opacity=".85"/><circle cx="300" cy="330" r="150" fill="none" stroke="#${fg}" stroke-width="1.5"/><circle cx="300" cy="330" r="200" fill="none" stroke="#${fg}" stroke-width="1" stroke-dasharray="3 9"/><text x="300" y="650" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="34" fill="#${fg}">${label.replace(/&/g, "and")}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const L = a => a.map(s => { const [n, d, img] = s.split("::"); return { n, d: d || "", img }; });

/* =========================================================
   2. SERVICES (each becomes its own page)
   ========================================================= */
const SVC = {
  mehendi: { nav: "Mehendi", title: "Mehendi", way: "Lines of love", lab: "Tradition / Detail", img: IMG.mehendi, h: ["Draw the", "right story."],
    blurb: "Intricate stories, drawn slowly and with intention, from the first engagement ceremony to the last wedding ritual.",
    sub: "Every design carries a little of you. Choose a style and we will shape it around your outfit and your story.",
    cats: { Arabic: L(["Arabic::Flowing vines and open spaces that feel light and graceful.::" + IMG.arabic]), Traditional: L(["Traditional::Peacocks, paisleys and temple-inspired motifs, filled with detail.::" + IMG.trad]),
      Minimal: L(["Minimal::Fine, quiet lines for a modern look that lets your hands breathe."]), Floral: L(["Floral::Roses, jasmine and leafy trails that curl around the wrist."]),
      "Bridal Full Hand": L(["Bridal Full Hand::Detailed work from fingertips to forearm, built to be remembered."]), "Feet Mehendi": L(["Feet Mehendi::Delicate borders and patterns that frame the anklets."]),
      Bridesmaid: L(["Bridesmaid::Matching or coordinated designs for the women beside you."]) } },
  makeup: { nav: "Makeup", title: "Makeup", way: "Your most luminous self", lab: "Light / Glow", img: IMG.makeup, h: ["Your most", "luminous self."],
    blurb: "Skin that looks like skin, eyes that hold the light, and a finish that lasts through every ritual.",
    sub: "Makeup planned around your skin, your outfit and the lighting of your day, and tried in advance at your free trial.",
    cats: { Bridal: L(["Bridal::A complete look for your wedding ceremonies, from base to final touch.::" + IMG.makeup]), Engagement: L(["Engagement::A fresh, photogenic look for the day your families meet."]),
      Reception: L(["Reception::An evening look with more depth, made for flash and long hours."]), "Party & Guest": L(["Party & Guest Makeup::Polished, occasion-ready looks for sangeet, receptions and family functions."]),
      Bridesmaid: L(["Bridesmaid Makeup::Coordinated looks for the women beside you, kept in harmony with the bride."]),
      "Choose Your Finish": L(["HD Makeup::Smooth, camera-ready coverage that looks natural in close-ups and flash.", "Airbrush Makeup::A fine, even mist of makeup for a light, flawless-looking base.", "Dewy / Glowy::A fresh, luminous finish, like healthy skin lit from within.", "Matte::A soft, shine-free finish that suits oily skin and long ceremonies.", "Minimal / Natural::Skin-like and barely there, enhancing what you already have.", "Soft Glam::Defined eyes and lips with a blended, softly polished finish.", "Full Glam::Bold, sculpted and dramatic, made for the evening and the camera."]) } },
  drape: { nav: "Draping & Pre-Pleating", title: "Draping", way: "The art of fold", lab: "Fold / Flow", img: IMG.draping, kick: "The poetry of pleating", h: ["Every drape has a", "point of view."],
    blurb: "A saree is a story told in folds. We pleat in advance and drape on the day so it sits well and moves with you.",
    sub: "Find your perfect drape. Pick a category, then the style that feels like you.",
    cats: { Traditional: L(["Madisar", "Kerala"]), Trending: L(["Double Saree", "Butterfly"]), Designer: L(["Cape", "Mermaid"]), Reception: L(["Belted", "Lehenga"]), Modern: L(["Dhoti", "One-Shoulder"]) } },
  photo: { nav: "Bridal Shoots", title: "Bridal Shoots", way: "Moments worth remembering", lab: "Bridal / Frame", img: IMG.shoot, h: ["Moments worth", "remembering."],
    blurb: "From the beginning of your love story to its most beautiful milestones, we capture the bride as she truly is.",
    sub: "A bridal photoshoot to keep the look, the jewellery and the emotion of your wedding.",
    cats: { "Bridal Portrait": L(["Bridal Portrait::Your full bridal look, framed with care in beautiful light.::" + IMG.shoot]), "Getting Ready": L(["Getting Ready::The quiet, in-between moments before the ceremony begins."]), "Details & Jewellery": L(["Details & Jewellery::Mehendi, jewellery and silk, photographed up close."]) } }
};
const GENERIC = "Tell us how this suits you and your occasion.";
const PKG = ["Bridal Makeup", "Engagement Makeup", "Reception Makeup", "Party & Guest Makeup", "Bridesmaid Makeup", "Mehendi", "Saree Pre-Pleating", "Saree Draping", "Bridal Shoots"];

/* Testimonials: SAMPLES. Replace with real words, names and photos (with permission) and set sample:false */
const REVIEWS = [
  { n: "Bride's name", ev: "Wedding", q: "Replace this with your bride's own words about her free trial, her wedding morning and how she felt when she looked in the mirror.", img: IMG.bride, sample: true },
  { n: "Bride's name", ev: "Mehendi", q: "Replace this with a real review. A few honest sentences work better than long praise.", img: IMG.trad, sample: true },
  { n: "Bride's name", ev: "Saree Draping", q: "Replace this with a real review about the draping, the comfort and how the saree held through the day.", img: ph("Bride 3", 2), sample: true }
];
const BLOG = [
  { t: "Before Your Wedding Day: Makeup Preparation", c: "Makeup", b: ["Book your trial about a month before the wedding so there is time to adjust the look.", "Bring photos of looks you like, plus your outfit and jewellery details.", "In the final week, avoid new products or treatments you have not tried before.", "Sleep well and drink plenty of water the night before."] },
  { t: "Choosing Mehendi Designs for Your Wedding", c: "Mehendi", b: ["Decide between traditional, Arabic, floral or minimal styles.", "Detailed designs take longer, so plan your time.", "Apply a day or two before the wedding so the colour can develop.", "Follow your artist's care advice for the first hours."] },
  { t: "Saree Draping and Pre-Pleating Tips", c: "Draping", b: ["Choose your blouse, petticoat and footwear before the session.", "Pre-pleating keeps pleats even and saves time on the day.", "Tell us if you will sit or move a lot so the drape stays secure and comfortable.", "Carry a few extra safety pins."] },
  { t: "Making Your Bridal Look Last All Day", c: "Bridal Care", b: ["Good skin prep gives makeup a stable base.", "Setting products help through long ceremonies.", "Keep blotting sheets and a small touch-up kit with a helper.", "Dab, do not rub, if you need to wipe your face."] }
];
const FAQ = [
  ["Can I bring a reference image?", "Yes. Send it on WhatsApp or bring it to your trial. We will tell you honestly how closely it can suit your skin, outfit and timing."],
  ["Are prices listed online?", "Prices depend on the look, the number of people, location and date, so we share a quote after you enquire. [Edit this answer if you want to list prices.]"],
  ["Do you style family and guests?", "Tell us how many people need styling and which services, and we will confirm what we can do for your date. [Edit this answer with your real policy.]"],
  ["How does a date enquiry work?", "Pick a date on the calendar or message us your date on WhatsApp. We check our diary and reply to confirm. A request is not a confirmed booking until we confirm it."]
];
const WHY = [
  { s: "✿", t: "Your trial is on us", k: "A complimentary trial before the big day", p: "A complimentary trial, so you see your look before the day and arrive sure of it.", l: ["See and adjust your look, no pressure", "Bring your outfit, jewellery and references", "Ask every question you have"], img: IMG.makeup },
  { s: "✦", t: "Experience", k: "Close attention to every detail", p: "Bridal beauty is detail work, and we treat every bride's day that way.", l: ["Close attention to every detail", "Calm, unhurried preparation", "Looks planned around the full day"], img: IMG.draping },
  { s: "❖", t: "Personalized customization", k: "Nothing copied from a catalogue", p: "Each look is shaped around you, never copied from a catalogue.", l: ["Your preferences and outfit", "Your skin needs", "Your event and wedding theme"], img: IMG.mehendi }
];

/* =========================================================
   3. HELPERS
   ========================================================= */
function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wa = t => `https://wa.me/${C.wa}?text=${encodeURIComponent(t)}`, hello = `Hello ${C.name}, `;
const fmt = s => new Date(s + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const pg = (k, t) => `<section class="pad ${k || ""}">${t}</section>`;
let saved = []; try { saved = JSON.parse(localStorage.getItem("saved") || "[]"); } catch (e) {}
const persist = () => { try { localStorage.setItem("saved", JSON.stringify(saved)); } catch (e) {} };
const simpleHead = (lab, h, sub = "") => `<section class="pad dark"><p class="lab">${lab}</p><h1 style="margin:1rem 0">${h}</h1><p style="max-width:52ch">${sub}</p></section>`;

/* Sidebar */
const NAV = [["home", "Home"], ["services", "Services"], ...Object.keys(SVC).map(k => [k, SVC[k].nav, 1]),
  ["stories", "Brides' Stories"], ["builder", "Package Builder"], ["blog", "Journal"], ["faq", "FAQs"], ["contact", "Contact"], ["saved", "Saved"]];
function drawSide() {
  $("#side").innerHTML = `<a class="brand" href="#/home">${C.name}</a><small>Bridal beauty studio</small>` +
    NAV.map(([k, t, s]) => `<a class="nl ${s ? "sub" : ""}" data-p="${k}" href="#/${k}">${t}${k === "saved" ? ` (${saved.length})` : ""}</a>`).join("") +
    `<a class="btn gold" href="#/trial">Book Free Trial</a><div class="links"><a href="${C.insta}" target="_blank" rel="noopener">Instagram</a><a href="${wa(hello + "I would like to know more.")}" target="_blank" rel="noopener">WhatsApp</a></div>`;
}
$$("[data-bind]").forEach(e => e.textContent = C[e.dataset.bind]);

/* =========================================================
   4. PAGE PARTS
   ========================================================= */
const rows = () => Object.entries(SVC).map(([k, s], i) => `<div class="srow"><span class="n">0${i + 1}</span><a href="#/${k}"><img src="${s.img}" alt="${s.nav}" loading="lazy"></a>
  <div><p class="lab">${s.lab}</p><h3>${s.title}</h3><p class="tg">${s.way[0].toUpperCase() + s.way.slice(1)}</p><p style="max-width:52ch">${s.blurb}</p>
  <div class="row"><a class="lk" href="#/${k}">Explore ${s.title} ↗</a><a class="lk" target="_blank" rel="noopener" href="${wa(hello + "I would like to enquire about " + s.nav + ".")}">Enquire ↗</a></div></div></div>`).join("");

const card = (svc, cat, it, i) => {
  const key = svc + "|" + it.n, on = saved.some(s => s.k === key), src = it.img || ph(it.n, i);
  return `<article class="card"><div class="imgw" data-zoom="${src}" data-cap="${it.n}"><img src="${src}" alt="${it.n}" loading="lazy"><span>Full screen ↗</span></div><h3>${it.n}</h3><p>${it.d || GENERIC}</p>
  <div class="acts"><button class="lk save ${on ? "on" : ""}" data-save="${key}" data-svc="${SVC[svc].nav}" data-n="${it.n}">${on ? "♥ Saved" : "♡ Save this look"}</button><button class="lk" data-enq="${SVC[svc].nav}: ${it.n}">Enquire</button></div></article>`;
};
function svcGrid(svc, cat = "all") { let i = 0, o = ""; for (const [c, items] of Object.entries(SVC[svc].cats)) items.forEach(it => { if (cat === "all" || cat === c) o += card(svc, c, it, i); i++; }); return o; }

/* Testimonial showcase (used on Home and Stories) */
let ti = 0;
function storyHTML() {
  const r = REVIEWS[ti];
  return `<div class="story"><div class="arch"><img src="${r.img}" alt="${r.n}"></div><div><div class="quote" id="qt">${r.q}</div>
  <div class="who"><b>${r.n}</b><span class="tag">${r.ev}</span></div>${r.sample ? `<p class="sample">Sample review. Replace with a real one.</p>` : ""}
  <div class="thumbs"><button class="tn" data-tn="-1" aria-label="Previous">&lsaquo;</button>${REVIEWS.map((x, i) => `<button class="thumb ${i === ti ? "on" : ""}" data-ti="${i}" aria-label="Review ${i + 1}"><img src="${x.img}" alt=""></button>`).join("")}<button class="tn" data-tn="1" aria-label="Next">&rsaquo;</button></div></div></div>`;
}
const storyBlock = () => `<div id="storybox">${storyHTML()}</div>`;

/* =========================================================
   5. PAGES
   ========================================================= */
const studioSection = () => `<section class="pad sandy studio"><p class="lab">The studio / A note</p>
  <h1 class="sh1">Beauty is not a mask.<br><em>It is a memory in the making.</em></h1>
  <div class="stu"><p class="big">${C.name} is a bridal beauty studio built around the unhurried art of getting ready.</p>
  <div><p>From the first line of henna to the final fold of a saree, every detail is shaped to feel like you, only more luminous.</p>
  <p>We begin with a conversation and a free trial, listen to how you want to feel, and build the look around your skin, your outfit and your family's traditions.</p>
  <p>Your mehendi, makeup and draping are planned together, so each part complements the others and nothing is left to the last minute.</p></div></div>
  <div class="pillars"><div><i>✿</i><h3>Listen first</h3><p>Every look starts with how you want to feel on the day.</p></div><div><i>✦</i><h3>Plan it together</h3><p>Mehendi, makeup and draping, designed as one story.</p></div><div><i>❖</i><h3>Keep it calm</h3><p>Unhurried timing, so you can enjoy your own wedding.</p></div></div></section>`;
const artistSection = () => `<section class="pad artist"><div class="arch"><img src="${C.artistImg || ph("Artist portrait", 0)}" alt="${C.artist}"></div>
  <div><p class="lab">Meet the artist</p><h2 class="sh2" style="margin:1rem 0">${C.artist}</h2>
  <p>Behind every look is an artist who believes the best bridal work feels effortless. ${C.artist} works with a steady hand, an eye for detail and a patient ear for what a bride really wants.</p>
  <p>Mehendi, makeup and saree draping are treated as one story, so your hands, face and silhouette feel connected on the day.</p>
  ${C.experience ? `<p>Experience: ${C.experience}</p>` : ""}${C.training ? `<p>Training: ${C.training}</p>` : ""}
  <div class="chips"><span>Bridal makeup</span><span>Mehendi</span><span>Saree draping</span><span>Bridal shoots</span></div>
  <p class="pq">"Come as you are. Leave looking like the most radiant version of yourself, and feeling like it too."</p><a class="btn" href="#/trial">Book your free trial</a></div></section>`;
const whySection = () => `<section class="pad whysec"><p class="lab">Why choose us</p><h2 class="sh2" style="margin:1rem 0">Three reasons <em>brides stay.</em></h2><p>Tap each one to see what it means for you.</p>
  <div class="wcards">${WHY.map((w, i) => `<button class="wc ${i ? "" : "on"}" data-why="${i}"><i>${w.s}</i><b>${w.t}</b><span>${w.k}</span></button>`).join("")}</div><div class="wpanel2" id="wpanel">${whyPanel(0)}</div></section>`;
const PAGES = {
  home: () => `<section class="hero"><div><p class="lab">Bridal beauty / Mehendi / Makeup / Draping</p><h1>Your day,<br><em>beautifully</em><br>unhurried.</h1>
    <p class="intro">A considered approach to mehendi, makeup, draping and bridal shoots, for the days you will remember forever.</p>
    <div class="row"><a class="circle" href="#/services">Explore<br>the work<br>↗</a><a class="btn" href="#/trial">Book Your Free Trial</a></div></div>
    <div class="arch"><img src="${IMG.bride}" alt="Bride in traditional makeup and jewellery"><a class="badge" href="#/trial">Every bride deserves a beautiful moment ✦</a></div></section>
    ${studioSection()}${artistSection()}${whySection()}`,
  about: () => `${studioSection()}${artistSection()}`,
  why: () => `${whySection()}${pg("", `<h2>How your free trial <em>works.</em></h2><div class="steps"><div class="step"><b>i.</b>Pick an open date on the calendar.</div><div class="step"><b>ii.</b>Message us on WhatsApp in one tap.</div><div class="step"><b>iii.</b>We confirm availability with you.</div><div class="step"><b>iv.</b>Try your look and adjust until it feels right.</div></div>`)}`,
  services: () => `<section class="pad sandy"><h1>Four ways to<br><em>feel unforgettable.</em></h1><div style="margin-top:3rem">${rows()}</div></section>`,
  stories: () => `${simpleHead("Brides' stories", "In their <em>own words.</em>", "Real reviews from real brides, shared with their permission.")}<section class="pad dark" style="padding-top:0">${storyBlock()}<div class="row"><a class="btn gold" target="_blank" rel="noopener" href="${wa(hello + "I would like to share my review.")}">Share your story</a></div></section>`,
  trial: () => `${simpleHead("Free trial", "Your trial <em>is on us.</em>", "No long forms. Check a date, then tap one button to message us.")}${pg("", `<div class="trialgrid"><div id="calbox"></div><div><h2>Reach us <em>now.</em></h2><p>Send us a message and we will confirm availability. A request does not confirm an appointment.</p><div class="row"><a class="btn wa" target="_blank" rel="noopener" href="${wa(hello + "I would like to book my free makeup trial. Please share available dates.")}">Book on WhatsApp</a><a class="btn line" href="tel:+${C.wa}">Call ${C.phone}</a></div></div></div>`)}`,
  builder: () => `${simpleHead("Package builder", "Build your <em>bridal package.</em>", "Choose services, add details and send a custom enquiry.")}${pg("", `<div class="two" style="align-items:start"><div><p class="lab">1. Services</p><div class="checks">${PKG.map(s => `<label><input type="checkbox" data-pk value="${s}"> ${s}</label>`).join("")}</div>
    <p class="lab">2. Requirements</p><div class="form" style="margin-top:.8rem"><label>People<input type="number" id="pp" min="1" value="1"></label><label>Functions<input type="number" id="pf" min="1" value="1"></label><label>Event date<input type="date" id="pd"></label><label>Location<input id="pl"></label><label class="full">Notes<textarea id="pn" rows="3"></textarea></label></div></div>
    <div class="sum"><img class="pkgimg" src="${IMG.shoot}" alt="Bride in a pink lehenga"><p class="lab">3. Summary</p><div id="ps"></div><b>Custom Quote Required</b><p class="err" id="pe"></p><button class="btn" id="psend">Get My Custom Bridal Package</button><button class="btn line" id="prs">Reset package</button></div></div>`)}`,
  blog: () => `${simpleHead("Journal", "Tips to be the <em>best bride.</em>")}${pg("sandy", `<div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${BLOG.map((b, i) => `<article class="card" style="background:var(--cream)"><div class="imgw" data-blog="${i}"><img src="${ph(b.c, i + 1)}" alt=""></div><p class="lab" style="margin-top:1.2rem">${b.c}</p><h3 style="font-size:1.7rem;margin:.3rem 0 1rem">${b.t}</h3><button class="lk" data-blog="${i}">Read more ↗</button></article>`).join("")}</div>`)}`,
  faq: () => `${simpleHead("FAQs", "Quick <em>answers.</em>", "Still unsure? Message us.")}${pg("", `<div class="wrap">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`)}`,
  contact: () => `${simpleHead("Contact", "Let's <em>talk.</em>", "We reply on WhatsApp.")}${pg("", `<div class="two" style="align-items:start"><div><p>Phone: <a href="tel:+${C.wa}">${C.phone}</a></p><p>Email: <a href="mailto:${C.email}">${C.email}</a></p><p>Location: ${C.location}</p>
    <div class="row"><a class="btn wa" target="_blank" rel="noopener" href="${wa(hello + "I would like to enquire.")}">Chat on WhatsApp</a><a class="btn line" target="_blank" rel="noopener" href="${C.insta}">Instagram</a></div></div>
    <form class="form" id="cf" novalidate><label>Name *<input name="name" required></label><label>Phone *<input name="phone" required></label><label>Event date<input name="date" type="date"></label><label>Service<select name="svc">${PKG.map(s => `<option>${s}</option>`).join("")}</select></label>
    <label class="full">Message<textarea name="msg" rows="3"></textarea></label><p class="err full" id="ce"></p><button class="btn full">Send on WhatsApp</button></form></div>`)}`,
  saved: () => `${simpleHead("Saved", "Your saved <em>looks.</em>", "Save looks on any service page, then enquire about them together.")}${pg("", `<div class="wrap">${saved.length ? `<ul style="list-style:none;padding:0">${saved.map(s => `<li style="padding:.8rem 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:1rem;align-items:center"><span class="big" style="font-size:1.5rem">${s.svc}: ${s.n}</span><button class="lk" data-unsave="${s.k}">Remove</button></li>`).join("")}</ul>
    <div class="row"><a class="btn wa" target="_blank" rel="noopener" href="${wa(hello + "I am interested in these looks:\n" + saved.map(s => "- " + s.svc + ": " + s.n).join("\n"))}">Enquire about all</a></div>` : `<p>Nothing saved yet. Browse <a href="#/services">services</a> and tap "Save this look".</p>`}</div>`)}`
};
Object.keys(SVC).forEach(k => PAGES[k] = () => { const s = SVC[k];
  return `<section class="shead"><div><p class="lab">${s.kick || s.nav}</p><h1 style="margin-top:1rem">${s.h[0]}<br><em>${s.h[1]}</em></h1><p class="sub">${s.sub}</p></div>
  <div class="tabs" data-svc="${k}"><button class="tab on" data-tab="all">All</button>${Object.keys(s.cats).map(c => `<button class="tab" data-tab="${c}">${c}</button>`).join("")}</div></section>
  <section class="cardsec"><div class="cards" id="grid">${svcGrid(k)}</div></section>`; });
const whyPanel = i => `<div><h3>${WHY[i].t}</h3><p>${WHY[i].p}</p><ul>${WHY[i].l.map(x => `<li>${x}</li>`).join("")}</ul></div><img src="${WHY[i].img}" alt="">`;

/* =========================================================
   6. AVAILABILITY CALENDAR (front-end only; edit C.bookedDates)
   ========================================================= */
let cy, cm, picked = "";
function drawCal() {
  const box = $("#calbox"); if (!box) return;
  const t0 = iso(new Date()), first = new Date(cy, cm, 1), days = new Date(cy, cm + 1, 0).getDate(); let free = 0, cells = "";
  for (let i = 0; i < first.getDay(); i++) cells += `<span class="d blank"></span>`;
  for (let d = 1; d <= days; d++) { const s = iso(new Date(cy, cm, d)), past = s < t0, bk = C.bookedDates.includes(s) || !C.acceptingTrials, cls = past ? "past" : bk ? "booked" : "free"; if (cls === "free") free++;
    cells += `<button class="d ${cls} ${s === picked ? "sel" : ""}" ${cls === "free" ? `data-day="${s}"` : "disabled"}>${d}</button>`; }
  const msg = !C.acceptingTrials ? "Free trial bookings are currently closed." : free ? `${free} dates available this month` : "All dates this month are booked. Try next month.";
  box.innerHTML = `<div class="cal"><div class="status ${free ? "ok" : "no"}">${msg}</div><div class="calh"><button data-cal="-1" aria-label="Previous month">&lsaquo;</button><span>${first.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</span><button data-cal="1" aria-label="Next month">&rsaquo;</button></div>
  <div class="cg">${"SMTWTFS".split("").map(x => `<b>${x}</b>`).join("")}${cells}</div><div class="legend"><span>Available</span><span class="b">Booked</span></div>
  ${picked ? `<p style="margin-top:1rem">Selected: <b>${fmt(picked)}</b></p><a class="btn wa sm" target="_blank" rel="noopener" href="${wa(hello + "is " + fmt(picked) + " available for a free makeup trial?")}">Ask about this date</a>` : ""}
  <p style="font-size:.82rem;margin:.8rem 0 0">Availability is a guide. We confirm every date with you.</p></div>`;
}

/* =========================================================
   7. ROUTER
   ========================================================= */
function route() {
  const p = location.hash.replace("#/", "") || "home", k = PAGES[p] ? p : "home", v = $("#view");
  v.style.animation = "none"; void v.offsetWidth; v.style.animation = "";
  ti = 0; v.innerHTML = PAGES[k]() + `<div class="foot">&copy; ${new Date().getFullYear()} ${C.name} · ${C.location}</div>`;
  document.title = `${(NAV.find(n => n[0] === k) || ["", "Home"])[1]} | ${C.name}`;
  scrollTo(0, 0); $("#side").classList.remove("open"); drawSide(); $$(".nl").forEach(a => a.classList.toggle("on", a.dataset.p === k));
  if (k === "trial") { const n = new Date(); cy = n.getFullYear(); cm = n.getMonth(); picked = ""; drawCal(); }
  if (k === "builder") pkgSum();
}
addEventListener("hashchange", route);

/* =========================================================
   8. CLICK HANDLERS
   ========================================================= */
const sel = new Set(), open = h => { $("#mb").innerHTML = h; $("#modal").hidden = false; };
function pkgSum() { const l = [...sel]; $("#ps").innerHTML = l.length ? `<ul>${l.map(s => `<li>${s} <button data-rm="${s}" aria-label="Remove ${s}">&times;</button></li>`).join("")}</ul><p>People: ${$("#pp").value} | Functions: ${$("#pf").value}<br>Date: ${$("#pd").value || "-"}<br>Location: ${$("#pl").value || "-"}</p>` : "<p>No services selected yet.</p>"; $$("[data-pk]").forEach(c => c.checked = sel.has(c.value)); }
const showStory = () => { const b = $("#storybox"); if (b) b.innerHTML = storyHTML(); };
document.addEventListener("click", e => {
  const t = e.target, g = a => t.closest(`[${a}]`); let el;
  if (t.id === "burger") { $("#side").classList.toggle("open"); return; }
  if (t.id === "mx" || t.id === "modal") $("#modal").hidden = true;
  if ((el = g("data-tab"))) { const svc = el.parentElement.dataset.svc; $$(".tab").forEach(x => x.classList.toggle("on", x === el)); $("#grid").innerHTML = svcGrid(svc, el.dataset.tab); }
  else if ((el = g("data-zoom"))) open(`<img src="${el.dataset.zoom}" alt=""><p class="lab">${el.dataset.cap}</p>`);
  else if ((el = g("data-save"))) { const k = el.dataset.save, i = saved.findIndex(s => s.k === k); i < 0 ? saved.push({ k, svc: el.dataset.svc, n: el.dataset.n }) : saved.splice(i, 1); persist();
    el.classList.toggle("on", i < 0); el.textContent = i < 0 ? "♥ Saved" : "♡ Save this look"; const cur = location.hash.replace("#/", "") || "home"; drawSide(); $$(".nl").forEach(a => a.classList.toggle("on", a.dataset.p === cur)); }
  else if ((el = g("data-unsave"))) { saved = saved.filter(s => s.k !== el.dataset.unsave); persist(); route(); }
  else if ((el = g("data-enq"))) window.open(wa(hello + "I would like to enquire about " + el.dataset.enq + "."), "_blank", "noopener");
  else if ((el = g("data-why"))) { $$(".wc").forEach(x => x.classList.toggle("on", x === el)); $("#wpanel").innerHTML = whyPanel(+el.dataset.why); }
  else if ((el = g("data-ti"))) { ti = +el.dataset.ti; showStory(); }
  else if ((el = g("data-tn"))) { ti = (ti + +el.dataset.tn + REVIEWS.length) % REVIEWS.length; showStory(); }
  else if ((el = g("data-cal"))) { cm += +el.dataset.cal; if (cm > 11) { cm = 0; cy++; } if (cm < 0) { cm = 11; cy--; } drawCal(); }
  else if ((el = g("data-day"))) { picked = el.dataset.day; drawCal(); }
  else if ((el = g("data-blog"))) { const b = BLOG[el.dataset.blog]; open(`<p class="lab">${b.c}</p><h2 style="font-size:2.4rem;margin:.6rem 0 1rem">${b.t}</h2>${b.b.map(x => `<p>${x}</p>`).join("")}<a class="btn wa" target="_blank" rel="noopener" href="${wa(hello + 'I read "' + b.t + '" and would like to talk.')}">Talk to us on WhatsApp</a>`); }
  else if ((el = g("data-rm"))) { sel.delete(el.dataset.rm); pkgSum(); }
  else if (t.id === "prs") { sel.clear(); ["pn", "pd", "pl"].forEach(i => $("#" + i).value = ""); $("#pp").value = $("#pf").value = 1; $("#pe").textContent = ""; pkgSum(); }
  else if (t.id === "psend") { if (!sel.size) { $("#pe").textContent = "Please select at least one service."; return; }
    window.open(wa(`${hello}I would like a custom bridal package quote.\n\nServices:\n${[...sel].map(s => "- " + s).join("\n")}\n\nPeople: ${$("#pp").value}\nFunctions: ${$("#pf").value}\nDate: ${$("#pd").value || "-"}\nLocation: ${$("#pl").value || "-"}\nNotes: ${$("#pn").value || "-"}`), "_blank", "noopener"); }
});
document.addEventListener("change", e => { if (e.target.dataset.pk !== undefined) { e.target.checked ? sel.add(e.target.value) : sel.delete(e.target.value); pkgSum(); } });
document.addEventListener("input", e => { if ($("#ps") && e.target.type !== "checkbox" && e.target.closest(".two")) pkgSum(); });
document.addEventListener("submit", e => { /* contact form validation */
  if (e.target.id !== "cf") return; e.preventDefault(); const f = e.target.elements;
  const bad = ["name", "phone"].filter(n => { const x = f[n], b = !x.value.trim() || (n === "phone" && x.value.replace(/\D/g, "").length < 10); x.classList.toggle("bad", b); return b; });
  $("#ce").textContent = bad.length ? "Please enter your name and a valid phone number." : "Opening WhatsApp. Press send there to finish.";
  if (!bad.length) window.open(wa(`${hello}enquiry from website.\nName: ${f.name.value}\nPhone: ${f.phone.value}\nService: ${f.svc.value}\nDate: ${f.date.value || "-"}\nMessage: ${f.msg.value || "-"}`), "_blank", "noopener");
});
addEventListener("keydown", e => { if (e.key === "Escape") $("#modal").hidden = true; });
route();
