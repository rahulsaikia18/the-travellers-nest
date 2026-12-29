const WHATSAPP_NUMBER = '916003568182';

const WHATSAPP_MESSAGE =
  "Hello The Traveller's Nest! I am interested in staying at your homestay in Dhakuakhana, Lakhimpur, Assam. I would like to know more about availability, room options and pricing. Please share the details.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "The Traveller's Nest, Dhakuakhana, Gandhi Gaon, Lakhimpur, Assam 787055, India"
)}`;

export const SITE_INFO = {
  name: "The Traveller's Nest",
  tagline: 'A Quiet Sanctuary in Upper Assam',
  category: 'Luxury Homestay & Nature Retreat',
  addressLine1: 'Dhakuakhana, Gandhi Gaon',
  addressLine2: 'Lakhimpur, Assam – 787055, India',
  fullAddress: "The Traveller's Nest, Dhakuakhana, Gandhi Gaon, Lakhimpur, Assam – 787055, India",
  email: 'thetravellersnesthelpdesk@gmail.com',
  phoneDisplay: '+91 6003568182',
  phoneHref: 'tel:+916003568182',
  instagramHandle: '@thetravellersnest25',
  instagramUrl: 'https://www.instagram.com/thetravellersnest25',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'experience', label: 'Rooms & Stay', path: '/experience' },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
  { id: 'location', label: 'Location', path: '/location' },
  { id: 'contact', label: 'Enquire', path: '/contact' },
];

export const FAQ_ITEMS = [
  {
    question: "Where is The Traveller's Nest located?",
    answer:
      "The Traveller's Nest is located in Dhakuakhana, Gandhi Gaon, Lakhimpur, Assam – 787055, India, offering a peaceful private stay surrounded by the natural calm of Upper Assam.",
  },
  {
    question: "What kind of stay is The Traveller's Nest in Dhakuakhana?",
    answer:
      "The Traveller's Nest is a luxury boutique homestay and nature retreat in Dhakuakhana, Lakhimpur, Assam, offering private accommodation, calm surroundings, and personal Assamese hospitality.",
  },
  {
    question: "How can I enquire about staying at The Traveller's Nest?",
    answer:
      'All stay enquiries are handled personally via WhatsApp. Click any "Reserve Your Stay" or "Enquire on WhatsApp" button on this website to send us a direct message at +91 6003568182.',
  },
  {
    question: "How can I contact The Traveller's Nest?",
    answer:
      'You can reach us on WhatsApp or phone at +91 6003568182, write to us at thetravellersnesthelpdesk@gmail.com, or connect with us on Instagram at @thetravellersnest25.',
  },
  {
    question: 'How can I get directions to the homestay?',
    answer:
      'You can use the "Get Directions" button in our Location page or section to open Google Maps for Dhakuakhana, Gandhi Gaon, Lakhimpur, Assam – 787055. You may also message us on WhatsApp for local route guidance.',
  },
  {
    question: 'How can I check room availability and pricing?',
    answer:
      'We do not use an automated booking engine. Please message us directly on WhatsApp (+91 6003568182) with your preferred dates, and we will share current availability, room options, and pricing with you.',
  },
];
