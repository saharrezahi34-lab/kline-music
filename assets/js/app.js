
"use strict";

const page = document.body.dataset.page;

const money = n => "$" + Number(n).toFixed(2);

const escapeHTML = value =>
  String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

const services = [
  ["01", "Private lessons", "One-on-one instruction across ten instrument families, for new players and experienced musicians.", "lessons.html"],
  ["02", "Instrument rentals", "Published monthly rates, clear comparisons and a simple estimate before you visit.", "rentals.html"],
  ["03", "Repairs & restorations", "Thoughtful care for band and string instruments, including luthier services.", "repairs.html"],
  ["04", "Shop in store", "Explore instruments, accessories and musical essentials with in-person guidance.", "shop.html"],
  ["05", "Sheet music", "Printed music and learning materials for every stage of the journey.", "shop.html"],
  ["06", "A local music story", "Family-owned and serving Sacramento since 1963.", "about.html"]
];

let lessonTypes = [];

function pageHero(title, desc) {
  return `<section class="page-hero"><div class="eyebrow">Kline Music · Sacramento since 1963</div><h1>${title}</h1><p>${desc}</p></section>`;
}

function home() {
  return `<section class="hero"><div class="hero-copy reveal"><div class="eyebrow">A Sacramento music store · Since 1963</div><h1>Find your sound.<br><em>Feel at home.</em></h1><p>From the first curious note to the music you’ve spent years perfecting, there’s a place for you here.</p><div class="hero-actions"><a class="button" href="lessons.html#lesson-request">Book a Lesson <span>↗</span></a><a class="button button-outline" href="rentals.html">Rent an Instrument</a></div><div class="hero-note"><b></b> Family-owned · Community-minded · Music for all</div></div><div class="hero-visual reveal"><div class="visual-frame"><img class="hero-photo" src="assets/images/music-lessons.webp" alt="A music teacher guiding a student at a piano" width="1200" height="800" fetchpriority="high"><div class="visual-label"><small>Make music your own</small><strong>Every note has a beginning.</strong></div></div><div class="floating-note">MUSIC<br>FOR EVERY MOMENT</div></div></section><div class="trust"><span><b>1963</b> · Serving Sacramento</span><span><b>Family-owned</b> & operated</span><span><b>10</b> lesson instrument types</span><span><b>All levels</b> welcome</span></div><section class="section"><div class="section-head"><div class="eyebrow">A place to begin</div><h2>Everything you need to keep the music moving.</h2><p>Good advice, useful services and a welcoming place to explore what comes next.</p></div><div class="service-grid">${services.map(s => `<a class="service-card" href="${s[3]}"><span class="number">${s[0]} / KLINE</span><h3>${s[1]}</h3><p>${s[2]}</p><span class="text-link">Explore <b>↗</b></span></a>`).join("")}</div></section><section class="split"><div class="split-inner"><div class="editorial-panel"><span class="pill">Your next note starts here</span><h2>Not sure which instrument is right?</h2><p>A few thoughtful questions can help you find a place to start.</p><a class="button" href="lessons.html#instrument-guide">Find your instrument ↗</a></div><div><div class="eyebrow">For every kind of musician</div><h2>From first lessons to lifelong practice.</h2><p>Music looks different for everyone. Whether you’re choosing a first instrument, returning to an old favourite or preparing for your next performance, we’re here to help you take the next step.</p><a class="text-link" href="about.html">Get to know Kline Music ↗</a></div></div></section><section class="section"><div class="two-col"><div><div class="eyebrow">Come by and say hello</div><h2>A neighbourhood music store, with room for everyone.</h2><p>Find us at 2200 Sutterville Road in Sacramento. Call ahead with questions about instruments, lessons or repairs.</p><a class="button" href="visit.html">Plan your visit ↗</a></div><div class="hours-card"><h3>Store hours</h3><div id="hours-list"></div><div id="open-status" class="status">Checking store hours…</div></div></div></section><section class="review-placeholder section" aria-labelledby="review-heading"><div class="section-head"><div class="eyebrow">A neighbourhood favourite</div><h2 id="review-heading">Good music is better shared.</h2><p>Customer reviews will appear here when approved review content is supplied by Kline Music.</p></div><div class="review-placeholder-card"><span class="review-stars" aria-hidden="true">★★★★★</span><strong>Reviews coming soon</strong><p>We look forward to sharing the voices of Sacramento musicians and families.</p></div></section><section class="cta-band"><h2>There’s a little more music waiting for you.</h2><p>Let’s find the right way to begin.</p><a class="button" href="visit.html#contact">Talk with our team ↗</a></section>`;
}

