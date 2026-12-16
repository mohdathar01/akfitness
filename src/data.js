export const GYM = {
  name: 'Azad Khan Fitness',
  established: 2014,
  phones: ['8851264262', '9990480586'],
  whatsapp: '918851264262',
  email: 'azadkhan.480586@gmail.com',
  address: [
    'Old Delhi Road, Near Nayara Petrol Pump',
    'Abdul Kalam Nagar, Garh Mukteshwar',
    'Dist. Hapur – 245205',
  ],
  // Exact gym pin (28°47'17.3"N 78°04'27.2"E)
  geo: { lat: 28.788139, lng: 78.074222 },
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1716.8430416406825!2d78.07295783702428!3d28.788206539839997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDQ3JzE3LjMiTiA3OMKwMDQnMjcuMiJF!5e0!3m2!1sen!2sin!4v1797413504699!5m2!1sen!2sin',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=28.788139,78.074222',
  instagram: 'https://www.instagram.com/azadkhan.480586',
  facebook: 'https://www.facebook.com/share/197LkcU5a1/',
  handle: '@azadkhan.480586',
  timings: [
    { label: 'Morning', time: '5:00 AM – 12:00 PM' },
    { label: 'Evening', time: '4:00 PM – 10:00 PM' },
  ],
}

export const TRAINER = {
  name: 'Azad Khan',
  role: 'Founder & Head Coach',
  experience: 15,
}

export const waLink = (msg) =>
  `https://wa.me/${GYM.whatsapp}?text=${encodeURIComponent(msg)}`

export const NAV = [
  { label: 'About', to: '/about' },
  { label: 'Trainer', to: '/trainer' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Membership', to: '/membership' },
  { label: 'Timings', to: '/timings' },
  { label: 'Contact', to: '/contact' },
]
