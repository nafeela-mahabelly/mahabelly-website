// ────────────────────────────────────────────────────────────────
//  Nasrani Sadya: Christmas Feast 2026 (lunch & dinner), details & Razorpay booking link
//  Source: Mahabelly's Nasrani Sadya posters (Dec 2026).
//  Same set-up as Onam 2026: the gold "Book Christmas ’26" buttons lead to
//  the /christmas-2026 booking page, which opens the Razorpay page.
//  After the event, remove the buttons and booking link (as was done for Onam).
// ────────────────────────────────────────────────────────────────

export const CHRISTMAS = {
  year: '2026',
  title: 'Nasrani Christmas Sadya 2026',
  name: 'Nasrani Sadya',
  occasion: 'Christmas Feast at Mahabelly Saket',
  date: '25 December 2026',
  when: '25 Dec 2026 (Lunch & Dinner) · Mahabelly Saket',
  tagline: 'A Christmas feast served on a banana leaf.',
  // Dinner reservations added (slots supplied by Mahabelly, 22 Dec 2026)
  dinnerSlots: 'Dinner slots: 7 pm, 8:15 pm and 9:30 pm',
  strap: 'Christmas, with a very Kerala appetite.',
  price: '₹1,999 per person · taxes extra',
  seats: 'Limited seats',
  // Razorpay payment page supplied by Mahabelly
  bookingUrl: 'https://pages.razorpay.com/pl_UBrezpH7jWbVWJ/view',
  // Banana-leaf artwork from the Nasrani Sadya poster (Events card + booking page backdrop)
  banner: '/festivals/christmas-banner.jpg',
  // "Merry Christmas! Have some more." banner supplied by Mahabelly (shown on the booking page)
  greeting: '/festivals/christmas-greeting.jpg',
}

export const CHRISTMAS_BOOKING = {
  label: 'Mahabelly Saket',
  format: 'Dine-In · Christmas Feast',
  where: 'First Floor, Commons, DLF Avenue Mall, Saket',
}

export interface ChristmasDish {
  name: string
  note?: string
}

export interface ChristmasCourse {
  no: string
  title: string
  groups: { title?: string; dishes: ChristmasDish[] }[]
}

// The menu, exactly as on the poster.
export const CHRISTMAS_MENU: ChristmasCourse[] = [
  {
    no: '01',
    title: 'A Christmas Welcome',
    groups: [{ dishes: [{ name: 'Traditional Plum Cake & Wine' }] }],
  },
  {
    no: '02',
    title: 'Adipoli Touchings',
    groups: [
      {
        dishes: [
          { name: 'Crab Rasam' },
          { name: 'Mutton Cutlet with Sallas', note: 'With tangy onion salad' },
          { name: 'Grilled King Prawns' },
          { name: 'Squid Pepper Fry' },
          { name: 'Kada Mutta Masala', note: 'Quail eggs in a spiced masala' },
          { name: 'Chicken Porichathu' },
        ],
      },
    ],
  },
  {
    no: '03',
    title: 'Bread & Stew',
    groups: [{ dishes: [{ name: 'Mutton Stew', note: 'Served with Borma Bread' }] }],
  },
  {
    no: '04',
    title: 'Kallappam & Classics',
    groups: [
      {
        dishes: [
          { name: 'Fish Paal Curry', note: 'Fish in a coconut milk curry' },
          { name: 'Kuttanadan Duck Roast', note: 'Both served with Kallappam' },
        ],
      },
    ],
  },
  {
    no: '05',
    title: 'The Grand Leaf',
    groups: [
      {
        title: 'Rice & Kappa',
        dishes: [
          { name: 'Kerala Red Rice' },
          { name: 'Kappa Puzhukku', note: 'Mashed tapioca with coconut' },
        ],
      },
      {
        title: 'The Roasts',
        dishes: [{ name: 'Buff Coconut Peralan' }, { name: 'Pork Ularthiyathu' }],
      },
      {
        title: 'All the Little Extras',
        dishes: [
          { name: 'Payar Mezhukkupuratti', note: 'Kerala-style bean stir-fry' },
          { name: 'Ginger & Lemon Pachadi' },
          { name: 'Angamaly Mango Curry', note: 'Tangy raw mango in coconut milk' },
          { name: 'Beetroot Thoran' },
          { name: 'Mango Chammanthi', note: 'Tangy mango chutney' },
          { name: 'Curd Chillies' },
          { name: 'Pappadam' },
          { name: 'Grape & Date Pickle' },
          { name: 'Dried Prawn Chammanthi Podi', note: 'Dried prawn chutney powder' },
        ],
      },
    ],
  },
  {
    no: '06',
    title: 'A Sweet Finish',
    groups: [
      {
        dishes: [
          { name: 'Tender Coconut Payasam' },
          { name: 'Pazhavum Paani', note: 'Banana with sweet palm syrup' },
        ],
      },
    ],
  },
]
