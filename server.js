const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ─── Site-wide data ────────────────────────────────────────────
const site = {
  name: 'RS Builders',
  tagline: 'Honest & Efficient Work',
  phone: '(714) 308-0844',
  phoneRaw: '7143080844',
  email: 'rubensmulovitz@yahoo.com',
  location: 'Costa Mesa, CA',
  serviceArea: 'All of Orange County, CA',
  instagram: 'https://www.instagram.com/rubenthebuilder_/',
  youtube: 'https://www.youtube.com/@rubenthebuilder',
  founded: '1989',
};

const stats = [
  { number: 240, suffix: '+', label: 'Homes Built' },
  { number: 35,  suffix: '+', label: 'Years Licensed' },
  { prefix: '$', number: 75, suffix: 'M+', label: 'In Total Projects' },
  { number: 100, suffix: '%', label: 'Satisfaction Guaranteed' },
];

const services = [
  {
    slug: 'kitchen',
    icon: 'kitchen',
    image: '/images/img_0024.jpg',
    name: 'Kitchen Remodeling',
    tag: 'Design / Build',
    short: 'A kitchen remodel is one of the smartest investments you can make in your Orange County home.',
    description: 'We handle everything from layout and design through full installation — cabinets, countertops, tile, plumbing, and electrical. With RS Builders, clients know exactly what to expect: professionalism, efficiency and exceptional results.',
    features: ['Custom cabinet design & installation', 'Countertop fabrication & installation', 'Tile & flooring work', 'Plumbing & electrical', 'Full design-build service'],
  },
  {
    slug: 'countertop',
    icon: 'countertop',
    image: '/images/img_0356.jpg',
    name: 'Countertop Contractor',
    tag: 'Satisfaction Guaranteed',
    short: 'Certified by the industry\'s top stone suppliers — fabricating and installing the finest surfaces.',
    description: 'We fabricate and install countertops in granite, marble, quartz, limestone, and all major solid surface brands for kitchens, bathrooms, and beyond. Our experience and certification with top-tier brands means unmatched quality every time.',
    features: ['Natural stone: granite, marble, limestone', 'Engineered quartz surfaces', 'Caesarstone, Cambria, Silestone', 'Custom fabrication in our shop', 'Professional installation included'],
  },
  {
    slug: 'bathroom',
    icon: 'bathroom',
    image: '/images/img_0688.jpg',
    name: 'Bathroom Remodeling',
    tag: 'Always Available',
    short: 'Transform your bathroom into the retreat it should be — one point of contact, zero headaches.',
    description: 'We handle every element of the renovation: tubs, showers, vanities, plumbing, electrical, tile work and countertop fabrication. You can count on us to be professional, timely, efficient and make sure you\'re satisfied every step of the way.',
    features: ['Tub & shower installation', 'Vanity & cabinet upgrades', 'Tile work & flooring', 'Plumbing & electrical', 'Countertop fabrication'],
  },
  {
    slug: 'outdoor',
    icon: 'outdoor',
    image: '/images/img_0308.jpg',
    name: 'Outdoor Entertainment',
    tag: 'Extend Your Living Space',
    short: 'We have the experience to tackle just about every type of outdoor job that comes our way.',
    description: 'Southern California\'s weather deserves a backyard that matches. We design and build outdoor kitchens, pizza ovens, fire features, and full entertainment areas. With RS Builders, clients know exactly what to expect — professionalism, efficiency and exceptional results.',
    features: ['Outdoor kitchens & BBQ islands', 'Wood-fired pizza ovens', 'Fire pits & fireplaces', 'Stone & tile patios', 'Custom outdoor countertops'],
  },
  {
    slug: 'pantry',
    icon: 'pantry',
    image: '/images/img_0313.jpg',
    name: 'Custom Pantries',
    tag: 'Tailored to Your Needs',
    short: 'Organization meets craftsmanship — maximizing every inch with built-ins that look as good as they function.',
    description: 'Our custom pantry solutions are designed around your lifestyle and budget. We design, fabricate, and install walk-in pantries with custom shelving, cabinetry, and countertop surfaces that feel luxury without the price tag.',
    features: ['Walk-in pantry design & build', 'Custom shelving & cabinetry', 'Integrated countertop surfaces', 'Lighting design', 'Full installation included'],
  },
  {
    slug: 'additions',
    icon: 'additions',
    image: '/images/img_0474.jpg',
    name: 'Home Additions & Expansions',
    tag: 'Expand Your Space',
    short: 'Need more room without moving? We handle full home additions from 2nd story add-ons to room expansions.',
    description: 'We have the experience and skills necessary to tackle just about every type of addition that comes our way. From 2nd story add-ons to door and window installations — we complete projects efficiently and on schedule, and go above and beyond to form lasting relationships.',
    features: ['2nd story additions', 'Room additions & expansions', 'Door & window installations', 'Structural modifications', 'Commercial & residential projects'],
  },
  {
    slug: 'accessories',
    icon: 'accessories',
    image: '/images/blueprinting.jpg',
    name: 'Special Accessories & Detail Work',
    tag: 'Committed to the Details',
    short: 'RS Builders is committed to getting the job done, especially when it comes to details.',
    description: 'You can count on us to be professional, timely, efficient and make sure you\'re satisfied every step of the way. Great service begins and ends with experienced and friendly professionals, which is why we put so much consideration into selecting only the best to join our team.',
    features: ['Finish carpentry & trim work', 'Custom built-ins & shelving', 'Specialty tile & stone accents', 'Hardware & fixture upgrades', 'Commercial & residential detail work'],
  },
];