function rentalsPage() {
  return `${pageHero("The right instrument changes everything.", "Explore published monthly rental rates and estimate your rental before you visit.")}<div class="photo-strip photo-strip-rentals"><figure class="photo-tile photo-tile-large"><img src="assets/images/instrument-collection.webp" alt="A wall display of acoustic and electric guitars in a music store" width="1200" height="1800" loading="lazy"><figcaption>Choose the right fit for your music</figcaption></figure></div><section class="content-wrap"><div class="section-head"><div class="eyebrow">Rental estimator</div><h2>Make a confident first estimate.</h2><p>Choose an instrument, rental condition and term. Estimates use the published monthly rates below; tax, damage plan and rent-to-own terms are not included.</p></div><div class="panel"><div class="rate-controls"><div class="field"><label for="instrument-choice">Instrument</label><select id="instrument-choice"></select></div><div class="field" id="condition-wrap"><label for="condition-choice">Condition</label><select id="condition-choice"><option value="used">Used</option><option value="new">New</option></select></div><div class="field"><label for="months-choice">Number of months</label><select id="months-choice">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${i === 9 ? "selected" : ""}>${i + 1} month${i ? "s" : ""}</option>`).join("")}</select></div></div><div class="rate-result"><div><span class="tag">Estimated total</span><p id="monthly-rate">Monthly rate —</p><strong id="total-rate">—</strong></div><div id="saving-note">Choose an instrument to begin.</div></div><p class="note">Published base rates are shown above. Contact the store to confirm current availability, taxes, damage coverage, rent-to-own options and school-year rental terms.</p><a class="button" id="rental-request" href="visit.html#contact">Start a rental request ↗</a></div><div class="section-head" style="margin-top:72px"><div class="eyebrow">Published monthly rates</div><h2>Rental rates</h2><p>Rates below are transcribed from Kline Music’s published rental page. “Used or New” means one flat rate is published.</p></div><div class="field" style="max-width:340px;margin-bottom:16px"><label for="rate-search">Search instruments</label><input id="rate-search" type="search" placeholder="Try cello, flute, trumpet…"></div><div id="rates-table"></div></section>`;
}

function lessonsPage() {
  return `${pageHero("Make room for your next note.", "Private, one-on-one lessons for all levels, from first steps to advanced musicianship.")}<div class="photo-strip photo-strip-lessons"><figure class="photo-tile photo-tile-large"><img src="assets/images/music-lessons.webp" alt="A music teacher guiding a student at a piano" width="1200" height="800" loading="lazy"><figcaption>Learn together, one note at a time</figcaption></figure><div class="photo-side"><figure class="photo-tile"><img src="assets/images/instrument-collection.webp" alt="A wall display of acoustic and electric guitars in a music store" width="900" height="1350" loading="lazy"><figcaption>Find your instrument</figcaption></figure><figure class="photo-tile"><img src="assets/images/instrument-collection.webp" alt="A wall display of acoustic and electric guitars in a music store" width="900" height="1350" loading="lazy"><figcaption>Make room for music</figcaption></figure></div></div><section class="content-wrap"><div class="section-head"><div class="eyebrow">Find your instrument</div><h2>Ten ways to make music.</h2><p>Explore lesson areas and choose the instrument you’d like to learn. Contact the store for current instructor availability, lesson lengths and pricing.</p></div><div class="filter-row" id="lesson-filters"></div><div class="lesson-grid" id="lesson-grid"></div><div class="two-col" style="margin-top:70px"><div class="panel"><span class="tag">For beginners</span><h3>Build a strong foundation.</h3><p>Technique, note reading, rhythm and musicianship — one step at a time.</p></div><div class="panel"><span class="tag">For intermediate & advanced</span><h3>Keep stretching your sound.</h3><p>Technique, repertoire, audition preparation and exploring new styles.</p></div></div><div id="instrument-guide" class="panel" style="margin-top:65px"><div class="eyebrow">A starting point</div><h2>Which instrument might suit you?</h2><p>Choose a few preferences to see some ideas. Just a starting point – our teachers are happy to help you choose.</p><div class="form-grid"><div class="field"><label for="age-group">Age group</label><select id="age-group"><option>Child</option><option>Teen</option><option>Adult</option></select></div><div class="field"><label for="music-style">Music you enjoy</label><select id="music-style"><option>Pop & rock</option><option>Classical</option><option>Jazz</option><option>Folk & world</option><option>Not sure yet</option></select></div><div class="field"><label for="ensemble">Interested in school band or orchestra?</label><select id="ensemble"><option>Band</option><option>Orchestra</option><option>Neither / not sure</option></select></div><div class="field"><label for="space">Space at home</label><select id="space"><option>Small</option><option>Some room</option><option>Plenty of room</option></select></div></div><button class="button" id="suggest-instrument" style="margin-top:18px">Suggest instruments ↗</button><div id="suggestions" aria-live="polite"></div></div><div class="section-head" id="lesson-request" style="margin-top:75px"><div class="eyebrow">Lesson request</div><h2>Tell us what you’d love to learn.</h2><p>Complete the three short steps, review your request, then confirm. This browser-only demo does not send information to the store.</p></div><form class="form-card lesson-form" id="lesson-form" novalidate><div class="steps" aria-label="Lesson request progress"><div class="step active" data-step-indicator="1"><b>01</b><span>Your lesson</span></div><div class="step" data-step-indicator="2"><b>02</b><span>Preferred time</span></div><div class="step" data-step-indicator="3"><b>03</b><span>Your details</span></div></div><section class="lesson-step" data-step="1"><h3>01 · Your lesson</h3><div class="form-grid"><div class="field"><label for="lesson-instrument">Instrument</label><select id="lesson-instrument" required><option value="">Choose an instrument</option></select></div><div class="field"><label for="lesson-level">Level</label><select id="lesson-level"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div><div class="field"><label for="student-age">Student age</label><input id="student-age" type="number" min="1" max="110" required></div><div class="field"><label for="lesson-length">Lesson length</label><select id="lesson-length"><option>30 minutes</option><option>45 minutes</option><option>60 minutes</option></select></div></div><div class="form-actions"><span></span><button class="button" type="button" data-next>Continue to preferred time ↗</button></div></section><section class="lesson-step" data-step="2" hidden><h3>02 · Preferred time</h3><div class="form-grid"><div class="field"><label for="lesson-day">Preferred day</label><select id="lesson-day"><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option><option>Saturday</option><option>Sunday</option></select></div><div class="field"><label for="lesson-time">Preferred start time</label><select id="lesson-time"></select></div></div><div class="form-actions"><button class="button button-outline" type="button" data-back>← Back</button><button class="button" type="button" data-next>Continue to your details ↗</button></div></section><section class="lesson-step" data-step="3" hidden><h3>03 · Your details</h3><div class="form-grid"><div class="field"><label for="lesson-name">Name</label><input id="lesson-name" autocomplete="name" required></div><div class="field"><label for="lesson-email">Email</label><input id="lesson-email" type="email" autocomplete="email" required></div><div class="field full"><label for="lesson-phone">US phone (10 digits)</label><input id="lesson-phone" inputmode="numeric" pattern="[0-9]{10}" maxlength="10" autocomplete="tel-national" required></div></div><div class="form-actions"><button class="button button-outline" type="button" data-back>← Back</button><button class="button" type="button" id="review-lesson">Review request ↗</button></div></section><section class="lesson-summary" id="lesson-summary" hidden aria-live="polite"><div class="eyebrow">Final check</div><h3>Review your lesson request</h3><p>Please check these details before confirming.</p><dl id="lesson-summary-details" class="summary-list"></dl><div class="form-actions"><button class="button button-outline" type="button" id="edit-lesson">Edit details</button><button class="button" type="button" id="confirm-lesson">Confirm request ↗</button></div></section><div id="lesson-success" aria-live="polite"></div></form></section>`;
}

function repairsPage() {
  return `${pageHero("Care for the instrument. Keep the music going.", "Band instrument repair, string instrument repair and restorations with experienced specialists.")}<div class="photo-strip photo-strip-repairs"><figure class="photo-tile photo-tile-large"><img src="assets/images/violin.webp" alt="Close-up of a violin and its strings" width="1200" height="1800" loading="lazy"><figcaption>Care that keeps the music going</figcaption></figure></div><section class="content-wrap"><div class="two-col"><div class="panel"><span class="tag">Band instruments</span><h2>Precision for every moving part.</h2><p>Repairs for band instruments. Call the store to confirm technician availability, estimates and service details before visiting.</p></div><div class="panel"><span class="tag">String instruments</span><h2>Thoughtful string care.</h2><p>String instrument repairs and restorations by luthier Arnie Gamble.</p></div></div><div class="panel" style="margin-top:24px"><h3>What to bring</h3><p>Bring the instrument and any loose parts or accessories related to the issue. Repair intake requirements and turnaround times vary by instrument and service; please call ahead to confirm.</p></div><div class="section-head" style="margin-top:65px"><div class="eyebrow">Repair request</div><h2>Tell us what needs attention.</h2></div><form class="form-card" id="repair-form"><div class="form-grid"><div class="field"><label for="repair-type">Instrument family</label><select id="repair-type"><option>Band</option><option>String</option></select></div><div class="field"><label for="repair-instrument">Instrument</label><input id="repair-instrument" required></div><div class="field full"><label>Common issues</label><div class="filter-row">${["Sticky keys", "Buzzing strings", "Broken string", "Dents", "Cracks", "Other"].map(x => `<label class="check-row"><input type="checkbox" value="${x}">${x}</label>`).join("")}</div></div><div class="field full"><label for="repair-description">Describe the issue (max 300 characters)</label><textarea id="repair-description" maxlength="300"></textarea><span class="note"><span id="char-count">0</span>/300</span></div><div class="field full"><label for="repair-photos">Add photos of your instrument</label><label class="upload-zone" id="upload-zone" for="repair-photos"><span class="upload-icon">↥</span><span class="upload-copy"><strong>Drop your photos here or browse files</strong><small>Up to 3 photos · JPG, PNG or WebP · Maximum 8 MB each</small></span><span class="upload-action">Choose files</span><input id="repair-photos" type="file" accept="image/jpeg,image/png,image/webp" multiple></label><div id="photo-preview" class="photo-thumbs" aria-live="polite"></div><span id="photo-count" class="upload-count">0 of 3 photos selected</span></div><div class="field"><label for="dropoff-date">Preferred drop-off date</label><input id="dropoff-date" type="date" required></div><div class="field"><label for="repair-name">Name</label><input id="repair-name" required></div><div class="field"><label for="repair-email">Email</label><input id="repair-email" type="email" required></div><div class="field full"><label for="repair-phone">US phone (10 digits)</label><input id="repair-phone" pattern="[0-9]{10}" maxlength="10" inputmode="numeric" required></div></div><button class="button" type="submit" style="margin-top:20px">Send repair request ↗</button><div id="repair-success" aria-live="polite"></div></form></section>`;
}

function shopPage() {
  const cats = [
    ["Acoustic guitar & bass", "Acoustic and electric instruments for every style.", "assets/images/guitar.webp", "Acoustic guitar"],
    ["Piano & keyboard", "Explore piano and keyboard options in store.", "assets/images/piano.webp", "Grand piano"],
    ["Band & orchestral", "Brass, woodwind and orchestral instruments.", "assets/images/brass-instruments.webp", "Brass instruments"],
    ["Acoustic guitar", "A small instrument with a big sound.", "assets/images/guitar.webp", "Acoustic guitar"],
    ["Drums & percussion", "Rhythm instruments, kits and percussion essentials.", "assets/images/brass-instruments.webp", "Brass instruments"],
    ["Vocal", "Microphones and essentials for vocal performers.", "assets/images/music-store.webp", "Musical instruments displayed in a store"],
    ["World instruments", "Discover instruments and sounds from around the world.", "assets/images/instrument-collection.webp", "Guitars displayed in a music store"],
    ["Musical instruments displayed in a store", "Useful equipment for practice, performance and recording.", "assets/images/music-store.webp", "Musical instruments displayed in a store"],
    ["Children’s instruments", "Instruments and learning tools for young musicians.", "assets/images/music-lessons.webp", "Music teacher and student at a piano"],
    ["Gifts & accessories", "Instrument repair in progress, essentials and thoughtful gifts.", "assets/images/instrument-repair.webp", "Instrument repair in progress"]
  ];

  return `${pageHero("Find the sound that feels like you.", "Explore a wide range of instruments, sheet music and learning materials in store.")}<div class="photo-strip photo-strip-shop"><figure class="photo-tile photo-tile-large"><img src="assets/images/instrument-collection.webp" alt="A wall display of acoustic and electric guitars in a music store" width="1200" height="1800" loading="lazy"><figcaption>Explore in person</figcaption></figure><div class="photo-side"><figure class="photo-tile"><img src="assets/images/guitar.webp" alt="Close-up of an acoustic guitar" width="900" height="680" loading="lazy"><figcaption>Find your next instrument</figcaption></figure><figure class="photo-tile"><img src="assets/images/piano.webp" alt="A grand piano in a bright room" width="900" height="1600" loading="lazy"><figcaption>Music for every stage</figcaption></figure></div></div><section class="content-wrap"><div class="section-head"><div class="eyebrow">Explore in person</div><h2>Instruments for every kind of player.</h2><p>Browse categories, ask questions and get help finding the right fit. Visit us or call to check stock.</p></div><div class="shop-grid">${cats.map((c, i) => `<article class="shop-card"><img src="${c[2]}" alt="${c[3]}" width="720" height="480" loading="lazy"><div class="shop-card-copy"><span class="number">${String(i + 1).padStart(2, "0")} / IN STORE</span><h3>${c[0]}</h3><p>${c[1]}</p><span class="text-link">Visit in store <b>↗</b></span></div></article>`).join("")}</div><div class="editorial-panel" style="margin-top:30px"><span class="pill">Printed music & learning</span><h2>Turn the page. Find your next favourite.</h2><p>Sheet music and learning materials — one of the region’s largest selections.</p></div><p class="note">No online shop or stock availability is represented on this concept website.</p></section>`;
}

function aboutPage() {
  return `${pageHero("A Sacramento music story, since 1963.", "Family-owned, rooted in community and here for every stage of your musical journey.")}<div class="photo-strip photo-strip-about"><figure class="photo-tile photo-tile-large"><img src="assets/images/instrument-collection.webp" alt="A wall display of acoustic and electric guitars in a music store" width="1200" height="1800" loading="lazy"><figcaption>A place for every kind of musician</figcaption></figure><div class="photo-side"><figure class="photo-tile"><img src="assets/images/brass-instruments.webp" alt="Brass instruments including a trumpet, French horn and trombone" width="900" height="600" loading="lazy"><figcaption>Music brings us together</figcaption></figure><figure class="photo-tile"><img src="assets/images/music-lessons.webp" alt="A music teacher guiding a student at a piano" width="900" height="600" loading="lazy"><figcaption>Learning at every age</figcaption></figure></div></div><section class="content-wrap"><div class="two-col"><div><div class="eyebrow">Our beginnings</div><h2>One family’s love of music, shared with a city.</h2><p>Kline Music was founded in 1963 by Betty Kline. Still owned and operated by the Kline family, the store has served Sacramento musicians for more than six decades.</p><p>Today, the store brings instruments, private lessons, rentals, repairs and sheet music together under one roof.</p></div><div class="editorial-panel"><span class="pill">Sacramento · Since 1963</span><h2>For the first note, and every note after.</h2><p>A neighbourhood place for curious learners, committed players and everyone in between.</p></div></div><div class="panel" style="margin-top:28px"><h3>Community music</h3><p>Kline Music supports a community of musicians and music learners. Contact the store for current community events and updates.</p></div></section>`;
}

function faqPage() {
  return `${pageHero("A few helpful notes before you visit.", "A little information to help you feel ready. If you need more detail, give us a call.")}<div class="photo-strip photo-strip-faq"><figure class="photo-tile photo-tile-large"><img src="assets/images/music-lessons.webp" alt="A music teacher guiding a student at a piano" width="1200" height="800" loading="lazy"><figcaption>Helpful guidance at every step</figcaption></figure><div class="photo-side"><figure class="photo-tile"><img src="assets/images/instrument-collection.webp" alt="Instruments in a music room" width="900" height="1350" loading="lazy"><figcaption>Lessons and instruments</figcaption></figure><figure class="photo-tile"><img src="assets/images/piano.webp" alt="A grand piano in a bright room" width="900" height="1600" loading="lazy"><figcaption>Music resources</figcaption></figure></div></div><section class="content-wrap"><div class="faq-list" id="faq-list" aria-live="polite"><p class="note">Loading frequently asked questions…</p></div></section>`;
}

function visitPage() {
  return `${pageHero("Your next musical chapter starts here.", "Come by, give us a call or send a note. We look forward to welcoming you.")}<div class="photo-strip photo-strip-visit"><figure class="photo-tile photo-tile-large"><img src="assets/images/instrument-collection.webp" alt="A wall display of acoustic and electric guitars in a music store" width="1200" height="1800" loading="lazy"><figcaption>Visit us in Sacramento</figcaption></figure></div><section class="content-wrap"><div class="two-col"><div><div class="eyebrow">Find us in Sacramento</div><h2>Come in and make yourself at home.</h2><p>2200 Sutterville Road<br>Sacramento, CA 95822</p><p><a class="text-link" href="tel:+19164568742">(916) 456-8742 ↗</a></p><div class="hours-card"><h3>Store hours</h3><div id="hours-list"></div><div id="open-status" class="status">Checking store hours…</div></div></div><div><iframe title="Map showing Kline Music at 2200 Sutterville Road, Sacramento" width="100%" height="320" style="border:0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=2200+Sutterville+Road+Sacramento+CA+95822&output=embed"></iframe><a class="text-link" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=2200+Sutterville+Road+Sacramento+CA+95822">Get directions ↗</a></div></div><div class="section-head" id="contact" style="margin-top:70px"><div class="eyebrow">Contact</div><h2>How can we help?</h2><p>This concept form works in your browser and displays a confirmation. It does not send information to Kline Music.</p></div><form class="form-card" id="contact-form"><div class="form-grid"><div class="field"><label for="contact-name">Name</label><input id="contact-name" required></div><div class="field"><label for="contact-email">Email</label><input id="contact-email" type="email" required></div><div class="field"><label for="contact-phone">Phone (10 digits)</label><input id="contact-phone" pattern="[0-9]{10}" maxlength="10" inputmode="numeric"></div><div class="field"><label for="contact-topic">I’m interested in</label><select id="contact-topic"><option>Lessons</option><option>Rentals</option><option>Repairs</option><option>Instruments</option><option>Other</option></select></div><div class="field full"><label for="contact-message">Message</label><textarea id="contact-message" required></textarea></div></div><button class="button" type="submit" style="margin-top:20px">Submit message ↗</button><div id="contact-success" aria-live="polite"></div></form><div class="panel" style="margin-top:22px"><h3>Mailing list</h3><p>Join the mailing list concept form. Email collection is not connected to a mailing platform.</p><form id="mail-form" class="rate-controls"><div class="field"><label for="mail-email">Email address</label><input id="mail-email" type="email" required></div><button class="button" type="submit">Sign up ↗</button></form><div id="mail-success" aria-live="polite"></div></div></section>`;
}

