export interface ProductItem {
  id: string;
  category: 'SOFA SETS' | 'OFFICE FURNITURE' | 'WARDROBE' | 'DINNING SETS' | 'DOUBLE BEDS';
  title: string;
  image: string;
  alt: string;
}

export interface WorkItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  category: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  tagline: string;
  address: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappUrl: string;
  mapsUrl: string;
  embedMapUrl: string;
}

export const COMPANY_INFO = {
  name: 'Gayatri Furniture',
  salesName: 'Gayatri Sales',
  sinceYear: '1993',
  tagline: "Let's Make your Living Better!",
  subTagline: "Gayatri Furniture and Gayatri Sales Since 1993 – A One Stop Place For Luxury Furniture!",
  bannerTitle: "One Stop Place For Luxury Furniture!",
  bannerSubtitle: "All Types of Luxury Furniture For Your Home Decor.",
  bannerHighlights: [
    "SOFA SETS | DOUBLE BED | WARDROBE",
    "DINING TABLE | OFFICE FURNITURE",
    "AND MANY MORE..."
  ],
  email: 'gayatrifurniturevadodara@gmail.com',
  dealershipTitle: "Well Known Dealers of Kurl-On Mattress in Vadodara, Gujarat",
  dealershipLogo: "/Dealership Logo/Mattress_Of_india_logo_350X120_Px-01_320x.jpg",
  heroImage: "/Gayatri Pics/Interior Works.jpg",
  aboutImage: "/Gayatri Products/About Gayatri Furniture.jpg",
  copyright: "© 2023 Arun Webtech",
  socials: {
    facebook: "#facebook",
    email: "mailto:gayatrifurniturevadodara@gmail.com",
    instagram: "https://instagram.com/gayatriifurniture?igshid=YmMyMTA2M2Y="
  },
  stats: [
    { value: '630K+', label: 'Furniture and Home design' },
    { value: '240K+', label: 'New Interior design theme' },
    { value: '960%', label: 'Happy clients more for this' }
  ],
  aboutParagraphs: [
    "Gayatri Furniture and Gayatri Sales Since 1993 – “A One Stop Place For Luxury Furniture!” with varied experience in the field of design, interiors and Retail. We at Vadodara, Gujarat believe that your home should be your haven, where you dine, work, sleep, dream and live. The brand should inspire you to make a home that reflects your personality and your aesthetics. Your home should be the most comfortable place for you and it is rightly said that the things we love always tell a story and reflect who we are. Our passion for creating and providing furniture options that breathe easy and exude strong aesthetics comes from the gap we saw in the Indian market. It is a daunting task to find a sofa or a piece of furniture that could provide you comfort, beauty and priced fairly all at the same time.",
    "At Vadodara, Gujarat, we take great pride in Design And Hand-Craftsmanship Of Our Products. Our in-house designers create time honed designs. Our designs blend contemporary sensibilities with traditions of excellence in craftsmanship and quality. Our products whether a Sofa Sets, Recliners, Loungers, Couches, Double Bed, Mattresses, Wardrobes/Cupboards, Dressing Table, TV Units, Dining Table, Office Furniture, Study Table and Many More are Made In India to the most exacting standards and designed in styles, so that they bring exceptional beauty to your home.",
    "We are known for the Best Dealer for the Kurl-On Mattress and also Deal in Bulk Orders of Office Furniture."
  ],
  allProductOfferings: [
    "Sofa Sets",
    "Recliners",
    "Loungers",
    "Couches",
    "Double Bed",
    "Mattresses",
    "Wardrobes/Cupboards",
    "Dressing Table",
    "TV Units",
    "Dining Table",
    "Office Furniture",
    "Study Table",
    "And Many More..."
  ]
};

export const BRANCHES: BranchInfo[] = [
  {
    id: 'gayatri-furniture',
    name: 'Gayatri Furniture',
    tagline: 'Flagship Showroom — Kothi Char Rasta',
    address: 'Opp Collector Office, Kothi Char Rasta, Vadodara, Gujarat 390001.',
    phone: '+91 83200 40689',
    phoneRaw: '+918320040689',
    whatsapp: '+91 83200 40689',
    whatsappUrl: 'https://wa.me/918320040689',
    mapsUrl: 'https://www.google.com/maps/place/Gayatri+Furniture/@22.3048279,73.1925906,17z/data=!3m1!4b1!4m5!3m4!1s0x395fcf59a89e7751:0x25dff810d49dcd3!8m2!3d22.3048279!4d73.1947794',
    embedMapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.2911013280404!2d73.19259061478695!3d22.304827885321192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fcf59a89e7751%3A0x25dff810d49dcd3!2sGayatri%20Furniture!5e0!3m2!1sen!2sin!4v1655142990462!5m2!1sen!2sin'
  },
  {
    id: 'gayatri-sales',
    name: 'Gayatri Sales',
    tagline: 'Retail & Mattress Outlet — Harni Warasiya Ring Rd',
    address: 'Guru Aadhar Complex, Opp Kalavati Hospital, Harni Warasiya Ring Rd, Vadodara, Gujarat 390006.',
    phone: '+91 90334 81337',
    phoneRaw: '+919033481337',
    whatsapp: '+91 90334 81337',
    whatsappUrl: 'https://wa.me/919033481337',
    mapsUrl: 'https://www.google.com/maps/place/Gayatri+Sales/@22.3118843,73.2222231,17z/data=!3m1!4b1!4m5!3m4!1s0x395fcf79764e292d:0x496ae0c2c88c488b!8m2!3d22.3118843!4d73.2244118',
    embedMapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.1045794895617!2d73.22222311478697!3d22.31188428531763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fcf79764e292d%3A0x496ae0c2c88c488b!2sGayatri%20Sales!5e0!3m2!1sen!2sin!4v1655143044878!5m2!1sen!2sin'
  }
];