const testimonials = [
  {
    name: 'Danny Lo',
    location: 'Orange County Homeowner',
    initial: 'D',
    quote: 'We can\'t say enough about Ruben and his guys. Not only do we recommend, but recognize that we will never have to use anyone else.',
    featured: true,
  },
  {
    name: 'David W.',
    location: 'Los Angeles, CA',
    initial: 'D',
    quote: 'BEST CONTRACTOR IN LOS ANGELES!! Does amazing work on budget and on time — 3 things most contractors are terrible at. I have used them for years. Everything from 2nd story add-ons, new kitchens to simple door and window installations. You will be extremely happy if you use them!',
    featured: false,
  },
  {
    name: 'Greg R.',
    location: 'Costa Mesa, CA',
    initial: 'G',
    quote: 'They do some of the best stone fabricating that you will ever find — and they offer some of the most competitive pricing in the industry.',
    featured: false,
  },
  {
    name: 'Bob S.',
    location: 'Orange County, CA',
    initial: 'B',
    quote: 'The process was fluid and professional from start to finish. Communication was excellent throughout our entire remodel. Highly recommend.',
    featured: false,
  },
];

const certifications = ['Caesarstone', 'Cambria', 'Silestone', 'Zodiaq', 'Qortstone'];
const materials = ['Granite', 'Marble', 'Limestone', 'Quartz', 'Natural Stone', 'Solid Surface'];

const galleryItems = [
  { category: 'kitchen',    label: 'Kitchen Remodel', project: 'Costa Mesa Full Kitchen Renovation',   image: '/images/gallery/gallery_01.jpg' },
  { category: 'countertop', label: 'Countertops',     project: 'Quartz Waterfall Island',              image: '/images/img_0356.jpg' },
  { category: 'bathroom',   label: 'Bathroom',        project: 'Master Bath Overhaul',                 image: '/images/img_0688.jpg' },
  { category: 'outdoor',    label: 'Outdoor',         project: 'Pizza Oven & BBQ Island',              image: '/images/img_0308.jpg' },
  { category: 'kitchen',    label: 'Kitchen Remodel', project: 'Newport Beach Open Kitchen',           image: '/images/img_0024.jpg' },
  { category: 'pantry',     label: 'Custom Pantry',   project: 'Walk-In Pantry with Built-Ins',        image: '/images/img_0313.jpg' },
  { category: 'countertop', label: 'Countertops',     project: 'Granite Kitchen Surfaces',             image: '/images/gallery/gallery_02.jpg' },
  { category: 'additions',  label: 'Home Addition',   project: '2nd Story Master Suite Addition',      image: '/images/img_0474.jpg' },
  { category: 'bathroom',   label: 'Bathroom',        project: 'Guest Bath Tile & Vanity',             image: '/images/gallery/gallery_03.jpg' },
  { category: 'kitchen',    label: 'Kitchen Remodel', project: 'Irvine Contemporary Kitchen',          image: '/images/gallery/gallery_04.jpg' },
  { category: 'outdoor',    label: 'Outdoor',         project: 'Outdoor Kitchen & Fire Pit',           image: '/images/img_0474.jpg' },
  { category: 'countertop', label: 'Countertops',     project: 'Marble Bathroom Vanity Tops',          image: '/images/gallery/gallery_01.jpg' },
  { category: 'bathroom',   label: 'Bathroom',        project: 'Shower Tile & Glass Enclosure',        image: '/images/img_0356.jpg' },
  { category: 'pantry',     label: 'Custom Pantry',   project: "Butler's Pantry with Stone Counter",   image: '/images/img_0024.jpg' },
  { category: 'kitchen',    label: 'Kitchen Remodel', project: 'Huntington Beach Kitchen Build',       image: '/images/gallery/gallery_02.jpg' },
  { category: 'accessories',label: 'Detail Work',     project: 'Custom Built-In Shelving Unit',        image: '/images/blueprinting.jpg' },
  { category: 'outdoor',    label: 'Outdoor',         project: 'Patio Stone & Tile Entertainment Area',image: '/images/img_0313.jpg' },
  { category: 'additions',  label: 'Home Addition',   project: 'New Doors & Window Installations',     image: '/images/img_0308.jpg' },
];

// ─── Routes ────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.render('index', {
    page: 'home',
    title: 'RS Builders | Premium Construction — Costa Mesa, CA',
    site, stats,
    featuredServices: services.slice(0, 3),
    featuredTestimonial: testimonials[0],
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    page: 'about',
    title: 'About | RS Builders — Honest & Efficient Work Since 1989',
    site, stats, certifications, materials,
  });
});

app.get('/services', (req, res) => {
  res.render('services', {
    page: 'services',
    title: 'Services | RS Builders — Professional Construction Services',
    site, services, certifications, materials,
  });
});

app.get('/gallery', (req, res) => {
  res.render('gallery', {
    page: 'gallery',
    title: 'Gallery | RS Builders — Our Work Speaks for Itself',
    site, galleryItems,
  });
});

app.get('/testimonials', (req, res) => {
  res.render('testimonials', {
    page: 'testimonials',
    title: 'Reviews | RS Builders — What Our Clients Say',
    site, testimonials, stats,
  });
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    page: 'contact',
    title: 'Contact | RS Builders — Get a Free Quote Today',
    site, services,
    success: false,
    error: false,
  });
});

app.post('/contact', (req, res) => {
  const { firstName, lastName, email, phone, service, message } = req.body;
  console.log('📬 New inquiry:', { firstName, lastName, email, phone, service, message });
  // To send real emails: configure nodemailer here with your SMTP credentials
  res.render('contact', {
    page: 'contact',
    title: 'Contact | RS Builders — Get a Free Quote Today',
    site, services,
    success: true,
    error: false,
  });
});

app.listen(PORT, () => {
  console.log(`✅  RS Builders running at http://localhost:${PORT}`);
});