function notFound() {
  return `${pageHero("Wrong note!", "This page may have moved, but the music is still playing.")}<section class="content-wrap" style="text-align:center"><a class="button" href="index.html">Back to Home ↗</a> <a class="button button-outline" href="lessons.html">Explore Lessons</a><p><a href="tel:+19164568742">(916) 456-8742</a></p></section>`;
}

const renderers = {
  index: home,
  lessons: lessonsPage,
  rentals: rentalsPage,
  repairs: repairsPage,
  shop: shopPage,
  about: aboutPage,
  faq: faqPage,
  visit: visitPage,
  "404": notFound
};

const pageContent = document.getElementById("page-content");

if (pageContent) {
  pageContent.innerHTML = (renderers[page] || notFound)();
}

// Update the footer year whether the script is before or after the footer.
function updateFooterYear() {
  const yearElement = document.querySelector("[data-year]");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", updateFooterYear, { once: true });
} else {
  updateFooterYear();
}

// Mobile navigation
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";

    menu.setAttribute("aria-expanded", String(!open));
    menu.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    nav.classList.toggle("open", !open);
  });

  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open menu");
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open menu");
    }
  });
}

// Store hours are loaded from data/hours.json.
let hours = [];

const dayOrder = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

function nextOpen(day, mins) {
  if (!hours.length) return "soon";

  const idx = hours.findIndex(item => item[0] === day);

  if (idx < 0) return "soon";

  for (let n = 0; n < 7; n++) {
    const item = hours.find(record =>
      record[0] === dayOrder[(idx + n) % 7]
    );

    if (item && (n > 0 || mins < item[1] * 60)) {
      const hour = item[1];

      return `${n === 0 ? "today" : item[0]} at ${hour % 12 || 12}:00 ${hour < 12 ? "am" : "pm"}`;
    }
  }

  return "soon";
}

