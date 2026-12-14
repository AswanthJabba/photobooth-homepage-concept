/* Content model — mirrors what a WordPress CPT ("experience") would supply */
const U = (id, w = 1200, extra = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72${extra}`;

window.SERVICES = [
  { key: 'openair', n: '01', name: 'Open-Air Photo Booth', cat: 'photo', catLabel: 'Photo booth', best: 'Weddings · Parties', tag: 'Most booked', fx: 'flash',
    img: '1623344106769-2c464a579b15', blurb: 'Studio-quality lighting, custom backdrops and room for the whole crew. Unlimited prints.',
    specs: [['Footprint', '10 × 10 ft'], ['Prints', 'Unlimited 2×6 / 4×6'], ['Group size', 'Up to 12'], ['Setup', '45 min']],
    list: ['Beauty-filter studio lighting', 'Six signature backdrops', 'Curated prop trunk', 'Instant QR & text sharing'], from: 695 },
  { key: 'roamer', n: '02', name: 'The Roamer', cat: 'roaming', catLabel: 'Roaming booth', best: 'Receptions · Galas', tag: 'New', fx: 'roam',
    img: '1714972383523-7c636d2f0e9b', blurb: 'A handheld booth that moves through the crowd, catching candid moments on the dance floor.',
    specs: [['Footprint', 'None — it moves'], ['Sharing', 'Instant to phones'], ['Best timing', 'Cocktails & dancing'], ['Battery', '6 hrs']],
    list: ['Ring-lit handheld unit', 'Every table, every guest', 'Branded on-screen overlays', 'Live slideshow ready'], from: 795 },
  { key: 'video360', n: '03', name: '360 Video Booth', cat: 'video', catLabel: 'Video', best: 'Parties · Launches', tag: '', fx: 'spin',
    img: '1714972383570-44ddc9738355', blurb: 'Cinematic slow-motion clips from a rotating platform — made to be shared in seconds.',
    specs: [['Platform', '39″ — up to 4 guests'], ['Clip length', '8–15 sec'], ['Effects', 'Slow-mo, boomerang'], ['Sharing', 'AirDrop & QR']],
    list: ['Custom music & branded intro', 'Stanchions + red carpet', 'Lighting rig included', 'Next-day highlight reel'], from: 1095 },
  { key: 'ai', n: '04', name: 'AI Photo Booth', cat: 'digital', catLabel: 'Digital & AI', best: 'Brands · Corporate', tag: 'Trending', fx: 'scan',
    img: '1656450552703-83ea08a43263', blurb: 'Guests transform into art, characters or your brand world — generated live on site.',
    specs: [['Generation', '≈ 8 seconds'], ['Styles', 'Unlimited, on-brand'], ['Output', 'Print + digital'], ['Data', 'Lead capture ready']],
    list: ['Custom-trained style prompts', 'Brand-safe filtering', 'Side-by-side before & after', 'Analytics dashboard'], from: 1495 },
  { key: 'glam', n: '05', name: 'Black & White Glam', cat: 'photo', catLabel: 'Photo booth', best: 'Weddings · Galas', tag: '', fx: 'glam',
    img: '1506863530036-1efeddceb993', blurb: 'Editorial, softly-retouched black-and-white portraits. Magazine-cover worthy.',
    specs: [['Look', 'High-key editorial'], ['Retouch', 'Automatic soft-skin'], ['Prints', '4×6 glossy'], ['Group size', 'Up to 6']],
    list: ['Kardashian-style beauty light', 'Timeless monochrome edit', 'Velvet stanchions', 'Optional colour copy'], from: 895 },
  { key: 'trading', n: '06', name: 'Trading Card Booth', cat: 'photo', catLabel: 'Photo booth', best: 'Brands · Sports events', tag: '', fx: 'holo',
    img: '1500051638674-ff996a0ec29e', blurb: 'Guests become collectible cards with custom stats, logos and stories.',
    specs: [['Card size', '2.5 × 3.5 in'], ['Finish', 'Gloss or holo foil'], ['Data', 'Name, stats, logo'], ['Output', '~180 cards/hr']],
    list: ['Fully custom card design', 'Team & sponsor logos', 'Holographic option', 'Collectible sleeves'], from: 1195 },
  { key: 'digital', n: '07', name: 'Digital Photo Booth', cat: 'digital', catLabel: 'Digital & AI', best: 'Office socials · Launches', tag: '', fx: 'gif',
    img: '1746587224861-521244472226', blurb: 'Instant GIFs, boomerangs & QR sharing — no prints needed.',
    specs: [['Formats', 'Photo, GIF, boomerang'], ['Sharing', 'QR, text, email'], ['Footprint', '4 × 4 ft'], ['Eco', 'Zero paper']],
    list: ['Animated overlays', 'Social-ready sizes', 'Microsite gallery', 'Opt-in lead capture'], from: 595 },
  { key: 'scribble', n: '08', name: 'Scribble Photo Booth', cat: 'digital', catLabel: 'Digital & AI', best: 'Birthdays · Showers', tag: '', fx: 'scribble',
    img: '1551225471-e45c367f3b89', blurb: 'Guests sign and doodle on their photos with a digital stylus before printing.',
    specs: [['Stylus', 'Pressure-sensitive'], ['Colours', '12 inks + stickers'], ['Prints', 'Unlimited'], ['Footprint', '6 × 6 ft']],
    list: ['Hand-drawn messages', 'Digital sticker packs', 'Guest-book friendly', 'Kid-approved'], from: 745 },
  { key: 'roaming', n: '09', name: 'Roaming Event Photography', cat: 'roaming', catLabel: 'Roaming', best: 'Corporate · Weddings', tag: '', fx: 'viewfinder',
    img: '1611550287705-7ff8b459c8eb', blurb: 'A professional photographer on the floor. Edited gallery delivered in 72 hours.',
    specs: [['Coverage', '2–8 hours'], ['Delivery', '72-hr gallery'], ['Edit', 'Colour-graded'], ['Usage', 'Commercial licence']],
    list: ['Candid & staged coverage', 'Speaker & stage shots', 'Same-night social teasers', 'Pairs with any booth'], from: 650 }
];

window.AUDIENCES = {
  weddings: { title: 'Weddings', eyebrow: '01 · For couples', img: '1708569176813-746f00614012', fx: 'glam',
    intro: 'Elegant, unobtrusive and guest-favourite. We match your florals, stationery and colour story — and our attendants are part of your celebration, not in the way of it.',
    picks: ['openair', 'glam', 'roaming'], stats: [['1,100+', 'weddings'], ['4.9★', 'from couples'], ['Free', 'template design']], from: 'Wedding packages from $1,195' },
  corporate: { title: 'Corporate events', eyebrow: '02 · For teams & planners', img: '1768508947825-0a63f7c46a2b', fx: 'scan',
    intro: 'Holiday parties, galas and conferences that feel premium and run on time. Insured, venue-approved, with invoicing and COI paperwork handled for you.',
    picks: ['ai', 'video360', 'digital'], stats: [['$5M', 'liability insured'], ['120+', 'venues approved'], ['24 hr', 'analytics report']], from: 'Corporate packages from $1,195' },
  brand: { title: 'Brand activations', eyebrow: '03 · For marketers', img: '1775902087078-ecee948a7c6a', fx: 'holo',
    intro: 'Turn foot traffic into content and leads. Fully branded experiences, opt-in data capture and a post-event report your CMO will actually read.',
    picks: ['ai', 'trading', 'video360'], stats: [['1,100', 'cards in one day'], ['38%', 'avg. opt-in rate'], ['3×', 'social shares vs. print']], from: 'Activations quoted per brief' },
  party: { title: 'Private parties', eyebrow: '04 · For hosts', img: '1492684223066-81342ee5ff30', fx: 'flash',
    intro: 'Birthdays, milestones, bar & bat mitzvahs and showers. Bring the energy — we bring the lights, props and a host who gets every guest involved.',
    picks: ['roamer', 'scribble', 'video360'], stats: [['3 hrs', 'from $695'], ['100+', 'props per kit'], ['8 sec', 'per print']], from: 'Party packages from $695' }
};

window.FAQS = [
  ['How far in advance should we book?', 'Most couples book 9–14 months out; Saturdays from May to October go first. Corporate events typically book 6–10 weeks ahead. Check your date above — if it’s open, a 25% retainer holds it.'],
  ['How much space does a photo booth need?', 'Open-Air needs about 10 × 10 ft and one standard outlet. The 360 Video Booth needs 12 × 12 ft. The Roamer and Roaming Photography need no space at all.'],
  ['Do you travel outside the GTA?', 'Yes — travel within 50 km of downtown Toronto is included. We regularly cover Niagara, Muskoka, Ottawa and Prince Edward County for a flat travel fee.'],
  ['Can the prints and screens match our wedding or brand?', 'Always. Our in-house designer creates your print template, start screen and overlays from your invitation suite or brand guide — with unlimited revisions.'],
  ['What’s the difference between a photo booth and the Roamer?', 'A booth is a destination guests visit; the Roamer is a handheld booth our host carries to every table and the dance floor. Many clients pair the two.'],
  ['Are you insured and approved by our venue?', 'We carry $5M liability insurance and provide a certificate of insurance on request. We are on the preferred vendor list at 120+ Ontario venues.'],
  ['How do we receive our photos and videos?', 'Guests get theirs instantly by QR or text. You receive a private online gallery the next morning with every photo, GIF and video to download.']
];
