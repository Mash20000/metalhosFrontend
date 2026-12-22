// ONE place for business details. Edit here and the whole website updates.

const env = import.meta.env;

export const SITE = {
  name: 'Maisha Power Guidance and Counselling Center',
  shortName: 'Maisha Power',
  tagline: 'Counselling · Mentorship · Mental Wellness',
  location: 'Masters Plaza, 1st Floor, Room A136, Nakuru',
  email: 'maishapower95@gmail.com',

  phones: [
    { display: '0708253984', tel: '+254708253984', whatsapp: '254708253984' },
    { display: '0754490242', tel: '+254754490242', whatsapp: '254754490242' },
  ],
  // Orders and the floating WhatsApp button go to this number (international format, no "+").
  whatsappNumber: env.VITE_WHATSAPP_NUMBER || '254708253984',

  // Drop your files into frontend/public/images/ with these names, or change the paths.
  logo: { src: '/images/logo.png' },
  hero: { src: '/images/hero.jpg', alt: 'A counsellor offering support to a client' },

  social: [
    // Replace '#' with the real page URLs when ready; entries with '#' are shown as "coming soon".
    { name: 'Facebook', url: '#', icon: 'facebook' },
    { name: 'Instagram', url: '#', icon: 'instagram' },
    { name: 'X (Twitter)', url: '#', icon: 'twitter' },
    { name: 'YouTube', url: '#', icon: 'youtube' },
  ],

  // Verify these before launch.
  emergency: {
    numbers: [
      { label: 'Emergency services (Kenya)', value: '999 or 112' },
      { label: 'Kenya Red Cross free counselling line', value: '1199' },
    ],
  },

  deliveryLocations: ['Churches', 'Schools', 'Organisations', 'Workplaces', 'Other agreed locations'],
};

export const ORDER_STATUSES = ['Pending Confirmation', 'Confirmed', 'Scheduled', 'Completed', 'Cancelled'];
export const COUNSELLING_TYPES = ['Individual', 'Family', 'Group', 'Institutional'];
export const LOCATIONS = ['At the center', 'School', 'Church', 'Workplace', 'Organization', 'Other'];
export const INSTITUTION_TYPES = ['School', 'Church', 'Workplace', 'Organization', 'Community group', 'Other'];