function clock() {
  const hourLists = document.querySelectorAll("#hours-list");
  const statusElements = document.querySelectorAll("#open-status");

  if (!hourLists.length && !statusElements.length) return;

  if (!hours.length) {
    statusElements.forEach(el => {
      el.textContent = "Hours unavailable";
    });
    return;
  }

  const now = new Date();

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(now);

  const get = type => parts.find(part => part.type === type)?.value;

  const day = get("weekday");
  const h = Number(get("hour"));
  const m = Number(get("minute"));

  const today = hours.find(item => item[0] === day);
  const mins = h * 60 + m;
  const open = today && mins >= today[1] * 60 && mins < today[2] * 60;

  hourLists.forEach(el => {
    if (el.dataset.rendered === "true") return;

    el.innerHTML = hours.map(item =>
      `<div class="hours-row" data-day="${escapeHTML(item[0])}">
        <span>${escapeHTML(item[0])}</span>
        <span>${item[1] % 12 || 12}:00 ${item[1] < 12 ? "am" : "pm"} – ${item[2] % 12 || 12}:00 ${item[2] < 12 ? "am" : "pm"}</span>
      </div>`
    ).join("");

    el.dataset.rendered = "true";
  });

  document.querySelectorAll("#hours-list .hours-row").forEach(row => {
    row.classList.toggle("today", row.dataset.day === day);
  });

  statusElements.forEach(el => {
    el.textContent = open
      ? `Open now – closes at ${today[2] % 12 || 12}:00 ${today[2] < 12 ? "am" : "pm"}`
      : `Closed – next opening ${nextOpen(day, mins)}`;
  });
}