export const PRODUCT_CATEGORIES = [
  'SOFA SETS',
  'OFFICE FURNITURE',
  'WARDROBE',
  'DINNING SETS',
  'DOUBLE BEDS'
] as const;

export const PRODUCTS: ProductItem[] = [
  // SOFA SETS (5 images)
  {
    id: 'sofa-1',
    category: 'SOFA SETS',
    title: 'Sofa Set Furniture',
    image: '/Gayatri Products/Sofa Set Furniture.jpeg',
    alt: 'Sofa Set Furniture'
  },
  {
    id: 'sofa-2',
    category: 'SOFA SETS',
    title: 'Sofa Set',
    image: '/Gayatri Products/Sofa Set.jpeg',
    alt: 'Sofa Set'
  },
  {
    id: 'sofa-3',
    category: 'SOFA SETS',
    title: 'Best Sofa Furniture',
    image: '/Gayatri Products/Best Sofa Furniture.jpeg',
    alt: 'Best Sofa Furniture'
  },
  {
    id: 'sofa-4',
    category: 'SOFA SETS',
    title: 'Best Sofa Design',
    image: '/Gayatri Products/Best Sofa Design.jpeg',
    alt: 'Best Sofa Design'
  },
  {
    id: 'sofa-5',
    category: 'SOFA SETS',
    title: 'Best Sofa Style',
    image: '/Gayatri Products/Best Sofa Style.jpeg',
    alt: 'Best Sofa Style'
  },

  // OFFICE FURNITURE (6 images)
  {
    id: 'office-1',
    category: 'OFFICE FURNITURE',
    title: 'Office Table',
    image: '/Gayatri Products/Office Table Furniture.jpeg',
    alt: 'Office Table'
  },
  {
    id: 'office-2',
    category: 'OFFICE FURNITURE',
    title: 'Conference Table',
    image: '/Gayatri Products/Conference Table.jpg',
    alt: 'Conference Table'
  },
  {
    id: 'office-3',
    category: 'OFFICE FURNITURE',
    title: 'Office Table with Chair',
    image: '/Gayatri Products/Office Table with Chair.jpeg',
    alt: 'Office Table with Chair'
  },
  {
    id: 'office-4',
    category: 'OFFICE FURNITURE',
    title: 'Office Table and Chair',
    image: '/Gayatri Products/Office Table and Chair.jpeg',
    alt: 'Office Table and Chair'
  },
  {
    id: 'office-5',
    category: 'OFFICE FURNITURE',
    title: 'Office Table and Office Chair',
    image: '/Gayatri Products/Office Table and Office Chair.jpeg',
    alt: 'Office Table and Office Chair'
  },
  {
    id: 'office-6',
    category: 'OFFICE FURNITURE',
    title: 'Study Table with Chair',
    image: '/Gayatri Products/Study Table with Chair.jpeg',
    alt: 'Study Table with Chair'
  },

  // WARDROBE (6 images)
  {
    id: 'wardrobe-1',
    category: 'WARDROBE',
    title: 'Best Wardrobe',
    image: '/Gayatri Products/Best Wardrobe.jpeg',
    alt: 'Best Wardrobe'
  },
  {
    id: 'wardrobe-2',
    category: 'WARDROBE',
    title: 'Best Cupboard Furniture',
    image: '/Gayatri Products/Best Cupboard Furniture.jpeg',
    alt: 'Best Cupboard Furniture'
  },
  {
    id: 'wardrobe-3',
    category: 'WARDROBE',
    title: 'Cupboard with Mirror Furniture',
    image: '/Gayatri Products/Cupboard with Mirror Furniture.jpeg',
    alt: 'Cupboard with Mirror Furniture'
  },
  {
    id: 'wardrobe-4',
    category: 'WARDROBE',
    title: 'Best Wardrobe with Mirror',
    image: '/Gayatri Products/Best Wardrobe with Mirror.jpeg',
    alt: 'Best Wardrobe with Mirror'
  },
  {
    id: 'wardrobe-5',
    category: 'WARDROBE',
    title: 'Two and Three Door Cupboard',
    image: '/Gayatri Products/Two and Three Door Cupboard.jpeg',
    alt: 'Two and Three Door Cupboard'
  },
  {
    id: 'wardrobe-6',
    category: 'WARDROBE',
    title: 'Two and Three Door Cupboard without Mirror',
    image: '/Gayatri Products/Two and Three Door Cupboard without Mirror.jpeg',
    alt: 'Two and Three Door Cupboard without Mirror'
  },

  // DINNING SETS (6 images)
  {
    id: 'dining-1',
    category: 'DINNING SETS',
    title: 'Large Dinning Table',
    image: '/Gayatri Products/Large Dinning Table.jpeg',
    alt: 'Large Dinning Table'
  },
  {
    id: 'dining-2',
    category: 'DINNING SETS',
    title: 'Dinning Table Chair',
    image: '/Gayatri Products/Dinning Table Chair.jpeg',
    alt: 'Dinning Table Chair'
  },
  {
    id: 'dining-3',
    category: 'DINNING SETS',
    title: 'Wooden Dinning Table',
    image: '/Gayatri Products/Wooden Dinning Table.jpeg',
    alt: 'Wooden Dinning Table'
  },
  {
    id: 'dining-4',
    category: 'DINNING SETS',
    title: '6 Chair Dinning Table',
    image: '/Gayatri Products/Six Chair Dinning Table.jpeg',
    alt: '6 Chair Dinning Table'
  },
  {
    id: 'dining-5',
    category: 'DINNING SETS',
    title: 'Comfort Dinning Table Chair',
    image: '/Gayatri Products/Comfort Dinning Table Chair.jpeg',
    alt: 'Comfort Dinning Table Chair'
  },
  {
    id: 'dining-6',
    category: 'DINNING SETS',
    title: '4 Chair Dinning Table',
    image: '/Gayatri Products/Four Chair Dinning Table.jpeg',
    alt: '4 Chair Dinning Table'
  },

  // DOUBLE BEDS (6 images)
  {
    id: 'bed-1',
    category: 'DOUBLE BEDS',
    title: 'Double Bed Sets',
    image: '/Gayatri Products/Double Bed Sets.jpg',
    alt: 'Double Bed Sets'
  },
  {
    id: 'bed-2',
    category: 'DOUBLE BEDS',
    title: 'Best Double Beds Design',
    image: '/Gayatri Products/Best Double Beds Design.jpeg',
    alt: 'Best Double Beds Design'
  },
  {
    id: 'bed-3',
    category: 'DOUBLE BEDS',
    title: 'Ready Made Beds Design',
    image: '/Gayatri Products/Ready Made Beds Design.jpeg',
    alt: 'Ready Made Beds Design'
  },
  {
    id: 'bed-4',
    category: 'DOUBLE BEDS',
    title: 'Ready Made Double Beds Design',
    image: '/Gayatri Products/Ready Made Double Beds Design.jpeg',
    alt: 'Ready Made Double Beds Design'
  },
  {
    id: 'bed-5',
    category: 'DOUBLE BEDS',
    title: 'Best Ready Made Double Beds',
    image: '/Gayatri Products/Best Ready Made Double Beds.jpeg',
    alt: 'Best Ready Made Double Beds'
  },
  {
    id: 'bed-6',
    category: 'DOUBLE BEDS',
    title: 'Best ReadyMade Beds',
    image: '/Gayatri Products/Best ReadyMade Beds.jpeg',
    alt: 'Best ReadyMade Beds'
  }
];

