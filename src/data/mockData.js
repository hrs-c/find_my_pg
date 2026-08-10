// Ahmedabad Verified PG Properties Data for FindMyPG Application

export const MOCK_PGS = [
  {
    id: 'pg-amd-101',
    name: 'Shreeji Luxury PG for Men',
    tagline: 'Modern Student PG near HL College & Gujarat University',
    city: 'Ahmedabad',
    area: 'Navrangpura',
    address: 'Opp. HL College Commerce Road, Navrangpura, Ahmedabad - 380009',
    gender: 'Boys',
    price: 7500,
    deposit: 12000,
    rating: 4.8,
    reviewsCount: 34,
    isVerified: true,
    isFeatured: true,
    availableBeds: 4,
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c5163?auto=format&fit=crop&w=800&q=80'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    amenities: [
      'Free High-Speed Wi-Fi',
      'Air Conditioner (AC)',
      '3 Times Delicious Food',
      'Daily Room Cleaning',
      '24x7 Hot Water (Geyser)',
      'CCTV Security & Biometric',
      'Power Backup (Inverter/DG)'
    ],
    roomTypes: [
      { type: 'Single Sharing', price: 12000, available: 1 },
      { type: 'Double Sharing', price: 8500, available: 2 },
      { type: 'Triple Sharing', price: 7500, available: 1 }
    ],
    owner: {
      id: 'owner-1',
      name: 'Rajesh Patel',
      phone: '+91 98250 12345',
      email: 'rajesh.patel@findmypg.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    description: 'Shreeji Luxury PG offers prime accommodation in Navrangpura, Ahmedabad. Ideal for students of HL Commerce, St. Xaviers, and Gujarat University with Kathiyawadi & Gujarati nutritious meals, high-speed Wi-Fi, and 24/7 security.'
  },
  {
    id: 'pg-amd-102',
    name: 'Royal Palms Girls PG',
    tagline: 'Safe, Homely & High-Security Women PG in Bodakdev',
    city: 'Ahmedabad',
    area: 'Bodakdev',
    address: 'Near Judges Bungalow Road, Bodakdev, Ahmedabad - 380054',
    gender: 'Girls',
    price: 8800,
    deposit: 15000,
    rating: 4.9,
    reviewsCount: 29,
    isVerified: true,
    isFeatured: true,
    availableBeds: 3,
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    amenities: [
      'Free High-Speed Wi-Fi',
      'Air Conditioner (AC)',
      '3 Times Delicious Food',
      'Daily Room Cleaning',
      'Washing Machine & Laundry',
      'Attached Bathroom',
      'CCTV Security & Biometric'
    ],
    roomTypes: [
      { type: 'Single Sharing', price: 14500, available: 1 },
      { type: 'Double Sharing', price: 8800, available: 2 }
    ],
    owner: {
      id: 'owner-2',
      name: 'Sunita Shah',
      phone: '+91 98980 54321',
      email: 'sunita.shah@findmypg.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    description: 'Royal Palms Girls PG is designed exclusively for female students and working professionals in Bodakdev. Biometric access, 24/7 warden, RO drinking water, and homemade food.'
  },
  {
    id: 'pg-amd-103',
    name: 'Sahjanand Premium Co-Living',
    tagline: 'Techie Friendly Unisex PG near ISKCON SG Highway',
    city: 'Ahmedabad',
    area: 'Satellite',
    address: 'Near Star Bazaar, Satellite Road, Ahmedabad - 380015',
    gender: 'Unisex',
    price: 8000,
    deposit: 14000,
    rating: 4.7,
    reviewsCount: 22,
    isVerified: true,
    isFeatured: true,
    availableBeds: 5,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'Free High-Speed Wi-Fi',
      'Air Conditioner (AC)',
      'Power Backup (Inverter/DG)',
      'Daily Room Cleaning',
      'Gym & Sports Area',
      'Refrigerator & Microwave'
    ],
    roomTypes: [
      { type: 'Double Sharing', price: 9000, available: 3 },
      { type: 'Triple Sharing', price: 8000, available: 2 }
    ],
    owner: {
      id: 'owner-3',
      name: 'Vikram Joshi',
      phone: '+91 97110 55443',
      email: 'vikram.j@findmypg.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    description: 'Sahjanand Co-Living offers premium rooms for software engineers and corporate employees in Satellite/SG Highway with study desks, gaming area, and high-speed fibre Wi-Fi.'
  },
  {
    id: 'pg-amd-104',
    name: 'Vraj Bhumi Gents PG',
    tagline: 'Budget Friendly PG near IIM Ahmedabad & Vastrapur Lake',
    city: 'Ahmedabad',
    area: 'Vastrapur',
    address: 'Near Vastrapur Lake, Vastrapur, Ahmedabad - 380015',
    gender: 'Boys',
    price: 6800,
    deposit: 10000,
    rating: 4.6,
    reviewsCount: 18,
    isVerified: true,
    isFeatured: false,
    availableBeds: 6,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'Free High-Speed Wi-Fi',
      '3 Times Delicious Food',
      'Daily Room Cleaning',
      '24x7 Hot Water (Geyser)'
    ],
    roomTypes: [
      { type: 'Double Sharing', price: 7800, available: 2 },
      { type: 'Triple Sharing', price: 6800, available: 4 }
    ],
    owner: {
      id: 'owner-1',
      name: 'Rajesh Patel',
      phone: '+91 98250 12345',
      email: 'rajesh.patel@findmypg.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    description: 'Vraj Bhumi PG is walking distance from IIM Ahmedabad and Vastrapur Lake. Authentic Kathiyawadi Gujarati food served 3 times daily.'
  },
  {
    id: 'pg-amd-105',
    name: 'Gokul Residency Girls PG',
    tagline: 'Executive Womens Accommodation in Prahlad Nagar',
    city: 'Ahmedabad',
    area: 'Prahlad Nagar',
    address: 'Corporate Road, Prahlad Nagar, Ahmedabad - 380015',
    gender: 'Girls',
    price: 9500,
    deposit: 16000,
    rating: 4.8,
    reviewsCount: 25,
    isVerified: true,
    isFeatured: false,
    availableBeds: 2,
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: [
      'Free High-Speed Wi-Fi',
      'Air Conditioner (AC)',
      '3 Times Delicious Food',
      'CCTV Security & Biometric',
      'Washing Machine & Laundry'
    ],
    roomTypes: [
      { type: 'Single Sharing', price: 15000, available: 1 },
      { type: 'Double Sharing', price: 9500, available: 1 }
    ],
    owner: {
      id: 'owner-2',
      name: 'Sunita Shah',
      phone: '+91 98980 54321',
      email: 'sunita.shah@findmypg.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    description: 'Gokul Residency offers luxury rooms for corporate working women on Corporate Road, Prahlad Nagar with full AC, security guards, and daily housekeeping.'
  }
];

export const MOCK_USERS = [
  {
    id: 'user-001',
    name: 'Prayag Gohil',
    email: 'prayag.gohil@example.com',
    role: 'USER',
    phone: '+91 99887 76655',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    joinedDate: '2026-01-10',
    status: 'Active'
  },
  {
    id: 'user-002',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    role: 'USER',
    phone: '+91 98765 11223',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    joinedDate: '2026-02-14',
    status: 'Active'
  },
  {
    id: 'user-003',
    name: 'Ananya Verma',
    email: 'ananya.v@example.com',
    role: 'USER',
    phone: '+91 97654 33221',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    joinedDate: '2026-03-01',
    status: 'Active'
  },
  {
    id: 'owner-001',
    name: 'Rajesh Patel',
    email: 'rajesh.patel@findmypg.com',
    role: 'OWNER',
    phone: '+91 98250 12345',
    propertiesCount: 2,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    joinedDate: '2026-01-05',
    status: 'Verified'
  },
  {
    id: 'owner-002',
    name: 'Sunita Shah',
    email: 'sunita.shah@findmypg.com',
    role: 'OWNER',
    phone: '+91 98980 54321',
    propertiesCount: 2,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    joinedDate: '2026-01-12',
    status: 'Verified'
  },
  {
    id: 'owner-003',
    name: 'Vikram Joshi',
    email: 'vikram.j@findmypg.com',
    role: 'OWNER',
    phone: '+91 97110 55443',
    propertiesCount: 1,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    joinedDate: '2026-02-01',
    status: 'Verified'
  },
  {
    id: 'admin-001',
    name: 'System Admin',
    email: 'admin@findmypg.com',
    role: 'ADMIN',
    phone: '+91 99999 00000',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    joinedDate: '2026-01-01',
    status: 'Active'
  }
];

export const MOCK_BOOKINGS = [
  {
    id: 'BK-9901',
    pgId: 'pg-amd-101',
    pgName: 'Shreeji Luxury PG for Men',
    location: 'Navrangpura, Ahmedabad',
    userName: 'Prayag Gohil',
    userEmail: 'prayag.gohil@example.com',
    roomType: 'Double Sharing',
    monthlyRent: 8500,
    deposit: 12000,
    moveInDate: '2026-08-15',
    status: 'Approved',
    bookingDate: '2026-08-01',
    paymentStatus: 'Paid'
  }
];

export const MOCK_REVIEWS = [
  {
    id: 'rev-1',
    pgId: 'pg-amd-101',
    pgName: 'Shreeji Luxury PG for Men',
    userName: 'Karan Patel',
    userAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2026-07-20',
    comment: 'Best PG in Navrangpura near HL College! Food taste is authentic Gujarati and Kathiyawadi. High speed Wi-Fi is great.'
  }
];

export const MOCK_PAYMENTS = [
  {
    id: 'PAY-8801',
    bookingId: 'BK-9901',
    pgName: 'Shreeji Luxury PG for Men',
    amount: 20500,
    type: 'Rent + Security Deposit',
    date: '2026-08-01',
    method: 'UPI / GPay',
    status: 'Success',
    invoiceUrl: '#'
  }
];

export const MOCK_CONTACT_MESSAGES = [
  {
    id: 'MSG-301',
    name: 'Harshil Mehta',
    email: 'harshil@example.com',
    phone: '+91 98989 12345',
    subject: 'Inquiry regarding PG Listing in Satellite Ahmedabad',
    message: 'Hello, I want to list my 20 bed PG property in Satellite Ahmedabad.',
    date: '2026-08-05',
    status: 'Unread'
  }
];

export const MOCK_ANALYTICS = {
  totalListings: 5,
  totalBookings: 24,
  totalUsers: 140,
  monthlyRevenue: 185000,
  occupancyRate: 92,
  monthlyGrowth: [
    { month: 'Jan', revenue: 90000, bookings: 10 },
    { month: 'Feb', revenue: 115000, bookings: 12 },
    { month: 'Mar', revenue: 130000, bookings: 15 },
    { month: 'Apr', revenue: 145000, bookings: 18 },
    { month: 'May', revenue: 160000, bookings: 20 },
    { month: 'Jun', revenue: 175000, bookings: 22 },
    { month: 'Jul', revenue: 185000, bookings: 24 }
  ]
};