function parseTime(value) {
  if (typeof value !== "string" || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) {
    return null;
  }

  const [hour, minute] = value.split(":").map(Number);

  if (minute !== 0) return null;

  return hour;
}

async function loadHours() {
  const hourLists = document.querySelectorAll("#hours-list");
  const statusElements = document.querySelectorAll("#open-status");

  if (!hourLists.length && !statusElements.length) return;

  try {
    const response = await fetch("data/hours.json");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const records = await response.json();

    if (!Array.isArray(records) || records.length !== 7) {
      throw new Error("Invalid store-hours data.");
    }

    const parsed = records.map(item => {
      if (!item || !dayOrder.includes(item.day)) {
        throw new Error("Invalid day in store-hours data.");
      }

      const opens = parseTime(item.opens);
      const closes = parseTime(item.closes);

      if (
        opens === null ||
        closes === null ||
        closes <= opens
      ) {
        throw new Error(`Invalid hours for ${item.day}.`);
      }

      return [item.day, opens, closes];
    });

    if (new Set(parsed.map(item => item[0])).size !== 7) {
      throw new Error("Store-hours data contains duplicate or missing days.");
    }

    hours = dayOrder.map(day =>
      parsed.find(item => item[0] === day)
    );

    clock();
    window.setInterval(clock, 60000);

  } catch (error) {
    console.error("Store hours could not be loaded:", error);

    hourLists.forEach(el => {
      el.textContent = "Please call the store for current hours.";
    });

    statusElements.forEach(el => {
      el.textContent = "Hours unavailable";
    });
  }
}

loadHours();

// Rental calculator acceptance checks:
// Clarinet, used, 10 months = $300.
// Alto Sax, new, 10 months = $650.
// Cello, used vs. new, 10 months = $100 difference.