export const WORKS: WorkItem[] = [
  {
    id: 'work-1',
    title: 'Hall Interior Works',
    image: '/Gayatri Pics/Hall Interior Works.jpg',
    alt: 'Hall Interior Works',
    category: 'Home Design'
  },
  {
    id: 'work-2',
    title: 'Interior Works',
    image: '/Gayatri Pics/Interior Works.jpg',
    alt: 'Interior Works',
    category: 'Home Design'
  },
  {
    id: 'work-3',
    title: 'Room Interior Works',
    image: '/Gayatri Pics/Room Interior Works.jpg',
    alt: 'Room Interior Works',
    category: 'Home Design'
  },
  {
    id: 'work-4',
    title: 'Home Interior Works',
    image: '/Gayatri Pics/Home Interior Works.jpg',
    alt: 'Home Interior Works',
    category: 'Home Design'
  },
  {
    id: 'work-5',
    title: 'House Interior Works',
    image: '/Gayatri Pics/House Interior Works.jpg',
    alt: 'House Interior Works',
    category: 'Home Design'
  },
  {
    id: 'work-6',
    title: 'Interior Works with Furniture',
    image: '/Gayatri Pics/Interior Works with Furniture.jpg',
    alt: 'Interior Works with Furniture',
    category: 'Home Design'
  }
];