async function loadRates() {
  if (page !== "rentals") return;

  const sel = document.getElementById("instrument-choice");
  const search = document.getElementById("rate-search");
  const table = document.getElementById("rates-table");

  if (!sel || !search || !table) return;

  try {
    const response = await fetch("data/rentals.json");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (
      !Array.isArray(data) ||
      !data.length ||
      !data.every(item =>
        item &&
        typeof item.instrument === "string" &&
        item.instrument.trim() &&
        typeof item.group === "string" &&
        item.group.trim() &&
        Number.isFinite(Number(item.used)) &&
        Number(item.used) >= 0 &&
        (item.new === null ||
          (Number.isFinite(Number(item.new)) && Number(item.new) >= 0))
      )
    ) {
      throw new Error("Invalid rental data.");
    }

    window.rentalData = data;

    sel.innerHTML = data.map((item, index) =>
      `<option value="${index}">${escapeHTML(item.instrument)}</option>`
    ).join("");

    const requestedInstrument = new URLSearchParams(location.search).get("instrument");

    if (requestedInstrument) {
      const matchIndex = data.findIndex(
        item => item.instrument.toLowerCase() === requestedInstrument.toLowerCase()
      );

      if (matchIndex >= 0) {
        sel.value = String(matchIndex);
      }
    }

    const condition = document.getElementById("condition-choice");
    const monthsSelect = document.getElementById("months-choice");
    const conditionWrap = document.getElementById("condition-wrap");
    const monthlyRate = document.getElementById("monthly-rate");
    const totalRate = document.getElementById("total-rate");
    const savingNote = document.getElementById("saving-note");
    const rentalRequest = document.getElementById("rental-request");

    if (!condition || !monthsSelect || !conditionWrap ||
      !monthlyRate || !totalRate || !savingNote || !rentalRequest) {
      return;
    }

    function calc() {
      const item = data[Number(sel.value)];

      if (!item) return;

      const months = Number(monthsSelect.value);

      if (!Number.isInteger(months) || months < 1 || months > 12) {
        return;
      }

      const isFlat = item.new === null;

      conditionWrap.style.display = isFlat ? "none" : "flex";

      const price = isFlat ? Number(item.used) : Number(item[condition.value]);

      if (!Number.isFinite(price)) {
        monthlyRate.textContent = "Rate unavailable";
        totalRate.textContent = "—";
        savingNote.textContent = "Please contact the store for this rate.";
        return;
      }

      monthlyRate.textContent =
        `${money(price)} per month · ${months} month${months === 1 ? "" : "s"}`;

      totalRate.textContent = money(price * months);

      savingNote.textContent =
        !isFlat && Number(item.new) !== Number(item.used)
          ? `Used vs. new difference: ${money(Math.abs(Number(item.new) - Number(item.used)) * months)} over ${months} months`
          : "One published flat rate";

      rentalRequest.href =
        `visit.html?instrument=${encodeURIComponent(item.instrument)}#contact`;
    }

    [sel, condition, monthsSelect].forEach(element => {
      element.addEventListener("change", calc);
    });

    function draw() {
      const query = search.value.trim().toLowerCase();

      const rows = data.filter(item =>
        item.instrument.toLowerCase().includes(query) ||
        item.group.toLowerCase().includes(query)
      );

      const groups = [...new Set(rows.map(item => item.group))];

      table.innerHTML = groups.map(group =>
        `<h3 style="margin:28px 0 12px">${escapeHTML(group)}</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Used / Used or New</th>
                <th>New</th>
              </tr>
            </thead>
            <tbody>
              ${rows.filter(item => item.group === group).map(item =>
          `<tr>
                  <td>${escapeHTML(item.instrument)}</td>
                  <td>${money(item.used)}</td>
                  <td>${item.new === null ? "—" : money(item.new)}</td>
                </tr>`
        ).join("")}
            </tbody>
          </table>
        </div>`
      ).join("");

      if (!rows.length) {
        table.innerHTML = '<p class="note">No matching instruments found.</p>';
      }
    }

    search.addEventListener("input", draw);

    calc();
    draw();

  } catch (error) {
    console.error("Rental rates could not be loaded:", error);
    table.textContent = "Rental rates are temporarily unavailable. Please contact the store.";
  }
}

loadRates();

// Lessons page — lesson options are loaded from data/lessons.json.
async function setupLessons() {
  if (page !== "lessons") return;

  const filters = ["All", "Strings", "Keys", "Brass & Woodwind", "Percussion", "Voice"];
  const grid = document.getElementById("lesson-grid");
  const filterContainer = document.getElementById("lesson-filters");
  const instrumentSelect = document.getElementById("lesson-instrument");

  try {
    const response = await fetch("data/lessons.json");

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const records = await response.json();

    if (
      !Array.isArray(records) ||
      !records.length ||
      !records.every(item =>
        item &&
        typeof item.instrument === "string" &&
        item.instrument.trim() &&
        typeof item.category === "string" &&
        filters.includes(item.category)
      )
    ) {
      throw new Error("Invalid lesson data.");
    }

    lessonTypes = records.map(item => [
      item.instrument.trim(),
      item.category
    ]);

    if (instrumentSelect) {
      instrumentSelect.innerHTML =
        '<option value="">Choose an instrument</option>' +
        lessonTypes.map(item =>
          `<option value="${escapeHTML(item[0])}">${escapeHTML(item[0])}</option>`
        ).join("");
    }

    if (grid && filterContainer) {
      let active = "All";

      filterContainer.innerHTML = filters.map(item =>
        `<button type="button" class="${item === "All" ? "active" : ""}" data-filter="${escapeHTML(item)}">${escapeHTML(item)}</button>`
      ).join("");

      function drawLessons() {
        grid.innerHTML = lessonTypes
          .filter(item => active === "All" || item[1] === active)
          .map(item =>
            `<article class="lesson-item">
              <span class="tag">${escapeHTML(item[1])}</span>
              <h3>${escapeHTML(item[0])}</h3>
              <p>Private one-on-one instruction. Contact the store to confirm current instructor availability.</p>
              <a class="text-link" href="#lesson-request" data-instrument="${escapeHTML(item[0])}">Request a lesson ↗</a>
            </article>`
          ).join("");

        grid.querySelectorAll("[data-instrument]").forEach(link => {
          link.addEventListener("click", () => {
            if (instrumentSelect) {
              instrumentSelect.value = link.dataset.instrument;
            }
          });
        });
      }

      filterContainer.addEventListener("click", event => {
        const button = event.target.closest("[data-filter]");

        if (!button) return;

        active = button.dataset.filter;

        filterContainer.querySelectorAll("button").forEach(item => {
          item.classList.toggle("active", item === button);
        });

        drawLessons();
      });

      drawLessons();
    }

    const params = new URLSearchParams(location.search);

    if (params.get("instrument") && instrumentSelect) {
      const requested = params.get("instrument");

      const matchingOption = [...instrumentSelect.options].find(
        option => option.value.toLowerCase() === requested.toLowerCase()
      );

      if (matchingOption) {
        instrumentSelect.value = matchingOption.value;
      }
    }

  } catch (error) {
    console.error("Lesson data could not be loaded:", error);

    if (grid) {
      grid.textContent = "Lesson options are temporarily unavailable. Please contact the store.";
    }

    if (instrumentSelect) {
      instrumentSelect.innerHTML = '<option value="">Lesson options unavailable</option>';
    }
  }

  const daySelect = document.getElementById("lesson-day");
  const timeSelect = document.getElementById("lesson-time");
  const lengthSelect = document.getElementById("lesson-length");

  function times() {
    if (!daySelect || !timeSelect || !lengthSelect) return;

    const range = daySelect.value === "Sunday"
      ? [12, 16]
      : daySelect.value === "Saturday"
        ? [10, 17]
        : [10, 19];

    const duration = Number(lengthSelect.value.split(" ")[0]);
    const options = [];

    for (
      let minutes = range[0] * 60;
      minutes + duration <= range[1] * 60;
      minutes += 30
    ) {
      const hour = Math.floor(minutes / 60);
      const minute = minutes % 60;

      options.push(
        `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`
      );
    }

    timeSelect.innerHTML = options.map(item =>
      `<option>${item}</option>`
    ).join("");

    if (!options.length) {
      timeSelect.innerHTML = '<option value="">No available times</option>';
    }
  }

  daySelect?.addEventListener("change", times);
  lengthSelect?.addEventListener("change", times);

  times();

  const suggestButton = document.getElementById("suggest-instrument");

  suggestButton?.addEventListener("click", () => {
    const ensemble = document.getElementById("ensemble")?.value;
    const space = document.getElementById("space")?.value;

    const ideas = ensemble === "Orchestra"
      ? ["Violin", "Viola", "Cello"]
      : ensemble === "Band"
        ? ["Flute", "Clarinet", "Trumpet"]
        : space === "Small"
          ? ["Acoustic guitar", "Voice", "Flute"]
          : ["Guitar", "Piano", "Drums"];

    const suggestions = document.getElementById("suggestions");

    if (!suggestions) return;

    const rentalInstruments = new Set([
      "Flute",
      "Clarinet",
      "Trumpet"
    ]);

    suggestions.innerHTML = `<div class="suggestion-list">${ideas.map(item =>
      `<div class="suggestion-item">
        <span>${escapeHTML(item)}</span>
        <div class="suggestion-actions">
          <a class="button button-outline" href="#lesson-request" data-pick="${escapeHTML(item)}">Book a lesson</a>
          ${rentalInstruments.has(item)
        ? `<a class="text-link" href="rentals.html?instrument=${encodeURIComponent(item)}">See rental price ↗</a>`
        : ""}
        </div>
      </div>`
    ).join("")}</div>`;

    suggestions.querySelectorAll("[data-pick]").forEach(link => {
      link.addEventListener("click", () => {
        if (instrumentSelect) {
          const requested = link.dataset.pick;
          const option = [...instrumentSelect.options].find(
            item => item.value.toLowerCase() === requested.toLowerCase()
          );

          if (option) {
            instrumentSelect.value = option.value;
          }
        }
      });
    });
  });

  const form = document.getElementById("lesson-form");

  if (!form) return;

  const steps = [...form.querySelectorAll(".lesson-step")];
  const indicators = [...form.querySelectorAll("[data-step-indicator]")];
  const summary = document.getElementById("lesson-summary");
  const success = document.getElementById("lesson-success");

  let currentStep = 1;

  function showStep(number) {
    currentStep = number;

    steps.forEach(section => {
      section.hidden = Number(section.dataset.step) !== number;
    });

    if (summary) {
      summary.hidden = true;
    }

    indicators.forEach(item => {
      item.classList.toggle(
        "active",
        Number(item.dataset.stepIndicator) === number
      );
    });
  }

  function validCurrentStep() {
    const section = steps.find(
      item => Number(item.dataset.step) === currentStep
    );

    if (!section) return false;

    const fields = [...section.querySelectorAll("input, select")];
    const invalid = fields.find(field => !field.checkValidity());

    if (invalid) {
      invalid.reportValidity();
      invalid.focus();
      return false;
    }

    return true;
  }

  form.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      if (validCurrentStep()) {
        showStep(Math.min(3, currentStep + 1));
      }
    });
  });

  form.querySelectorAll("[data-back]").forEach(button => {
    button.addEventListener("click", () => {
      showStep(Math.max(1, currentStep - 1));
    });
  });

  const reviewButton = document.getElementById("review-lesson");

  reviewButton?.addEventListener("click", () => {
    if (!validCurrentStep()) return;

    const values = [
      ["Instrument", instrumentSelect?.value],
      ["Level", document.getElementById("lesson-level")?.value],
      ["Student age", document.getElementById("student-age")?.value],
      ["Lesson length", lengthSelect?.value],
      ["Preferred day", daySelect?.value],
      ["Preferred time", timeSelect?.value],
      ["Name", document.getElementById("lesson-name")?.value],
      ["Email", document.getElementById("lesson-email")?.value],
      ["Phone", document.getElementById("lesson-phone")?.value]
    ];

    const summaryDetails = document.getElementById("lesson-summary-details");

    if (summaryDetails) {
      summaryDetails.innerHTML =
        values.map(([label, value]) => `
          <div>
            <dt>${escapeHTML(label)}</dt>
            <dd>${escapeHTML(value || "")}</dd>
          </div>
        `).join("");
    }

    steps.forEach(section => {
      section.hidden = true;
    });

    if (summary) {
      summary.hidden = false;
    }

    indicators.forEach(item => {
      item.classList.remove("active");
    });
  });

  // Return to the first step so every detail can be edited.
  document.getElementById("edit-lesson")?.addEventListener("click", () => {
    showStep(1);
  });

  document.getElementById("confirm-lesson")?.addEventListener("click", () => {
    if (success) {
      success.innerHTML =
        '<div class="form-success">Your lesson request summary has been confirmed in this browser demo. Nothing was sent to Kline Music; please call the store to arrange a lesson.</div>';
    }

    if (summary) {
      summary.hidden = true;
    }

    const stepNavigation = form.querySelector(".steps");

    if (stepNavigation) {
      stepNavigation.hidden = true;
    }
  });
}

setupLessons();

// FAQ content is maintained in data/faq.json.
async function loadFaq() {
  if (page !== "faq") return;

  const list = document.getElementById("faq-list");

  if (!list) return;

  try {
    const response = await fetch("data/faq.json");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const items = await response.json();

    if (
      !Array.isArray(items) ||
      !items.every(item =>
        item &&
        typeof item.question === "string" &&
        typeof item.answer === "string"
      )
    ) {
      throw new Error("Invalid FAQ data.");
    }

    list.innerHTML = items.map((item, index) =>
      `<article class="faq-item">
        <button type="button" aria-expanded="false" aria-controls="faq-${index}">
          ${escapeHTML(item.question)}<span>＋</span>
        </button>
        <div class="faq-answer" id="faq-${index}" hidden>${escapeHTML(item.answer)}</div>
      </article>`
    ).join("");

    list.querySelectorAll(".faq-item button").forEach(button => {
      button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isOpen));
        button.querySelector("span").textContent = isOpen ? "＋" : "−";

        const answer = document.getElementById(
          button.getAttribute("aria-controls")
        );

        if (answer) {
          answer.hidden = isOpen;
        }
      });
    });

  } catch (error) {
    console.error("FAQ data could not be loaded:", error);

    list.textContent =
      "Frequently asked questions are temporarily unavailable. Please call the store.";
  }
}

loadFaq();

// Repairs page
if (page === "repairs") {
  const desc = document.getElementById("repair-description");
  const files = document.getElementById("repair-photos");
  const zone = document.getElementById("upload-zone");
  const preview = document.getElementById("photo-preview");

  let photoUrls = [];

  function clearPhotoPreviews() {
    photoUrls.forEach(url => URL.revokeObjectURL(url));
    photoUrls = [];

    if (preview) {
      preview.innerHTML = "";
    }
  }

  if (desc) {
    desc.addEventListener("input", () => {
      const count = document.getElementById("char-count");

      if (count) {
        count.textContent = desc.value.length;
      }
    });
  }

  function renderPhotos() {
    if (!files || !preview) return;

    clearPhotoPreviews();

    const selectedFiles = [...files.files];

    selectedFiles.forEach((file, index) => {
      const card = document.createElement("div");
      card.className = "photo-thumb";

      const img = document.createElement("img");
      img.alt = "Preview of " + file.name;

      const imageUrl = URL.createObjectURL(file);
      photoUrls.push(imageUrl);
      img.src = imageUrl;

      const cap = document.createElement("span");
      cap.textContent = file.name;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "photo-remove";
      remove.setAttribute("aria-label", "Remove " + file.name);
      remove.textContent = "×";

      remove.addEventListener("click", () => {
        const dt = new DataTransfer();

        [...files.files].forEach((item, itemIndex) => {
          if (itemIndex !== index) {
            dt.items.add(item);
          }
        });

        files.files = dt.files;
        renderPhotos();
      });

      card.append(img, cap, remove);
      preview.append(card);
    });

    const count = document.getElementById("photo-count");

    if (count) {
      count.textContent = `${selectedFiles.length} of 3 photos selected`;
    }
  }

  if (files) {
    files.addEventListener("change", () => {
      const selectedFiles = [...files.files];

      const invalid =
        selectedFiles.length > 3 ||
        selectedFiles.some(file => file.size > 8 * 1024 * 1024) ||
        selectedFiles.some(file => !/^image\/(jpeg|png|webp)$/.test(file.type));

      if (invalid) {
        alert("Choose up to 3 JPG, PNG or WebP images, each no larger than 8 MB.");

        files.value = "";
        clearPhotoPreviews();

        const count = document.getElementById("photo-count");

        if (count) {
          count.textContent = "0 of 3 photos selected";
        }

        return;
      }

      renderPhotos();
    });
  }

  if (zone && files) {
    ["dragenter", "dragover"].forEach(eventName => {
      zone.addEventListener(eventName, event => {
        event.preventDefault();
        zone.classList.add("dragover");
      });
    });

    ["dragleave", "drop"].forEach(eventName => {
      zone.addEventListener(eventName, event => {
        event.preventDefault();
        zone.classList.remove("dragover");
      });
    });

    zone.addEventListener("drop", event => {
      const dt = new DataTransfer();

      [...event.dataTransfer.files].slice(0, 3).forEach(file => {
        dt.items.add(file);
      });

      files.files = dt.files;
      files.dispatchEvent(new Event("change"));
    });
  }

  // Use the visitor's local calendar date rather than UTC.
  function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  const date = document.getElementById("dropoff-date");

  if (date) {
    date.min = localDateString();
  }

  const repairForm = document.getElementById("repair-form");

  if (repairForm) {
    repairForm.addEventListener("submit", event => {
      event.preventDefault();

      const success = document.getElementById("repair-success");

      if (success) {
        success.innerHTML =
          '<div class="form-success">Your repair request is ready. This concept form does not send it to the store.</div>';
      }

      event.target.reset();
      clearPhotoPreviews();

      if (date) {
        date.min = localDateString();
      }

      const photoCount = document.getElementById("photo-count");
      const charCount = document.getElementById("char-count");

      if (photoCount) {
        photoCount.textContent = "0 of 3 photos selected";
      }

      if (charCount) {
        charCount.textContent = "0";
      }
    });
  }
}

// Contact form query parameters
const contactParams = new URLSearchParams(location.search);
const contactMessage = document.getElementById("contact-message");

if (contactParams.get("instrument") && contactMessage) {
  const requestedInstrument = contactParams.get("instrument");

  contactMessage.value =
    `I'm interested in a ${requestedInstrument} rental.`;

  const topic = document.getElementById("contact-topic");

  if (topic) {
    topic.value = "Rentals";
  }
}

// Contact and mailing-list forms
["contact-form", "mail-form"].forEach(id => {
  const form = document.getElementById(id);

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      const target = id === "contact-form"
        ? "contact-success"
        : "mail-success";

      const success = document.getElementById(target);

      if (success) {
        success.innerHTML =
          '<div class="form-success">Thank you. This concept form has recorded your confirmation in the browser only; nothing was sent to Kline Music.</div>';
      }

      form.reset();
    });
  }
});
