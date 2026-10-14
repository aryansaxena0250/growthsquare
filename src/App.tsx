/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  BookOpen,
  Utensils,
  Dumbbell,
  Coffee,
  FileText,
  Calendar,
  MapPin,
  Phone,
  MessageCircle,
  Download,
  Star,
  CheckCircle2,
  AlertCircle,
  Calculator,
  ChevronRight,
  Filter,
  Bookmark,
  BookmarkCheck,
  Compass,
  Clock,
  User,
  Share2,
  X,
  Eye,
  Sparkles,
  ShieldCheck,
  Menu,
  GraduationCap,
  Sparkle,
  Award,
  ThumbsUp,
  SlidersHorizontal,
  ChevronDown,
  Info,
  Shirt,
  Lock,
  Unlock,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  KeyRound,
  MessageSquareText,
  Users,
  Send,
  HelpCircle,
  Building2,
  PenTool,
  ClipboardList,
  UserPlus,
  Shield,
  UserCheck,
  RefreshCw,
  Layers,
  ShoppingBag,
  Tag
} from 'lucide-react';

// --- Types ---
type ViewType = 'Home' | 'FirstYearGuide' | 'LocalFinder' | 'Marketplace' | 'SeniorConnect' | 'AdminDashboard';
type GuideTab = 'survival' | 'study';
type BusinessCategory = 'all' | 'tiffin' | 'gym' | 'hangout' | 'laundry' | 'hostel' | 'stationery';
export type UserRole = 'superadmin' | 'mentor' | null;

export interface MarketplaceItem {
  id: string;
  title: string;
  category: 'drafters' | 'books' | 'cycle' | 'electronics' | 'hostel_gear' | 'other';
  price: number;
  priceDisplay: string;
  condition: 'Like New' | 'Good' | 'Fair';
  sellerName: string;
  sellerContact: string;
  sellerYear: string;
  location: string;
  description: string;
  postedDate: string;
  status: 'Available' | 'Sold';
}

export interface StudentProfile {
  name: string;
  year: string;
  branch: string;
  hometown: string;
  mobile?: string;
  registeredAt?: string;
}

export interface StudentVisitorLog {
  id: string;
  name: string;
  year: string;
  branch: string;
  hometown: string;
  mobile?: string;
  timestamp: string;
  device?: string;
}

export interface AuthorizedSenior {
  id: string;
  name: string;
  year: string;
  branch: string;
  username: string;
  passwordHash: string;
  createdAt: string;
  status: 'Active' | 'Suspended';
}

export interface CommunityQuestion {
  id: string;
  studentName: string;
  questionText: string;
  answerText: string | null;
  timestamp?: string;
  category?: string;
  likes?: number;
}

interface Business {
  id: string;
  name: string;
  category: 'tiffin' | 'gym' | 'hangout' | 'laundry' | 'hostel' | 'stationery';
  location: string;
  distance: string;
  priceMonthly: number;
  priceDisplay: string;
  pricePerPiece?: string;
  isVeg: boolean;
  hasJain: boolean;
  rating: number;
  reviewCount: number;
  phone: string;
  whatsapp: string;
  description: string;
  features: string[];
  timing: string;
  imageAlt: string;
  serviceTags?: string[];
}

interface StudyMaterial {
  id: string;
  title: string;
  subject: string;
  semester: number;
  type: 'Lecture Notes' | 'Handwritten Notes' | 'Question Paper (PYQ)' | 'Lab Manual';
  year?: string;
  contributor: string;
  fileSize: string;
  pages: number;
  downloads: number;
  rating: number;
  topics: string[];
}

interface CampusEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  category: 'Academic' | 'Cultural' | 'Sports' | 'Tech';
  organizer: string;
  rsvps: number;
  description: string;
}

interface Recommendation {
  id: string;
  title: string;
  category: string;
  location: string;
  tip: string;
  author: string;
  year: string;
  upvotes: number;
}

// --- Mock Data ---
const MOCK_BUSINESSES: Business[] = [
  {
    id: 'biz-1',
    name: 'Maa Annapurna Tiffin Rasoi',
    category: 'tiffin',
    location: 'Near College Gate 2, Vidisha',
    distance: '250m from Campus',
    priceMonthly: 2100,
    priceDisplay: '₹2,100/mo',
    isVeg: true,
    hasJain: true,
    rating: 4.8,
    reviewCount: 142,
    phone: '+91 98260 12345',
    whatsapp: '919826012345',
    description: 'Home-style pure vegetarian thali with 4 rotis (deshi ghee), dal tadka, seasonal sabzi, rice, and fresh salad. Free delivery to boys & girls hostel gate.',
    features: ['Sunday Sweet (Gulab Jamun)', 'Daily Changing Menu', 'Mess Lunch Box Delivery', 'No Onion-Garlic option'],
    timing: 'Lunch: 11:30 AM – 2:30 PM | Dinner: 7:30 PM – 10:00 PM',
    imageAlt: 'Fresh stainless steel tiffin with hot rotis and dal'
  },
  {
    id: 'biz-2',
    name: 'Shree Krishna Bhojnalaya & Tiffin',
    category: 'tiffin',
    location: 'Station Road, Behind Vidisha Poly.',
    distance: '650m from Campus',
    priceMonthly: 1950,
    priceDisplay: '₹1,950/mo',
    isVeg: true,
    hasJain: false,
    rating: 4.6,
    reviewCount: 98,
    phone: '+91 94254 78910',
    whatsapp: '919425478910',
    description: 'Budget-friendly student mess popular for unlimited dal & rice on dine-in. Very consistent taste with monthly coupon cards.',
    features: ['Lowest Monthly Rate', 'Punctual Delivery', 'Unlimited Rice & Dal inside mess', 'Evening Raita included'],
    timing: '12:00 PM – 3:00 PM | 8:00 PM – 10:30 PM',
    imageAlt: 'North Indian student thali setup'
  },
  {
    id: 'biz-3',
    name: 'Sai Sagar Executive Meals',
    category: 'tiffin',
    location: 'Vivekanand Nagar, Vidisha',
    distance: '900m from Campus',
    priceMonthly: 2500,
    priceDisplay: '₹2,500/mo',
    isVeg: true,
    hasJain: true,
    rating: 4.9,
    reviewCount: 86,
    phone: '+91 98930 45678',
    whatsapp: '919893045678',
    description: 'Premium stainless steel thermal tiffin. Uses MP Sharbati wheat flour, homemade spices, and packaged curd cups.',
    features: ['Thermal Insulated Bag', 'Extra Paneer Dish on Wednesday', 'Poha/Upma Breakfast Add-on', 'Diet Plan Available'],
    timing: '11:00 AM – 2:00 PM | 7:00 PM – 9:30 PM',
    imageAlt: 'Premium insulated student tiffin'
  },
  {
    id: 'biz-4',
    name: 'Iron Temple Fitness & Gym',
    category: 'gym',
    location: 'Near Durga Temple, Vidisha',
    distance: '400m from Campus',
    priceMonthly: 800,
    priceDisplay: '₹800/mo (Student pass)',
    isVeg: false,
    hasJain: false,
    rating: 4.7,
    reviewCount: 115,
    phone: '+91 91790 33445',
    whatsapp: '919179033445',
    description: 'Well-equipped gym with dedicated squat racks, Olympic bars, and cardio treadmills. Special batch for first-year college students.',
    features: ['Student Discount Card', 'Certified Coach on Floor', 'Shower & Locker Facility', 'Open Sundays 6 AM – 11 AM'],
    timing: 'Morning: 5:30 AM – 10:30 AM | Evening: 4:30 PM – 9:30 PM',
    imageAlt: 'Clean modern gym weight room'
  },
  {
    id: 'biz-5',
    name: 'PowerHouse Fitness Arena',
    category: 'gym',
    location: 'Civil Lines Road, Vidisha',
    distance: '1.1 km from Campus',
    priceMonthly: 1200,
    priceDisplay: '₹1,200/mo',
    isVeg: false,
    hasJain: false,
    rating: 4.8,
    reviewCount: 74,
    phone: '+91 97550 88990',
    whatsapp: '919755088990',
    description: 'Air-conditioned modern gym with cross-fit rig, calisthenics pull-up bar, and protein shake bar inside.',
    features: ['Central AC', 'Crossfit Section', 'Diet Consultation Free', 'Steam Bath (Weekly)'],
    timing: '6:00 AM – 10:00 AM | 5:00 PM – 10:00 PM',
    imageAlt: 'Modern gym interior with barbell rack'
  },
  {
    id: 'biz-6',
    name: 'Chacha Kulhad Chai & Maggi Point',
    category: 'hangout',
    location: 'Banyan Tree Corner, Gate 2',
    distance: '100m from Main Gate',
    priceMonthly: 0,
    priceDisplay: '₹15 – ₹60 per item',
    isVeg: true,
    hasJain: true,
    rating: 4.9,
    reviewCount: 320,
    phone: '+91 99260 55443',
    whatsapp: '919926055443',
    description: 'The legendary hub of college discussions, exam post-mortems, and evening ginger chai. Fresh bun muska and butter cheese Maggi.',
    features: ['Adrak Elaichi Kulhad Chai', 'Cheesy Double Masala Maggi', 'Fast Wi-Fi Spot nearby', 'Open till 11:30 PM'],
    timing: '7:00 AM – 11:30 PM Everyday',
    imageAlt: 'Earthen clay kulhad tea cups'
  },
  {
    id: 'biz-7',
    name: 'Sharma Tea Stall & Evening Bites',
    category: 'hangout',
    location: 'Opposite Hostel Block B Road',
    distance: '300m from Hostels',
    priceMonthly: 0,
    priceDisplay: '₹20 – ₹80 per item',
    isVeg: true,
    hasJain: false,
    rating: 4.5,
    reviewCount: 160,
    phone: '+91 98270 66778',
    whatsapp: '919827066778',
    description: 'Famous for piping hot samosas at 4:30 PM and strong filter coffee during mid-semester revision week.',
    features: ['Fresh 4 PM Samosa Batch', 'Cold Coffee with Ice Cream', 'Outdoor Seating Benches', 'Phone Charging Sockets'],
    timing: '6:30 AM – 10:30 PM',
    imageAlt: 'Indian street tea stall'
  },
  {
    id: 'biz-8',
    name: 'Chhotu Iron & Steam Press Stall',
    category: 'laundry',
    location: 'Outside Boys & Girls Hostel Gate 1, Campus Road',
    distance: '50m from Hostel 1 Gate',
    priceMonthly: 300,
    priceDisplay: '₹5/piece · ₹300/mo (Unlimited Shirts/Pants)',
    pricePerPiece: '₹5 per shirt/pant ironing',
    isVeg: true,
    hasJain: true,
    rating: 4.8,
    reviewCount: 172,
    phone: '+91 98261 44556',
    whatsapp: '919826144556',
    description: 'Quick heavy electric & charcoal steam press stall right next to the hostel gate. Offers 15-minute emergency express ironing for morning viva presentations, interviews, and lab uniforms.',
    features: ['₹5 per shirt / pant ironing', '15-Minute Express Turnaround', 'Lab coat crisp creasing', 'Hostel delivery batch twice daily'],
    timing: '7:00 AM – 10:00 PM Daily',
    imageAlt: 'Steam press iron and neatly folded college shirts',
    serviceTags: ['Ironing Only', 'Express 15-Min', 'Hostel Gate Delivery']
  },
  {
    id: 'biz-9',
    name: 'SpeedWash Express Student Laundry',
    category: 'laundry',
    location: 'Shop 4, Durga Market, College Road, Vidisha',
    distance: '350m from Main Gate',
    priceMonthly: 500,
    priceDisplay: '₹500/month (30 Pairs Wash & Iron)',
    pricePerPiece: '₹18 per pair (Washing + Steam Iron)',
    isVeg: true,
    hasJain: true,
    rating: 4.7,
    reviewCount: 135,
    phone: '+91 94250 88771',
    whatsapp: '919425088771',
    description: 'Commercial front-load washing machines with disinfectant hygienic fabric wash. Offers monthly student discount coupon cards with doorstep bag pickup from hostel reception.',
    features: ['30 pairs wash & steam iron pass', 'Fabric disinfectant & softener used', '48-hour return guarantee', 'Bedsheet & curtain washing addon'],
    timing: '8:00 AM – 9:00 PM (Closed Thursday afternoon)',
    imageAlt: 'Modern laundromat with front load washing machines',
    serviceTags: ['Wash & Iron', 'Free Pickup/Delivery', 'Monthly Student Pass']
  },
  {
    id: 'biz-10',
    name: 'Gupta Ji Steam Press & Dry Cleaners',
    category: 'laundry',
    location: 'Opposite Central Bank, College Road, Vidisha',
    distance: '500m from Campus',
    priceMonthly: 450,
    priceDisplay: '₹450/month · ₹6 per piece iron',
    pricePerPiece: '₹6/piece iron · ₹60 blazer dry cleaning',
    isVeg: true,
    hasJain: true,
    rating: 4.6,
    reviewCount: 94,
    phone: '+91 97551 22334',
    whatsapp: '919755122334',
    description: 'Expert steam press that never burns synthetic fabrics or leaves shine marks on black formal trousers, lab coats, and blazers. Also provides chemical dry cleaning for winter jackets.',
    features: ['Anti-shine steam press for formals', 'College lab coat whitening wash', 'Winter hoodie & jacket dry clean', 'Stain removal treatment included'],
    timing: '8:30 AM – 8:30 PM (Sunday open)',
    imageAlt: 'Dry cleaning hanger rack with pressed clothes',
    serviceTags: ['Ironing Only', 'Dry Cleaning', 'Formal Wear Special']
  },
  {
    id: 'biz-11',
    name: 'Hostel Buddy Doorstep Laundry',
    category: 'laundry',
    location: 'Hostel Road, Behind Poly Campus, Vidisha',
    distance: '200m from Hostels',
    priceMonthly: 699,
    priceDisplay: '₹699/month (8kg Weekly Wash & Fold)',
    pricePerPiece: '₹25/kg bulk wash & steam press',
    isVeg: true,
    hasJain: true,
    rating: 4.9,
    reviewCount: 210,
    phone: '+91 99264 99881',
    whatsapp: '919926499881',
    description: 'Student-led automated pickup laundry service. You receive a dedicated color-coded mesh bag; drop it at your hostel warden office and get back fresh, folded, ironed clothes in 36 hours.',
    features: ['Dedicated student laundry mesh bag', 'Free doorstep pickup & delivery', '36-hour guaranteed delivery', 'Gentle tumble drying'],
    timing: 'Hostel pickup: 8-10 AM & 6-8 PM Daily',
    imageAlt: 'Neatly folded laundry in a basket',
    serviceTags: ['Wash & Iron', 'Free Pickup/Delivery', 'Express 36-Hr']
  },
  {
    id: 'biz-12',
    name: 'Shree Balaji Boys Hostel & PG',
    category: 'hostel',
    location: 'Ram Mandir Road, Near College Main Gate, Vidisha',
    distance: '200m from Campus',
    priceMonthly: 4500,
    priceDisplay: '₹4,500/mo (Food Included)',
    pricePerPiece: 'Double & Triple Sharing',
    isVeg: true,
    hasJain: true,
    rating: 4.8,
    reviewCount: 112,
    phone: '+91 94251 33445',
    whatsapp: '919425133445',
    description: 'Well-maintained private hostel for engineering boys. Includes daily 3-time pure vegetarian mess (breakfast, lunch, dinner), 100 Mbps Wi-Fi, RO cold water, desert coolers, power backup, and CCTV surveillance.',
    features: ['3-Time Mess Included Daily', '24x7 High-Speed Wi-Fi', 'Attached Washroom & Cooler', 'No Strict Curfew on Weekends', 'Biometric Gate Entry'],
    timing: 'Gate Timings: 6:00 AM – 10:30 PM (Biometric)',
    imageAlt: 'Comfortable student hostel room with beds and study desks',
    serviceTags: ['Private Hostel', 'Mess Included', 'Boys Only', 'Double Sharing']
  },
  {
    id: 'biz-13',
    name: 'Radha Krishna Girls PG & Residency',
    category: 'hostel',
    location: 'Civil Lines, Opposite Vidisha District Court',
    distance: '450m from Campus',
    priceMonthly: 5200,
    priceDisplay: '₹5,200/mo (Full Boarding)',
    pricePerPiece: 'Single & Double Rooms',
    isVeg: true,
    hasJain: true,
    rating: 4.9,
    reviewCount: 84,
    phone: '+91 98263 77889',
    whatsapp: '919826377889',
    description: 'Safe and secure executive PG for girls with 24/7 resident lady warden. Features furnished rooms with personal study tables, wardrobes, warm home food, geysers, and daily room cleaning.',
    features: ['24/7 Lady Warden Supervision', 'Nutritious Home-Style Meals', 'Attached Washroom & Geyser', 'Personal Study Desk & Wardrobe', 'High Security CCTV Coverage'],
    timing: 'In-Time: 8:30 PM (Late lab passes accepted)',
    imageAlt: 'Well-lit girls PG room with individual study lamps',
    serviceTags: ['Girls Only', 'Independent PG', 'Warden Supervised', 'Food Included']
  },
  {
    id: 'biz-14',
    name: 'Comfort Zone Independent Student PG',
    category: 'hostel',
    location: 'Vivekanand Colony, Behind Central Bank, Vidisha',
    distance: '600m from Campus',
    priceMonthly: 3200,
    priceDisplay: '₹3,200/mo (Rent only)',
    pricePerPiece: 'Self-Cooking / Kitchen Attached',
    isVeg: true,
    hasJain: false,
    rating: 4.6,
    reviewCount: 65,
    phone: '+91 98932 11223',
    whatsapp: '919893211223',
    description: 'Budget independent student PG with individual room keys, attached kitchen with gas cylinder connection, zero landlord disturbance, and terrace study area. Ideal for 2nd/3rd years.',
    features: ['Zero Landlord Interference', 'Individual Room Private Keys', 'Shared Kitchen & Gas Connection', 'Separate Electricity Sub-Meter', 'Peaceful Study Environment'],
    timing: '24x7 Open Entry with Private Key',
    imageAlt: 'Independent student room with balcony and private key',
    serviceTags: ['Independent PG', 'Self-Cooking Allowed', 'Budget Friendly', 'Zero Curfew']
  },
  {
    id: 'biz-15',
    name: 'Engineers Corner & Blueprint Stationery',
    category: 'stationery',
    location: 'Opposite College Gate 1, Vidisha',
    distance: '50m from Campus',
    priceMonthly: 0,
    priceDisplay: 'Drafters, Sheets & Lab Tools',
    pricePerPiece: 'Mini Drafter: ₹280 · Sheets: ₹5/pc',
    isVeg: false,
    hasJain: false,
    rating: 4.9,
    reviewCount: 220,
    phone: '+91 94254 99001',
    whatsapp: '9425499001',
    description: 'Official store for all 1st-year engineering tools: Mini Drafters (Omega/Isomars), Engineering Drawing Sheet Holders, A2 Drawing Sheets, Lab Manuals, Scientific Calculators (Casio 991ES), and Graph Papers.',
    features: ['Official Drawing Drafters with Warranty', 'Spiral Lab Manuals for CS/IT/EC/ME/CE', 'Student Discount on Casio 991ES/CW', 'A1 & A2 Tracing Sheets & Clips'],
    timing: '8:00 AM – 9:30 PM Daily',
    imageAlt: 'Engineering drawing tools, mini drafter and sheet holder',
    serviceTags: ['Drafters & Drawing Tools', 'Lab Records', 'Casio Calculators', 'Chart Papers']
  },
  {
    id: 'biz-16',
    name: 'Vidisha Xerox & Academic Stationery World',
    category: 'stationery',
    location: 'Near Central Library & Block 3, Vidisha',
    distance: '120m from Campus',
    priceMonthly: 0,
    priceDisplay: 'Printouts & Coding Books',
    pricePerPiece: 'Prints: ₹1/page · Lab Files: ₹35',
    isVeg: false,
    hasJain: false,
    rating: 4.7,
    reviewCount: 175,
    phone: '+91 98262 55667',
    whatsapp: '9826255667',
    description: 'High-speed heavy xerox and syllabus printing. Stocks ANSI C Balagurusamy programming guides, Engineering Physics lab records, workshop files, and color blueprint plotting.',
    features: ['WhatsApp PDF Printing (Skip Queue)', 'Hardcover Thesis & Project Binding', 'Standard Engineering Textbooks', 'Practical Observation Notebooks'],
    timing: '8:30 AM – 10:00 PM',
    imageAlt: 'Stationery shop counter with books and print machines',
    serviceTags: ['Print & Xerox', 'C Programming Books', 'Lab Records', 'Project Binding']
  },
  {
    id: 'biz-17',
    name: 'Aura Elite Boys PG & Residency',
    category: 'hostel',
    location: 'Civil Lines Road, Near SBI Branch, Vidisha',
    distance: '300m from Campus',
    priceMonthly: 5500,
    priceDisplay: '₹5,500/mo (AC + 3 Meals)',
    pricePerPiece: 'Double & Single Sharing',
    isVeg: true,
    hasJain: true,
    rating: 4.8,
    reviewCount: 96,
    phone: '+91 94252 66778',
    whatsapp: '919425266778',
    description: 'Modern executive student residency with air-conditioned double rooms, box beds with spring mattresses, attached modern washrooms, high-speed fiber internet, and hygienic 3-time buffet mess.',
    features: ['AC & Non-AC Premium Rooms', '3-Time Buffet Mess Included', 'Power Backup & Inverter', '24x7 Filtered Drinking Water', 'CCTV & Security Guard'],
    timing: 'Gate Timings: 6:00 AM – 10:00 PM',
    imageAlt: 'Clean modern PG room with beds and study tables',
    serviceTags: ['Private Hostel', 'Mess Included', 'Boys Only', 'AC Available']
  },
  {
    id: 'biz-18',
    name: 'Students Book Depot & Tech Stationery',
    category: 'stationery',
    location: 'Shop 7, Main College Market, Vidisha',
    distance: '250m from College Gate',
    priceMonthly: 0,
    priceDisplay: 'Books & Drafting Kits',
    pricePerPiece: 'Drafters: ₹320 · Books 20% Off',
    isVeg: false,
    hasJain: false,
    rating: 4.9,
    reviewCount: 189,
    phone: '+91 98265 11223',
    whatsapp: '9826511223',
    description: 'Authorized campus distributor for BS Grewal Higher Engineering Mathematics, Balagurusamy C Programming, ND Bhatt Engineering Drawing, Isomars mini drafters, A2 sheet portfolios, and graph files.',
    features: ['Standard B.Tech 1st Year Syllabus Textbooks', 'Original Isomars Mini Drafters', 'Lab Experiment Manuals for All Branches', 'Scientific Calculator Casio 991CW'],
    timing: '8:30 AM – 9:30 PM (Sunday Open)',
    imageAlt: 'Engineering textbook shelves and drawing tools display',
    serviceTags: ['Engineering Textbooks', 'Drafters & Drawing Tools', 'Lab Records', 'Exam Charts']
  }
];

const MOCK_STUDY_MATERIALS: StudyMaterial[] = [
  {
    id: 'study-1',
    title: 'C Programming & Data Structures: Complete Sem 1 Master Notes',
    subject: 'Computer Science (CS-101)',
    semester: 1,
    type: 'Handwritten Notes',
    contributor: 'Aryan Sharma (Batch Topper, 9.4 CGPA)',
    fileSize: '14.2 MB',
    pages: 86,
    downloads: 1420,
    rating: 4.9,
    topics: ['Pointers & Dynamic Memory', 'Structures & Unions', 'File Handling in C', 'Recursion & Stack Frames', '50 Solved Lab Programs']
  },
  {
    id: 'study-2',
    title: 'Engineering Mathematics-I: Calculus & Matrices Short Formula Sheets',
    subject: 'Engineering Math (MA-101)',
    semester: 1,
    type: 'Lecture Notes',
    contributor: 'Dept. of Mathematics Faculty Compiled',
    fileSize: '8.4 MB',
    pages: 52,
    downloads: 2180,
    rating: 4.8,
    topics: ["Rolle's & Mean Value Theorems", 'Eigenvalues & Cayley-Hamilton', 'Taylor Series Expansions', 'Beta-Gamma Functions']
  },
  {
    id: 'study-3',
    title: 'C Programming 5-Year Solved Question Papers (2020 - 2025 PYQs)',
    subject: 'Computer Science (CS-101)',
    semester: 1,
    type: 'Question Paper (PYQ)',
    year: '2020-2025',
    contributor: 'CampusBuddy Academic Volunteer Wing',
    fileSize: '19.8 MB',
    pages: 110,
    downloads: 3450,
    rating: 5.0,
    topics: ['Repeated Mid-Sem Questions', 'End-Sem Model Solutions', 'Output Prediction Drills', 'Viva Voce FAQ Bank']
  },
  {
    id: 'study-4',
    title: 'Basic Electrical & Electronics (BEEE) Handwritten Exam Revision',
    subject: 'Electrical Eng. (EE-101)',
    semester: 1,
    type: 'Handwritten Notes',
    contributor: 'Rhea Patel (EE Department)',
    fileSize: '11.1 MB',
    pages: 64,
    downloads: 980,
    rating: 4.7,
    topics: ["Kirchhoff's Laws & Thevenin Theorem", 'AC Circuit Analysis & Phasors', 'BJT Operation & Characteristics', 'Operational Amplifiers']
  },
  {
    id: 'study-5',
    title: 'Engineering Physics & Quantum Optics: Notes + Solved Numericals',
    subject: 'Physics (PH-101)',
    semester: 1,
    type: 'Lecture Notes',
    contributor: 'Prof. K. Verma Notes Bank',
    fileSize: '16.5 MB',
    pages: 78,
    downloads: 1130,
    rating: 4.6,
    topics: ["Laser & Fiber Optics", "Heisenberg Uncertainty Principle", "Schrodinger Wave Equation", "Newton's Rings & Interference"]
  },
  {
    id: 'study-6',
    title: 'First Year Workshop & C Lab Practical Manual with Clean Flowcharts',
    subject: 'Computer Science & Workshop',
    semester: 1,
    type: 'Lab Manual',
    contributor: 'Senior Tech Council',
    fileSize: '6.7 MB',
    pages: 45,
    downloads: 1670,
    rating: 4.8,
    topics: ['All 20 Mandated Lab Experiments', 'Input-Output Screenshots', 'Viva Questions with Answers', 'Header File Cheatsheet']
  }
];

const MOCK_EVENTS: CampusEvent[] = [
  {
    id: 'ev-1',
    title: "Freshers' Orientation & Cultural Induction 2026",
    date: 'Oct 20, 2026',
    time: '10:00 AM – 3:30 PM',
    venue: 'Main Auditorium & Amphitheater',
    category: 'Cultural',
    organizer: 'Student Welfare & Cultural Council',
    rsvps: 480,
    description: 'Welcome ceremony for batch 2026. Interactive club showcases, senior mentor introductions, and high-energy music performance.'
  },
  {
    id: 'ev-2',
    title: 'HackVidisha: 24-Hour Freshers Mini-Hackathon',
    date: 'Oct 28, 2026',
    time: 'Starts 9:00 AM Saturday',
    venue: 'Central Computer Center, Lab 3 & 4',
    category: 'Tech',
    organizer: 'Developer Student Club & Coding Wing',
    rsvps: 215,
    description: 'Beginner-friendly team hackathon for first-year coders. Mentors provided, free midnight pizza, and cash prizes worth ₹15,000.'
  },
  {
    id: 'ev-3',
    title: 'Inter-Hostel Badminton & Table Tennis Tournament',
    date: 'Nov 04, 2026',
    time: '5:00 PM – 9:00 PM',
    venue: 'Campus Indoor Sports Complex',
    category: 'Sports',
    organizer: 'Sports Committee',
    rsvps: 130,
    description: 'Cheer for your hostel block! Knockout fixtures for singles & doubles. Free entry with valid student ID card.'
  }
];

const MOCK_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec-1',
    title: 'Sharma Xerox & Print Kiosk',
    category: 'Printing & Stationery',
    location: 'Beside Admin Block',
    tip: 'Prints whole syllabus lab manual for ₹35 with spiral binding. WhatsApp your PDF 1 hour early to skip the queue!',
    author: 'Tanmay V.',
    year: '3rd Year CSE',
    upvotes: 214
  },
  {
    id: 'rec-2',
    title: 'Library 3rd Floor East Corner',
    category: 'Study Spot',
    location: 'Central Library',
    tip: 'Has individual desk power plugs and fastest 5GHz campus Wi-Fi signal. AC temperature is perfect for long study sessions.',
    author: 'Sakshi M.',
    year: '4th Year ECE',
    upvotes: 389
  },
  {
    id: 'rec-3',
    title: 'Gate 2 Late Night Chai Stall',
    category: 'Night Food',
    location: 'Behind Hostel 3 Road',
    tip: 'Steaming adrak tea & poha till 11:30 PM. Great place to get seniors’ past-paper insights before mid-sems.',
    author: 'Aditya K.',
    year: '2nd Year ME',
    upvotes: 278
  }
];

const MOCK_COMMUNITY_QUESTIONS: CommunityQuestion[] = [
  {
    id: 'q-1',
    studentName: 'Rohan Verma (1st Year CSE)',
    questionText: 'How strict is the professor about 75% attendance in Basic Electrical Engineering (BEE)? Is a medical certificate accepted late?',
    answerText: 'BEE faculty takes attendance at 9:00 AM sharp and uploads weekly ERP sheets. Submit your medical certificate to the HOD office within 3 working days with a doctor prescription slip; they strictly reject backdated slips during mid-sems!',
    timestamp: '2 hours ago',
    category: 'Attendance & Rules',
    likes: 24
  },
  {
    id: 'q-2',
    studentName: 'Priya Sharma (1st Year IT)',
    questionText: 'Which laptop configuration is recommended for 1st-year programming and later for Web Dev / Machine Learning?',
    answerText: 'Aim for at least 16GB RAM and an i5 12th/13th Gen or Ryzen 5/7 with SSD. A dedicated GPU (RTX 3050 or above) is very helpful if you plan on doing ML in 2nd/3rd year, but for 1st year C programming even 8GB RAM is adequate.',
    timestamp: '5 hours ago',
    category: 'Tech & Laptops',
    likes: 41
  },
  {
    id: 'q-3',
    studentName: 'Amit Patel (1st Year Mechanical)',
    questionText: 'Are workshop lab records checked by external examiners, or just signed by our internal college faculty?',
    answerText: null, // Waiting for senior response!
    timestamp: '1 day ago',
    category: 'Labs & Vivas',
    likes: 12
  },
  {
    id: 'q-4',
    studentName: 'Sneha Gupta (1st Year ECE)',
    questionText: 'How should 1st years prepare for Engineering Mathematics 1 calculus mid-semester? Which question bank or past papers are most reliable?',
    answerText: 'Focus heavily on the previous 3 years mid-sem question papers available in our CampusBuddy PYQ section. Matrices eigenvalues and Taylor series expansions carry 14 guaranteed marks every year.',
    timestamp: '2 days ago',
    category: 'Exams & PYQs',
    likes: 67
  },
  {
    id: 'q-5',
    studentName: 'Deepak Meena (1st Year Civil)',
    questionText: 'Can hostellers order food from Swiggy/Zomato or local tiffin after 9:30 PM gate closing?',
    answerText: null, // Waiting for senior response!
    timestamp: '2 days ago',
    category: 'Hostel Life',
    likes: 19
  }
];

const INITIAL_AUTHORIZED_SENIORS: AuthorizedSenior[] = [
  {
    id: 'snr-1',
    name: 'Abhishek Sharma',
    year: '4th Year',
    branch: 'Computer Science (CSE)',
    username: 'abhishek.senior',
    passwordHash: 'senior@cse2026',
    createdAt: '12 Oct 2026',
    status: 'Active'
  },
  {
    id: 'snr-2',
    name: 'Tanmay Verma',
    year: '3rd Year',
    branch: 'Electronics & Comm (ECE)',
    username: 'tanmay.v',
    passwordHash: 'ece@tanmay33',
    createdAt: '10 Oct 2026',
    status: 'Active'
  },
  {
    id: 'snr-3',
    name: 'Sakshi Malviya',
    year: '4th Year',
    branch: 'Information Technology (IT)',
    username: 'sakshi.m',
    passwordHash: 'sakshi@guide99',
    createdAt: '08 Oct 2026',
    status: 'Active'
  }
];

const INITIAL_VISITOR_LOGS: StudentVisitorLog[] = [
  {
    id: 'log-1',
    name: 'Rohan Verma',
    year: '1st Year',
    branch: 'Computer Science (CSE)',
    hometown: 'Indore',
    mobile: '+91 98261 44556',
    timestamp: 'Today, 11:20 AM',
    device: 'Chrome / Android'
  },
  {
    id: 'log-2',
    name: 'Priya Sharma',
    year: '1st Year',
    branch: 'Information Technology (IT)',
    hometown: 'Bhopal',
    mobile: '+91 94250 11223',
    timestamp: 'Today, 10:45 AM',
    device: 'Safari / iOS'
  },
  {
    id: 'log-3',
    name: 'Amit Patel',
    year: '1st Year',
    branch: 'Mechanical (ME)',
    hometown: 'Gwalior',
    mobile: '+91 91798 33445',
    timestamp: 'Yesterday, 07:15 PM',
    device: 'Chrome / Windows'
  },
  {
    id: 'log-4',
    name: 'Sneha Gupta',
    year: '1st Year',
    branch: 'Electronics & Comm (ECE)',
    hometown: 'Jabalpur',
    mobile: undefined,
    timestamp: 'Yesterday, 05:30 PM',
    device: 'Edge / Windows'
  },
  {
    id: 'log-5',
    name: 'Deepak Meena',
    year: '1st Year',
    branch: 'Civil (CE)',
    hometown: 'Ujjain',
    mobile: '+91 98930 77889',
    timestamp: 'Yesterday, 03:10 PM',
    device: 'Chrome / Android'
  }
];

const INITIAL_MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'mkt-1',
    title: 'Omega Mini Drafter + Drawing Sheet Holder Tube',
    category: 'drafters',
    price: 350,
    priceDisplay: '₹350',
    condition: 'Like New',
    sellerName: 'Rohan Verma',
    sellerContact: '+91 98261 44552',
    sellerYear: '2nd Year CSE',
    location: 'Hostel Block B, Room 214',
    description: 'Perfect for 1st-year Engineering Graphics (EG). Calibrated scales with zero wobble. Includes protective canvas cover and sheet tube.',
    postedDate: 'Today',
    status: 'Available'
  },
  {
    id: 'mkt-2',
    title: 'Semester 1 & 2 Complete Textbook Set (BS Grewal + Concept Physics)',
    category: 'books',
    price: 600,
    priceDisplay: '₹600',
    condition: 'Good',
    sellerName: 'Priya Tiwari',
    sellerContact: '+91 94250 88910',
    sellerYear: '3rd Year ECE',
    location: 'Girls Hostel 1 / Library Gate',
    description: 'Original Higher Engineering Mathematics by B.S. Grewal with solved examples, plus Physics & Chemistry reference books. No missing pages.',
    postedDate: 'Yesterday',
    status: 'Available'
  },
  {
    id: 'mkt-3',
    title: 'Hero Sprint Single-Speed Campus Bicycle with Heavy-Duty Lock',
    category: 'cycle',
    price: 1800,
    priceDisplay: '₹1,800',
    condition: 'Good',
    sellerName: 'Aman Dixit',
    sellerContact: '+91 88390 12345',
    sellerYear: '4th Year ME',
    location: 'Hostel Block A Cycle Stand',
    description: 'Both tyres replaced last month, smooth brakes and comfortable seat. Front basket installed for books and tiffin carriers.',
    postedDate: '2 days ago',
    status: 'Available'
  },
  {
    id: 'mkt-4',
    title: 'Casio fx-991EX ClassWiz Scientific Calculator (552 Functions)',
    category: 'electronics',
    price: 750,
    priceDisplay: '₹750',
    condition: 'Like New',
    sellerName: 'Kartik Soni',
    sellerContact: '+91 79990 65432',
    sellerYear: '2nd Year IT',
    location: 'Civil Lines, Vidisha',
    description: 'Allowed in university semester exams. Matrix, integration, complex numbers supported. High-resolution solar + battery screen.',
    postedDate: '3 days ago',
    status: 'Available'
  },
  {
    id: 'mkt-5',
    title: 'Symphony Personal Room Air Cooler + Extension Board',
    category: 'hostel_gear',
    price: 1500,
    priceDisplay: '₹1,500',
    condition: 'Good',
    sellerName: 'Nitin Patel',
    sellerContact: '+91 97520 33441',
    sellerYear: 'Final Year CSE',
    location: 'Shri Ram PG, Near Station',
    description: 'Powerful cooling honeycomb pads, silent fan speed. Essential for Vidisha summers. Free 5-meter extension cord included.',
    postedDate: 'Just now',
    status: 'Available'
  },
  {
    id: 'mkt-6',
    title: 'White Cotton Lab Coat (Size L, Chemistry & Workshop)',
    category: 'hostel_gear',
    price: 180,
    priceDisplay: '₹180',
    condition: 'Like New',
    sellerName: 'Megha Sharma',
    sellerContact: '+91 91110 55667',
    sellerYear: '2nd Year Civil',
    location: 'Girls PG 2, College Road',
    description: 'Freshly washed and ironed, strict regulation knee-length coat required for Chemistry and Mechanical Workshop practicals.',
    postedDate: 'Yesterday',
    status: 'Available'
  }
];

export default function App() {
  // Navigation state
  const [currentView, setCurrentView] = useState<ViewType>('Home');
  const [guideTab, setGuideTab] = useState<GuideTab>('survival');
  
  // Data State (Mutable by Admin & Mentors) - Persisted in LocalStorage
  const [businesses, setBusinesses] = useState<Business[]>(() => {
    try {
      const saved = localStorage.getItem('cb_businesses');
      return saved ? JSON.parse(saved) : MOCK_BUSINESSES;
    } catch {
      return MOCK_BUSINESSES;
    }
  });
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>(() => {
    try {
      const saved = localStorage.getItem('cb_marketplace_items');
      return saved ? JSON.parse(saved) : INITIAL_MARKETPLACE_ITEMS;
    } catch {
      return INITIAL_MARKETPLACE_ITEMS;
    }
  });
  const [studyMaterials, setStudyMaterials] = useState<StudyMaterial[]>(() => {
    try {
      const saved = localStorage.getItem('cb_study_materials');
      return saved ? JSON.parse(saved) : MOCK_STUDY_MATERIALS;
    } catch {
      return MOCK_STUDY_MATERIALS;
    }
  });
  const [communityQuestions, setCommunityQuestions] = useState<CommunityQuestion[]>(() => {
    try {
      const saved = localStorage.getItem('cb_community_questions');
      return saved ? JSON.parse(saved) : MOCK_COMMUNITY_QUESTIONS;
    } catch {
      return MOCK_COMMUNITY_QUESTIONS;
    }
  });

  // Student Onboarding State (Forces user to register before seeing main app)
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(() => {
    try {
      const saved = localStorage.getItem('cb_student_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('cb_student_profile');
      return !saved;
    } catch {
      return true;
    }
  });
  const [onboardingName, setOnboardingName] = useState('');
  const [onboardingYear, setOnboardingYear] = useState('1st Year');
  const [onboardingBranch, setOnboardingBranch] = useState('Computer Science (CSE)');
  const [onboardingHometown, setOnboardingHometown] = useState('');
  const [onboardingMobile, setOnboardingMobile] = useState('');

  // Super-Admin Dashboard State (Authorized Seniors & Student Visitor Logs) - Persisted in LocalStorage
  const [authorizedSeniors, setAuthorizedSeniors] = useState<AuthorizedSenior[]>(() => {
    try {
      const saved = localStorage.getItem('cb_authorized_seniors');
      return saved ? JSON.parse(saved) : INITIAL_AUTHORIZED_SENIORS;
    } catch {
      return INITIAL_AUTHORIZED_SENIORS;
    }
  });
  const [visitorLogs, setVisitorLogs] = useState<StudentVisitorLog[]>(() => {
    try {
      const saved = localStorage.getItem('cb_visitor_logs');
      return saved ? JSON.parse(saved) : INITIAL_VISITOR_LOGS;
    } catch {
      return INITIAL_VISITOR_LOGS;
    }
  });
  const [newSeniorName, setNewSeniorName] = useState('');
  const [newSeniorYear, setNewSeniorYear] = useState('4th Year');
  const [newSeniorBranch, setNewSeniorBranch] = useState('Computer Science (CSE)');
  const [newSeniorUsername, setNewSeniorUsername] = useState('');
  const [newSeniorPassword, setNewSeniorPassword] = useState('');
  const [visitorSearchQuery, setVisitorSearchQuery] = useState('');

  // Senior Connect Q&A Form & Filter State
  const [newQuestionStudentName, setNewQuestionStudentName] = useState('');
  const [newQuestionText, setNewQuestionText] = useState('');
  const [seniorFilter, setSeniorFilter] = useState<'all' | 'answered' | 'unanswered'>('all');
  const [adminReplies, setAdminReplies] = useState<Record<string, string>>({});
  const [upvotedQuestionIds, setUpvotedQuestionIds] = useState<string[]>([]);

  // Authentication State (Role-Based Access Control: 'superadmin' | 'mentor' | null) - Persisted in LocalStorage
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(() => {
    try {
      const saved = localStorage.getItem('cb_user_role');
      return (saved === 'superadmin' || saved === 'mentor') ? saved : null;
    } catch {
      return null;
    }
  });
  const [loggedInUsername, setLoggedInUsername] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('cb_logged_in_username');
      if (saved) return saved;
      const role = localStorage.getItem('cb_user_role');
      if (role === 'superadmin') return 'Aryan';
      const senior = localStorage.getItem('cb_logged_in_senior');
      if (senior) {
        const parsed = JSON.parse(senior);
        return parsed.username || '';
      }
      return '';
    } catch {
      return '';
    }
  });
  const [loggedInSenior, setLoggedInSenior] = useState<AuthorizedSenior | null>(() => {
    try {
      const saved = localStorage.getItem('cb_logged_in_senior');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // RBAC Permission Helpers
  const isSuperAdmin = currentUserRole === 'superadmin';
  const isMentor = currentUserRole === 'mentor';
  const canManageContent = isSuperAdmin || isMentor;

  // Admin & Mentor Form Modals for CRUD
  const [editingBusiness, setEditingBusiness] = useState<any | null>(null);
  const [isNewBusiness, setIsNewBusiness] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<any | null>(null);
  const [isNewMaterial, setIsNewMaterial] = useState(false);
  const [editingMarketplaceItem, setEditingMarketplaceItem] = useState<any | null>(null);
  const [isNewMarketplaceItem, setIsNewMarketplaceItem] = useState(false);
  const [marketplaceCategoryFilter, setMarketplaceCategoryFilter] = useState<string>('all');
  const [marketplaceSearchQuery, setMarketplaceSearchQuery] = useState('');

  // Alias setLocalPlaces to setBusinesses for comprehensive compatibility
  const setLocalPlaces = setBusinesses;

  // Search & Global state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchFilter, setActiveSearchFilter] = useState<'all' | 'notes' | 'tiffin' | 'gym'>('all');
  
  // Local Finder Filters
  const [businessCategory, setBusinessCategory] = useState<BusinessCategory>('all');
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null); // e.g. 2000
  const [laundryTagFilter, setLaundryTagFilter] = useState<'all' | 'ironing' | 'wash' | 'pickup'>('all');
  const [hostelTagFilter, setHostelTagFilter] = useState<'all' | 'private' | 'independent' | 'mess'>('all');
  const [stationeryTagFilter, setStationeryTagFilter] = useState<'all' | 'drafters' | 'textbooks' | 'xerox'>('all');
  const [bookmarkedBizIds, setBookmarkedBizIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cb_saved_biz');
      return saved ? JSON.parse(saved) : ['biz-1'];
    } catch {
      return ['biz-1'];
    }
  });

  // Prefill onboarding fields if student profile already exists
  useEffect(() => {
    if (studentProfile) {
      setOnboardingName(studentProfile.name);
      setOnboardingYear(studentProfile.year);
      setOnboardingBranch(studentProfile.branch);
      setOnboardingHometown(studentProfile.hometown);
      if (studentProfile.mobile) setOnboardingMobile(studentProfile.mobile);
    }
  }, [studentProfile]);

  // --- LocalStorage Synchronization Effects (Persist Data across Page Reloads) ---
  useEffect(() => {
    try {
      if (studentProfile) {
        localStorage.setItem('cb_student_profile', JSON.stringify(studentProfile));
      }
    } catch (e) {
      console.error(e);
    }
  }, [studentProfile]);

  useEffect(() => {
    try {
      if (currentUserRole) {
        localStorage.setItem('cb_user_role', currentUserRole);
      } else {
        localStorage.removeItem('cb_user_role');
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentUserRole]);

  useEffect(() => {
    try {
      if (loggedInUsername) {
        localStorage.setItem('cb_logged_in_username', loggedInUsername);
      } else {
        localStorage.removeItem('cb_logged_in_username');
      }
    } catch (e) {
      console.error(e);
    }
  }, [loggedInUsername]);

  useEffect(() => {
    try {
      if (loggedInSenior) {
        localStorage.setItem('cb_logged_in_senior', JSON.stringify(loggedInSenior));
      } else {
        localStorage.removeItem('cb_logged_in_senior');
      }
    } catch (e) {
      console.error(e);
    }
  }, [loggedInSenior]);

  useEffect(() => {
    try {
      localStorage.setItem('cb_authorized_seniors', JSON.stringify(authorizedSeniors));
    } catch (e) {
      console.error(e);
    }
  }, [authorizedSeniors]);

  useEffect(() => {
    try {
      localStorage.setItem('cb_visitor_logs', JSON.stringify(visitorLogs));
    } catch (e) {
      console.error(e);
    }
  }, [visitorLogs]);

  useEffect(() => {
    try {
      localStorage.setItem('cb_community_questions', JSON.stringify(communityQuestions));
    } catch (e) {
      console.error(e);
    }
  }, [communityQuestions]);

  useEffect(() => {
    try {
      localStorage.setItem('cb_businesses', JSON.stringify(businesses));
    } catch (e) {
      console.error(e);
    }
  }, [businesses]);

  useEffect(() => {
    try {
      localStorage.setItem('cb_study_materials', JSON.stringify(studyMaterials));
    } catch (e) {
      console.error(e);
    }
  }, [studyMaterials]);

  useEffect(() => {
    try {
      localStorage.setItem('cb_marketplace_items', JSON.stringify(marketplaceItems));
    } catch (e) {
      console.error(e);
    }
  }, [marketplaceItems]);

  // Study material filters
  const [studyTypeFilter, setStudyTypeFilter] = useState<string>('all');
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(null);

  // Modals & User Feedback
  const [selectedBizForWhatsApp, setSelectedBizForWhatsApp] = useState<Business | null>(null);
  const [rsvpEvents, setRsvpEvents] = useState<Record<string, boolean>>({ 'ev-1': true });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Attendance Calculator State
  const [classesHeld, setClassesHeld] = useState<number>(40);
  const [classesAttended, setClassesAttended] = useState<number>(32);

  // Sync bookmark to local storage
  const toggleBookmark = (id: string, name: string) => {
    setBookmarkedBizIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('cb_saved_biz', JSON.stringify(next));
      } catch {
        // ignore
      }
      showToast(next.includes(id) ? `Bookmarked "${name}"` : `Removed "${name}" from saved list`);
      return next;
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  // --- Authentication Handlers (Unified Login: Super-Admin & Mentors) ---
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUsername = adminUsername.trim();
    const cleanPassword = adminPassword.trim();

    // 1. First check if credentials match the Super Admin: "Aryan saxena" with password "1234321"
    if (
      (cleanUsername === 'Aryan saxena' || cleanUsername.toLowerCase() === 'aryan saxena') &&
      cleanPassword === '1234321'
    ) {
      setCurrentUserRole('superadmin');
      setLoggedInUsername('Aryan');
      setLoggedInSenior(null);
      try {
        localStorage.setItem('cb_user_role', 'superadmin');
        localStorage.setItem('cb_logged_in_username', 'Aryan');
        localStorage.removeItem('cb_logged_in_senior');
      } catch {}
      setShowLoginModal(false);
      setAdminUsername('');
      setAdminPassword('');
      setLoginError('');
      showToast('Welcome, Owner: Aryan! Logged in successfully.');
      return;
    }

    // 2. If not, check if credentials match any user inside authorizedSeniors state array
    const matchedSenior = authorizedSeniors.find(
      (senior) =>
        (senior.username.toLowerCase() === cleanUsername.toLowerCase() ||
         senior.name.toLowerCase() === cleanUsername.toLowerCase()) &&
        senior.passwordHash === cleanPassword
    );

    if (matchedSenior) {
      const mentorUsername = matchedSenior.username || cleanUsername;
      setCurrentUserRole('mentor');
      setLoggedInUsername(mentorUsername);
      setLoggedInSenior(matchedSenior);
      try {
        localStorage.setItem('cb_user_role', 'mentor');
        localStorage.setItem('cb_logged_in_username', mentorUsername);
        localStorage.setItem('cb_logged_in_senior', JSON.stringify(matchedSenior));
      } catch {}
      setShowLoginModal(false);
      setAdminUsername('');
      setAdminPassword('');
      setLoginError('');
      showToast(`Welcome, Mentor: ${mentorUsername}! Logged in successfully.`);
      return;
    }

    // 3. If no match is found, show generic invalid credentials error (no input echoing)
    setLoginError('❌ Invalid username or password.');
    setAdminPassword('');
  };

  const handleAdminLogout = () => {
    setCurrentUserRole(null);
    setLoggedInUsername('');
    setLoggedInSenior(null);
    try {
      localStorage.removeItem('cb_user_role');
      localStorage.removeItem('cb_logged_in_username');
      localStorage.removeItem('cb_logged_in_senior');
    } catch {
      // ignore
    }
    if (currentView === 'AdminDashboard') {
      setCurrentView('Home');
    }
    showToast('Logged out successfully.');
  };

  // --- Student Onboarding Handler ---
  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onboardingName.trim() || !onboardingHometown.trim()) {
      showToast('Please enter both your Full Name and Hometown.');
      return;
    }
    const profile: StudentProfile = {
      name: onboardingName.trim(),
      year: onboardingYear,
      branch: onboardingBranch,
      hometown: onboardingHometown.trim(),
      mobile: onboardingMobile.trim() || undefined,
      registeredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setStudentProfile(profile);
    try {
      localStorage.setItem('cb_student_profile', JSON.stringify(profile));
    } catch {
      // ignore
    }
    const newLog: StudentVisitorLog = {
      id: `log-${Date.now()}`,
      name: profile.name,
      year: profile.year,
      branch: profile.branch,
      hometown: profile.hometown,
      mobile: profile.mobile,
      timestamp: 'Just now (New Session)',
      device: 'Portal Registration'
    };
    setVisitorLogs((prev) => [newLog, ...prev]);
    setShowOnboarding(false);
    showToast(`Welcome to CampusBuddy, ${profile.name}! 🎓`);
  };

  // --- Super-Admin: Create Senior Account Handlers ---
  const handleCreateSeniorAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSeniorName.trim() || !newSeniorUsername.trim() || !newSeniorPassword.trim()) {
      showToast('Please fill all required senior fields.');
      return;
    }
    const newSenior: AuthorizedSenior = {
      id: `snr-${Date.now()}`,
      name: newSeniorName.trim(),
      year: newSeniorYear,
      branch: newSeniorBranch,
      username: newSeniorUsername.trim().toLowerCase(),
      passwordHash: newSeniorPassword.trim(),
      createdAt: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Active'
    };
    setAuthorizedSeniors((prev) => [newSenior, ...prev]);
    setNewSeniorName('');
    setNewSeniorUsername('');
    setNewSeniorPassword('');
    showToast(`Senior account created for ${newSenior.name} (@${newSenior.username})`);
  };

  // --- Super-Admin: Revoke Senior Account Handler ---
  const handleRevokeSenior = (seniorId: string, seniorName: string) => {
    const seniorToRemove = authorizedSeniors.find((s) => s.id === seniorId);
    // Filter that user out of the authorizedSeniors array and update localStorage immediately
    setAuthorizedSeniors((prev) => {
      const next = prev.filter((s) => s.id !== seniorId);
      try {
        localStorage.setItem('cb_authorized_seniors', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });

    // If the currently logged-in user is this mentor, invalidate session immediately
    if (
      currentUserRole === 'mentor' &&
      (loggedInSenior?.id === seniorId ||
       (seniorToRemove && loggedInUsername.toLowerCase() === seniorToRemove.username.toLowerCase()))
    ) {
      setCurrentUserRole(null);
      setLoggedInUsername('');
      setLoggedInSenior(null);
      try {
        localStorage.removeItem('cb_user_role');
        localStorage.removeItem('cb_logged_in_username');
        localStorage.removeItem('cb_logged_in_senior');
      } catch {}
      if (currentView === 'AdminDashboard') {
        setCurrentView('Home');
      }
      showToast(`Mentor access for ${seniorName} revoked. Logged out.`);
      return;
    }
    showToast(`Revoked access for ${seniorName}. Account removed from mentors.`);
  };

  // --- Super-Admin: Registered Student Management Handlers ---
  const handleExportStudentsCSV = () => {
    if (visitorLogs.length === 0) {
      showToast('No registered student data to export.');
      return;
    }
    const headers = ['Record ID', 'Student Name', 'Academic Year', 'Branch', 'Hometown', 'Mobile Number', 'Registration Timestamp'];
    const rows = visitorLogs.map((log) => [
      log.id,
      `"${log.name.replace(/"/g, '""')}"`,
      `"${log.year}"`,
      `"${log.branch}"`,
      `"${log.hometown.replace(/"/g, '""')}"`,
      `"${log.mobile || 'Not Provided'}"`,
      `"${log.timestamp}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `campusbuddy_registered_students_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${visitorLogs.length} registered students to CSV! 📥`);
  };

  const handleDeleteVisitorLog = (logId: string, studentName: string) => {
    setVisitorLogs((prev) => {
      const next = prev.filter((l) => l.id !== logId);
      try {
        localStorage.setItem('cb_visitor_logs', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
    showToast(`Removed student record for ${studentName}`);
  };

  // --- Senior Connect Q&A Handlers ---
  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) {
      showToast('Please enter your question before submitting.');
      return;
    }
    const newQ: CommunityQuestion = {
      id: `q-${Date.now()}`,
      studentName: newQuestionStudentName.trim() || '1st-Year Student',
      questionText: newQuestionText.trim(),
      answerText: null,
      timestamp: 'Just now',
      category: 'General Guidance',
      likes: 0
    };
    setCommunityQuestions((prev) => [newQ, ...prev]);
    setNewQuestionStudentName('');
    setNewQuestionText('');
    showToast('Your question has been posted! Waiting for senior response.');
  };

  const handleAdminSubmitAnswer = (questionId: string) => {
    const reply = (adminReplies[questionId] || '').trim();
    if (!reply) {
      showToast('Please type your senior reply before submitting.');
      return;
    }
    setCommunityQuestions((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, answerText: reply } : q))
    );
    setAdminReplies((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    showToast('Senior answer published to student question!');
  };

  const toggleUpvoteQuestion = (questionId: string) => {
    const already = upvotedQuestionIds.includes(questionId);
    setUpvotedQuestionIds((prev) =>
      already ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
    setCommunityQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId ? { ...q, likes: (q.likes || 0) + (already ? -1 : 1) } : q
      )
    );
  };

  const handleDeleteQuestion = (questionId: string) => {
    setCommunityQuestions((prev) => {
      const next = prev.filter((q) => q.id !== questionId);
      try {
        localStorage.setItem('cb_community_questions', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
    showToast('Question deleted from Senior Connect.');
  };

  // --- Admin CRUD Handlers for Study Materials ---
  const handleSaveMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMaterial?.title?.trim() || !editingMaterial?.subject?.trim()) {
      showToast('Please enter both title and subject.');
      return;
    }
    const topicsList = Array.isArray(editingMaterial.topics)
      ? editingMaterial.topics
      : typeof editingMaterial.topicsInput === 'string'
      ? editingMaterial.topicsInput.split(',').map((s: string) => s.trim()).filter(Boolean)
      : ['Syllabus Topics Covered', 'Exam Short Notes'];

    if (isNewMaterial) {
      const newMat: StudyMaterial = {
        id: `study-${Date.now()}`,
        title: editingMaterial.title.trim(),
        subject: editingMaterial.subject.trim(),
        semester: Number(editingMaterial.semester) || 1,
        type: editingMaterial.type || 'Handwritten Notes',
        year: editingMaterial.year || '2025-2026',
        contributor: editingMaterial.contributor?.trim() || 'Aryan Saxena (Admin)',
        fileSize: editingMaterial.fileSize?.trim() || '12.4 MB',
        pages: Number(editingMaterial.pages) || 52,
        downloads: 0,
        rating: 5.0,
        topics: topicsList.length > 0 ? topicsList : ['Syllabus Topics Covered']
      };
      setStudyMaterials((prev) => [newMat, ...prev]);
      showToast(`Added new resource: "${newMat.title}"`);
    } else {
      setStudyMaterials((prev) =>
        prev.map((m) =>
          m.id === editingMaterial.id
            ? {
                ...m,
                ...editingMaterial,
                topics: topicsList
              }
            : m
        )
      );
      showToast(`Updated "${editingMaterial.title}"`);
    }
    setEditingMaterial(null);
  };

  // --- Deletion Handlers (Immediate State & LocalStorage Synchronization) ---
  const handleDeleteMaterial = (id: string, title?: string) => {
    setStudyMaterials((prev) => {
      const next = prev.filter((m) => m.id !== id);
      try {
        localStorage.setItem('cb_study_materials', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
    showToast(`Deleted resource: "${title || 'item'}"`);
  };
  const handleDeleteNote = handleDeleteMaterial;

  // --- Admin & Mentor CRUD Handlers for Local Places (Tiffin, Gym, Hostels, Shops) ---
  const handleSaveBusiness = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBusiness?.name?.trim() || !editingBusiness?.location?.trim()) {
      showToast('Please enter shop name and location.');
      return;
    }

    const rawTags = editingBusiness.serviceTagsInput;
    const parsedTags = typeof rawTags === 'string'
      ? rawTags.split(',').map((s: string) => s.trim()).filter(Boolean)
      : editingBusiness.serviceTags || ['Student Verified'];

    const rawFeatures = editingBusiness.featuresInput;
    const parsedFeatures = typeof rawFeatures === 'string'
      ? rawFeatures.split(',').map((s: string) => s.trim()).filter(Boolean)
      : editingBusiness.features || ['Student Discount Available', 'Punctual Delivery'];

    if (isNewBusiness) {
      const newBiz: Business = {
        id: `biz-${Date.now()}`,
        name: editingBusiness.name.trim(),
        category: editingBusiness.category || 'tiffin',
        location: editingBusiness.location.trim(),
        distance: editingBusiness.distance?.trim() || '300m from Campus',
        priceMonthly: Number(editingBusiness.priceMonthly) || 0,
        priceDisplay: editingBusiness.priceDisplay?.trim() || '₹1,500/mo',
        pricePerPiece: editingBusiness.pricePerPiece?.trim() || '',
        isVeg: Boolean(editingBusiness.isVeg),
        hasJain: Boolean(editingBusiness.hasJain),
        rating: 4.8,
        reviewCount: 1,
        phone: editingBusiness.phone?.trim() || '+91 98260 00000',
        whatsapp: editingBusiness.whatsapp?.trim() || '919826000000',
        description: editingBusiness.description?.trim() || 'Verified student service in Vidisha.',
        features: parsedFeatures.length > 0 ? parsedFeatures : ['Student Verified'],
        serviceTags: parsedTags,
        timing: editingBusiness.timing?.trim() || '8:00 AM – 9:00 PM',
        imageAlt: editingBusiness.name.trim()
      };
      setBusinesses((prev) => {
        const next = [newBiz, ...prev];
        try {
          localStorage.setItem('cb_businesses', JSON.stringify(next));
        } catch {}
        return next;
      });
      showToast(`Added new place: "${newBiz.name}"`);
    } else {
      setBusinesses((prev) => {
        const next = prev.map((b) =>
          b.id === editingBusiness.id
            ? {
                ...b,
                ...editingBusiness,
                serviceTags: parsedTags,
                features: parsedFeatures
              }
            : b
        );
        try {
          localStorage.setItem('cb_businesses', JSON.stringify(next));
        } catch {}
        return next;
      });
      showToast(`Updated "${editingBusiness.name}"`);
    }
    setEditingBusiness(null);
  };

  const handleDeletePlace = (id: string, name?: string) => {
    setBusinesses((prev) => {
      const next = prev.filter((b) => b.id !== id);
      try {
        localStorage.setItem('cb_businesses', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
    showToast(`Deleted "${name || 'Place'}" from directory`);
  };
  const handleDeleteBusiness = handleDeletePlace;

  // --- Marketplace CRUD Handlers ---
  const handleSaveMarketplaceItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMarketplaceItem?.title?.trim() || !editingMarketplaceItem?.sellerContact?.trim()) {
      showToast('Please enter item title and seller contact number.');
      return;
    }
    const cleanPrice = Number(editingMarketplaceItem.price) || 0;
    if (isNewMarketplaceItem) {
      const newItem: MarketplaceItem = {
        id: `mkt-${Date.now()}`,
        title: editingMarketplaceItem.title.trim(),
        category: editingMarketplaceItem.category || 'drafters',
        price: cleanPrice,
        priceDisplay: `₹${cleanPrice}`,
        condition: editingMarketplaceItem.condition || 'Like New',
        sellerName: editingMarketplaceItem.sellerName?.trim() || (currentUserRole === 'superadmin' ? 'Aryan Saxena (Owner)' : loggedInUsername ? `Mentor: ${loggedInUsername}` : 'Senior Student'),
        sellerContact: editingMarketplaceItem.sellerContact?.trim() || '+91 98260 00000',
        sellerYear: editingMarketplaceItem.sellerYear?.trim() || 'Senior Verified',
        location: editingMarketplaceItem.location?.trim() || 'Hostel Campus, Vidisha',
        description: editingMarketplaceItem.description?.trim() || 'Verified second-hand campus gear.',
        postedDate: 'Just now',
        status: editingMarketplaceItem.status || 'Available'
      };
      setMarketplaceItems((prev) => {
        const next = [newItem, ...prev];
        try {
          localStorage.setItem('cb_marketplace_items', JSON.stringify(next));
        } catch {}
        return next;
      });
      showToast(`Added "${newItem.title}" to Marketplace`);
    } else {
      setMarketplaceItems((prev) => {
        const next = prev.map((item) =>
          item.id === editingMarketplaceItem.id
            ? {
                ...item,
                ...editingMarketplaceItem,
                price: cleanPrice,
                priceDisplay: `₹${cleanPrice}`
              }
            : item
        );
        try {
          localStorage.setItem('cb_marketplace_items', JSON.stringify(next));
        } catch {}
        return next;
      });
      showToast(`Updated "${editingMarketplaceItem.title}"`);
    }
    setEditingMarketplaceItem(null);
  };

  const handleDeleteMarketplaceItem = (id: string, title?: string) => {
    setMarketplaceItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem('cb_marketplace_items', JSON.stringify(next));
      } catch (err) {
        console.error(err);
      }
      return next;
    });
    showToast(`Deleted "${title || 'item'}" from marketplace`);
  };
  const handleDeleteMarketplace = handleDeleteMarketplaceItem;


  const handleRSVP = (eventId: string, title: string) => {
    setRsvpEvents((prev) => {
      const isAlready = !!prev[eventId];
      showToast(!isAlready ? `You're registered for "${title}"!` : `Cancelled RSVP for "${title}"`);
      return { ...prev, [eventId]: !isAlready };
    });
  };

  const handleDownload = (material: StudyMaterial) => {
    showToast(`Downloading "${material.title}" (${material.fileSize})...`);
    // Simulated instant file download
    const dummyBlob = new Blob([`CampusBuddy Academic Notes: ${material.title}\nSubject: ${material.subject}\nContributed by: ${material.contributor}\nVisit CampusBuddy for more resources!`], { type: 'text/plain' });
    const url = URL.createObjectURL(dummyBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${material.subject.replace(/[^a-zA-Z0-9]/g, '_')}_Notes.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Filtered Businesses
  const filteredBusinesses = useMemo(() => {
    return businesses.filter((biz) => {
      if (businessCategory !== 'all' && biz.category !== businessCategory) return false;
      if (filterVegOnly && (biz.category === 'tiffin' || biz.category === 'hangout') && !biz.isVeg) return false;
      if (filterMaxPrice !== null && biz.priceMonthly > 0 && biz.priceMonthly > filterMaxPrice) return false;
      
      // Laundry sub-tag filtering
      if (businessCategory === 'laundry' && laundryTagFilter !== 'all') {
        if (laundryTagFilter === 'ironing' && !biz.serviceTags?.some(t => t.toLowerCase().includes('ironing'))) return false;
        if (laundryTagFilter === 'wash' && !biz.serviceTags?.some(t => t.toLowerCase().includes('wash'))) return false;
        if (laundryTagFilter === 'pickup' && !biz.serviceTags?.some(t => t.toLowerCase().includes('pickup') || t.toLowerCase().includes('delivery'))) return false;
      }

      // Hostel sub-tag filtering
      if (businessCategory === 'hostel' && hostelTagFilter !== 'all') {
        if (hostelTagFilter === 'private' && !biz.serviceTags?.some(t => t.toLowerCase().includes('private hostel'))) return false;
        if (hostelTagFilter === 'independent' && !biz.serviceTags?.some(t => t.toLowerCase().includes('independent pg'))) return false;
        if (hostelTagFilter === 'mess' && !biz.serviceTags?.some(t => t.toLowerCase().includes('mess') || t.toLowerCase().includes('food'))) return false;
      }

      // Stationery sub-tag filtering
      if (businessCategory === 'stationery' && stationeryTagFilter !== 'all') {
        if (stationeryTagFilter === 'drafters' && !biz.serviceTags?.some(t => t.toLowerCase().includes('drafter') || t.toLowerCase().includes('drawing'))) return false;
        if (stationeryTagFilter === 'textbooks' && !biz.serviceTags?.some(t => t.toLowerCase().includes('book') || t.toLowerCase().includes('textbook') || t.toLowerCase().includes('coding'))) return false;
        if (stationeryTagFilter === 'xerox' && !biz.serviceTags?.some(t => t.toLowerCase().includes('print') || t.toLowerCase().includes('xerox'))) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = biz.name.toLowerCase().includes(q);
        const matchesLoc = biz.location.toLowerCase().includes(q);
        const matchesDesc = biz.description.toLowerCase().includes(q);
        const matchesCat = biz.category.toLowerCase().includes(q);
        const matchesTags = biz.serviceTags?.some((t) => t.toLowerCase().includes(q));
        const matchesPrice = biz.priceDisplay.toLowerCase().includes(q);
        if (!matchesName && !matchesLoc && !matchesDesc && !matchesCat && !matchesTags && !matchesPrice) return false;
      }
      return true;
    });
  }, [businesses, businessCategory, filterVegOnly, filterMaxPrice, laundryTagFilter, hostelTagFilter, stationeryTagFilter, searchQuery]);

  // Filtered Student Visitor Logs (for Super-Admin User Management)
  const filteredVisitorLogs = useMemo(() => {
    if (!visitorSearchQuery.trim()) return visitorLogs;
    const q = visitorSearchQuery.toLowerCase();
    return visitorLogs.filter((log) =>
      log.name.toLowerCase().includes(q) ||
      log.branch.toLowerCase().includes(q) ||
      log.hometown.toLowerCase().includes(q) ||
      (log.mobile && log.mobile.toLowerCase().includes(q)) ||
      log.year.toLowerCase().includes(q)
    );
  }, [visitorLogs, visitorSearchQuery]);

  // Filtered Study Materials
  const filteredStudyMaterials = useMemo(() => {
    return studyMaterials.filter((item) => {
      if (studyTypeFilter !== 'all' && item.type !== studyTypeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesSub = item.subject.toLowerCase().includes(q);
        const matchesTopics = item.topics.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesSub && !matchesTopics) return false;
      }
      return true;
    });
  }, [studyMaterials, studyTypeFilter, searchQuery]);

  // Filtered Marketplace Items
  const filteredMarketplaceItems = useMemo(() => {
    return marketplaceItems.filter((item) => {
      if (marketplaceCategoryFilter !== 'all' && item.category !== marketplaceCategoryFilter) return false;
      const q = (marketplaceSearchQuery || searchQuery).trim().toLowerCase();
      if (q) {
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesSeller = item.sellerName.toLowerCase().includes(q);
        const matchesLoc = item.location.toLowerCase().includes(q);
        const matchesCat = item.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesSeller && !matchesLoc && !matchesCat) return false;
      }
      return true;
    });
  }, [marketplaceItems, marketplaceCategoryFilter, marketplaceSearchQuery, searchQuery]);

  // Attendance Calculations
  const attendancePercentage = useMemo(() => {
    if (classesHeld <= 0) return 100;
    return Math.min(100, Math.round((classesAttended / classesHeld) * 100));
  }, [classesHeld, classesAttended]);

  const attendanceAdvice = useMemo(() => {
    if (attendancePercentage >= 75) {
      const skippable = Math.max(0, Math.floor(classesAttended / 0.75 - classesHeld));
      return {
        safe: true,
        message: `You are in the safe zone (${attendancePercentage}%). You can safely skip ${skippable} more upcoming class${skippable === 1 ? '' : 'es'} without dropping below 75%.`
      };
    } else {
      const needToAttend = Math.max(1, Math.ceil(3 * classesHeld - 4 * classesAttended));
      return {
        safe: false,
        message: `Warning: You are below 75% (${attendancePercentage}%). You must attend the next ${needToAttend} consecutive classes without missing any to restore eligibility.`
      };
    }
  }, [attendancePercentage, classesHeld, classesAttended]);

  // Global search quick result match counts
  const searchCounts = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase();
    const bizMatches = businesses.filter(b => b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)).length;
    const notesMatches = studyMaterials.filter(m => m.title.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q)).length;
    return { bizMatches, notesMatches };
  }, [businesses, studyMaterials, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-teal-500 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-950 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-800 transition-transform animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          FIXED NAVIGATION BAR (Top Bar Contract: 3 zones separated by gap-8)
         ========================================================================= */}
      <header className="sticky top-0 z-40 bg-[#0B132B] text-white border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark & Left-Aligned Attractive Admin Login */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                setCurrentView('Home');
                setSearchQuery('');
              }}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-lg bg-teal-500 flex items-center justify-center text-slate-950 font-black text-lg shadow-sm group-hover:bg-teal-400 transition-colors">
                CB
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white group-hover:text-teal-300 transition-colors whitespace-nowrap">
                  CampusBuddy
                </span>
                <span className="hidden sm:inline-block text-[11px] text-teal-400 ml-2 font-medium tracking-wide">
                  College Life Guide
                </span>
              </div>
            </button>

            {/* Left-Aligned Login Button */}
            {!currentUserRole ? (
              <button
                onClick={() => {
                  setShowLoginModal(true);
                  setLoginError('');
                }}
                className="bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow-md hover:scale-105 transition-transform flex items-center gap-1.5 shrink-0 hover:shadow-teal-500/30 cursor-pointer"
                title="Login"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Login</span>
              </button>
            ) : isSuperAdmin ? (
              <button
                onClick={() => setCurrentView('AdminDashboard')}
                className={`bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow-md hover:scale-105 transition-transform flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  currentView === 'AdminDashboard' ? 'ring-2 ring-white shadow-amber-500/40' : ''
                }`}
                title="Open Admin Dashboard"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Dashboard</span>
              </button>
            ) : null}
          </div>

          {/* Zone 2: Navigation Links & Search Trigger */}
          <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-300">
            <button
              onClick={() => {
                setCurrentView('Home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-white transition-colors whitespace-nowrap pb-1 ${
                currentView === 'Home' ? 'text-teal-400 border-b-2 border-teal-400 font-semibold' : ''
              }`}
            >
              Home
            </button>
            <button
              onClick={() => {
                setCurrentView('FirstYearGuide');
                setGuideTab('survival');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-white transition-colors whitespace-nowrap pb-1 ${
                currentView === 'FirstYearGuide' && guideTab === 'survival'
                  ? 'text-teal-400 border-b-2 border-teal-400 font-semibold'
                  : ''
              }`}
            >
              Survival Guide
            </button>
            <button
              onClick={() => {
                setCurrentView('FirstYearGuide');
                setGuideTab('study');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-white transition-colors whitespace-nowrap pb-1 ${
                currentView === 'FirstYearGuide' && guideTab === 'study'
                  ? 'text-teal-400 border-b-2 border-teal-400 font-semibold'
                  : ''
              }`}
            >
              Notes & PYQs
            </button>
            <button
              onClick={() => {
                setCurrentView('LocalFinder');
                setBusinessCategory('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-white transition-colors whitespace-nowrap pb-1 ${
                currentView === 'LocalFinder' ? 'text-teal-400 border-b-2 border-teal-400 font-semibold' : ''
              }`}
            >
              Local Finder
            </button>
            <button
              onClick={() => {
                setCurrentView('Marketplace');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-white transition-colors whitespace-nowrap pb-1 flex items-center gap-1.5 ${
                currentView === 'Marketplace' ? 'text-teal-400 border-b-2 border-teal-400 font-semibold' : ''
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Marketplace</span>
            </button>
            <button
              onClick={() => {
                setCurrentView('SeniorConnect');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-white transition-colors whitespace-nowrap pb-1 flex items-center gap-1.5 ${
                currentView === 'SeniorConnect' ? 'text-teal-400 border-b-2 border-teal-400 font-semibold' : ''
              }`}
            >
              <span>Senior Connect</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                Q&A
              </span>
            </button>

            {/* Feature 5: Super-Admin Dashboard Tab (ONLY visible to 'superadmin' role; hidden completely from mentors) */}
            {isSuperAdmin && (
              <button
                onClick={() => {
                  setCurrentView('AdminDashboard');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`hover:text-white transition-colors whitespace-nowrap pb-1 flex items-center gap-1.5 ${
                  currentView === 'AdminDashboard'
                    ? 'text-amber-400 border-b-2 border-amber-400 font-bold'
                    : 'text-amber-300'
                }`}
              >
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin Dashboard</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-500 text-slate-950">
                  PRO
                </span>
              </button>
            )}
          </nav>

          {/* Zone 3: Search Bar & Student Profile / Quick Action */}
          <div className="flex items-center gap-3">
            <div className="relative hidden xl:block w-56">
              <input
                type="text"
                placeholder="Search notes, hostels..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* User Profile / Status Display on Right Side of Navbar */}
            {currentUserRole === 'superadmin' ? (
              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/15 text-amber-300 rounded-full border border-amber-500/40 text-xs font-semibold shadow-xs"
                  title="Owner Profile Active"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Owner: Aryan</span>
                </div>
                <button
                  onClick={handleAdminLogout}
                  className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-400" />
                </button>
              </div>
            ) : currentUserRole === 'mentor' ? (
              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  className="flex items-center gap-1.5 px-3 py-1 bg-purple-500/15 text-purple-300 rounded-full border border-purple-500/40 text-xs font-semibold shadow-xs"
                  title="Mentor Profile Active"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                  <span>Mentor: {loggedInUsername || loggedInSenior?.username || 'Senior'}</span>
                </div>
                <button
                  onClick={handleAdminLogout}
                  className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-400" />
                </button>
              </div>
            ) : studentProfile ? (
              <button
                onClick={() => setShowOnboarding(true)}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-800/90 hover:bg-slate-700 text-teal-300 rounded-full border border-teal-500/30 text-xs font-medium transition-colors shrink-0 cursor-pointer"
                title="Click to view or edit student registration details"
              >
                <User className="w-3.5 h-3.5 text-teal-400" />
                <span className="font-semibold text-white truncate max-w-[120px]">
                  Hi, {studentProfile.name.split(' ')[0]}
                </span>
                <span className="text-slate-400 text-[10px] hidden sm:inline">
                  · {studentProfile.hometown}
                </span>
              </button>
            ) : (
              <button
                onClick={() => setShowOnboarding(true)}
                className="flex items-center gap-1 px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full border border-teal-500/40 text-xs font-semibold hover:bg-teal-500/30 transition-colors shrink-0 cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Register</span>
              </button>
            )}

            <button
              onClick={() => {
                setCurrentView('LocalFinder');
                setBusinessCategory('tiffin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-3 py-1.5 text-xs font-semibold text-slate-950 bg-teal-400 rounded-lg hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 shadow-sm flex items-center gap-1.5"
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Find Tiffin</span>
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 pt-3 pb-4 space-y-2">
            <div className="mb-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search notes, tiffins, gyms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>
            <button
              onClick={() => {
                setCurrentView('Home');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                currentView === 'Home' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-300'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => {
                setCurrentView('FirstYearGuide');
                setGuideTab('survival');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                currentView === 'FirstYearGuide' && guideTab === 'survival'
                  ? 'bg-teal-500/10 text-teal-400 font-semibold'
                  : 'text-slate-300'
              }`}
            >
              Survival Guide (75% Attendance & Rules)
            </button>
            <button
              onClick={() => {
                setCurrentView('FirstYearGuide');
                setGuideTab('study');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                currentView === 'FirstYearGuide' && guideTab === 'study'
                  ? 'bg-teal-500/10 text-teal-400 font-semibold'
                  : 'text-slate-300'
              }`}
            >
              Study Materials & PYQs
            </button>
            <button
              onClick={() => {
                setCurrentView('LocalFinder');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                currentView === 'LocalFinder' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-300'
              }`}
            >
              Local Finder (Tiffins, Gyms & Laundry)
            </button>
            <button
              onClick={() => {
                setCurrentView('Marketplace');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between ${
                currentView === 'Marketplace' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-300'
              }`}
            >
              <span>Marketplace (Used Books, Drafters & Gear)</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300">
                Gear
              </span>
            </button>
            <button
              onClick={() => {
                setCurrentView('SeniorConnect');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between ${
                currentView === 'SeniorConnect' ? 'bg-teal-500/10 text-teal-400 font-semibold' : 'text-slate-300'
              }`}
            >
              <span>Senior Connect (Q&A with Seniors)</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300">
                Community
              </span>
            </button>

            {/* Mobile Super-Admin Tab (ONLY visible to Super-Admin) */}
            {isSuperAdmin && (
              <button
                onClick={() => {
                  setCurrentView('AdminDashboard');
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between ${
                  currentView === 'AdminDashboard' ? 'bg-amber-500/20 text-amber-300 font-semibold' : 'text-amber-400'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-400" />
                  <span>Admin Dashboard</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-slate-950">
                  PRO
                </span>
              </button>
            )}

            {/* Mobile Admin / Mentor Action */}
            <div className="pt-2 border-t border-slate-800">
              {currentUserRole ? (
                <div className="flex items-center justify-between px-3 py-2 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <span className="text-xs font-semibold text-amber-300">
                    {isSuperAdmin ? 'Owner: Aryan' : `Mentor: ${loggedInUsername || loggedInSenior?.username || 'Senior'}`}
                  </span>
                  <button
                    onClick={() => {
                      handleAdminLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="text-xs text-rose-300 font-bold hover:underline"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setShowLoginModal(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-teal-400 bg-teal-500/10 flex items-center gap-1.5"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Login</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Admin / Mentor Mode Global Banner */}
      {currentUserRole && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2.5 text-xs text-amber-950 sticky top-16 z-30 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="font-bold text-amber-950">
                {isSuperAdmin
                  ? 'Admin Mode Active (Owner: Aryan · Super-Admin):'
                  : `Senior Mentor Mode Active (Mentor: ${loggedInUsername || loggedInSenior?.username || 'Senior'}):`}
              </span>
              <span className="text-amber-900 hidden md:inline">
                {isSuperAdmin
                  ? 'You can add resources, publish senior replies to student questions, and manage local listings.'
                  : 'You have verified mentor permissions to add/edit study resources, local spots, and reply to student questions.'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setCurrentView('SeniorConnect');
                  setSeniorFilter('unanswered');
                }}
                className="px-2.5 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 shadow-xs"
              >
                <MessageSquareText className="w-3 h-3" />
                <span>Answer Questions</span>
              </button>
              <button
                onClick={() => {
                  setCurrentView('FirstYearGuide');
                  setGuideTab('study');
                  setIsNewMaterial(true);
                  setEditingMaterial({
                    title: '',
                    subject: '',
                    semester: 1,
                    type: 'Handwritten Notes',
                    year: '2025-2026',
                    contributor: 'Aryan Saxena (Admin)',
                    fileSize: '12.0 MB',
                    pages: 45,
                    topicsInput: 'Chapter Breakdown, Solved Examples'
                  });
                }}
                className="px-2.5 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 shadow-xs"
              >
                <Plus className="w-3 h-3" />
                <span>+ Notes</span>
              </button>
              <button
                onClick={() => {
                  setCurrentView('FirstYearGuide');
                  setGuideTab('study');
                  setIsNewMaterial(true);
                  setEditingMaterial({
                    title: '',
                    subject: '',
                    semester: 1,
                    type: 'Question Paper (PYQ)',
                    year: '2024-2025',
                    contributor: 'Aryan Saxena (Admin)',
                    fileSize: '7.2 MB',
                    pages: 12,
                    topicsInput: 'Mid-Sem, End-Sem Solutions'
                  });
                }}
                className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 shadow-xs"
              >
                <Plus className="w-3 h-3" />
                <span>+ PYQ</span>
              </button>
              <button
                onClick={() => {
                  setCurrentView('LocalFinder');
                  setIsNewBusiness(true);
                  setEditingBusiness({
                    name: '',
                    category: businessCategory === 'all' ? 'tiffin' : businessCategory,
                    location: 'Near College Gate, Vidisha',
                    distance: '250m from Campus',
                    priceMonthly: 1800,
                    priceDisplay: '₹1,800/mo',
                    pricePerPiece: '',
                    isVeg: true,
                    hasJain: false,
                    phone: '+91 98260 00000',
                    whatsapp: '919826000000',
                    description: '',
                    timing: '8:00 AM – 9:00 PM',
                    serviceTagsInput: 'Student Verified',
                    featuresInput: 'Free Hostel Delivery'
                  });
                }}
                className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 shadow-xs"
              >
                <Plus className="w-3 h-3" />
                <span>+ Place</span>
              </button>
              <button
                onClick={handleAdminLogout}
                className="text-rose-700 hover:text-rose-900 font-bold underline text-[11px] ml-1"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Results Alert Bar (if search query is typed from any screen) */}
      {searchQuery.trim() && (
        <div className="bg-teal-900/20 border-b border-teal-800/30 px-4 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-900">Search results for:</span>
              <span className="bg-teal-100 text-teal-900 px-2 py-0.5 rounded font-mono font-medium">"{searchQuery}"</span>
              {searchCounts && (
                <span className="text-slate-500 ml-2">
                  ({searchCounts.bizMatches} local services · {searchCounts.notesMatches} study resources)
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setCurrentView('LocalFinder');
                }}
                className="text-teal-700 hover:text-teal-900 font-medium underline"
              >
                View in Local Finder
              </button>
              <span className="text-slate-300">|</span>
              <button
                onClick={() => {
                  setCurrentView('FirstYearGuide');
                  setGuideTab('study');
                }}
                className="text-teal-700 hover:text-teal-900 font-medium underline"
              >
                View in Notes
              </button>
              <button
                onClick={() => setSearchQuery('')}
                className="ml-3 text-slate-500 hover:text-slate-800"
              >
                Clear Search
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Body */}
      <main className="flex-1">
        {/* =========================================================================
            SCREEN 1: HOMEPAGE
           ========================================================================= */}
        {currentView === 'Home' && (
          <div>
            {/* HERO SECTION with Deep Navy Gradient */}
            <section className="bg-gradient-to-b from-[#0B132B] via-[#101D42] to-[#1C2541] text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
              <div className="max-w-4xl mx-auto text-center">
                {/* Location kicker */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-teal-400 text-xs font-medium mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>College Campus & Vidisha City Edition · Updated for 2026 Batch</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                  {currentUserRole === 'superadmin' ? (
                    <>
                      <span>Welcome </span>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
                        Owner: Aryan!
                      </span>
                      <br className="hidden sm:inline" />
                      <span className="text-amber-200/90 block text-2xl sm:text-3xl mt-2 font-bold tracking-normal opacity-95">
                        Campus Master Control & Directory
                      </span>
                    </>
                  ) : currentUserRole === 'mentor' ? (
                    <>
                      <span>Welcome </span>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-indigo-300">
                        Mentor: {loggedInUsername || loggedInSenior?.username || 'Senior'}!
                      </span>
                      <br className="hidden sm:inline" />
                      <span className="text-purple-200/90 block text-2xl sm:text-3xl mt-2 font-bold tracking-normal opacity-95">
                        Senior Mentor & Guidance Hub
                      </span>
                    </>
                  ) : studentProfile ? (
                    <>
                      <span>Welcome to College, </span>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-teal-400 to-indigo-300">
                        {studentProfile.name.split(' ')[0]}!
                      </span>
                      <br className="hidden sm:inline" />
                      <span className="text-teal-200 block text-2xl sm:text-3xl mt-2 font-bold tracking-normal opacity-95">
                        We've Got You Covered.
                      </span>
                    </>
                  ) : (
                    <>
                      New to College? <br className="hidden sm:inline" />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-teal-400 to-indigo-300">
                        We've Got You Covered.
                      </span>
                    </>
                  )}
                </h1>

                {/* Personalized Badge */}
                {currentUserRole === 'superadmin' ? (
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-semibold mb-6 shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                    <span>Owner: Aryan · Master Administrator Privileges Active</span>
                  </div>
                ) : currentUserRole === 'mentor' ? (
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/35 text-purple-300 text-xs font-semibold mb-6 shadow-sm">
                    <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                    <span>Mentor: {loggedInUsername || loggedInSenior?.username || 'Senior'} · Verified Senior Mentor</span>
                  </div>
                ) : studentProfile ? (
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/15 border border-teal-500/35 text-teal-300 text-xs font-semibold mb-6 shadow-sm">
                    <UserCheck className="w-3.5 h-3.5 text-teal-400" />
                    <span>{studentProfile.year} · {studentProfile.branch} · From {studentProfile.hometown}</span>
                  </div>
                ) : null}

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
                  Find your favourite food spots, discover campus secrets, prepare for exams with topper notes, and make the absolute most of college life.
                </p>

                {/* Hero Search Box */}
                <div className="max-w-2xl mx-auto relative mb-6">
                  <div className="flex items-center bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200 p-1.5 focus-within:ring-2 focus-within:ring-teal-400">
                    <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                    <input
                      type="text"
                      placeholder="Search notes, tiffin, gyms, faculty, spots..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          setCurrentView('LocalFinder');
                        }
                      }}
                      className="w-full px-3 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        setCurrentView('LocalFinder');
                      }}
                      className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg transition-colors shrink-0 shadow-sm"
                    >
                      Search
                    </button>
                  </div>
                  {/* Search suggestions tags */}
                  <div className="flex items-center justify-center gap-2 mt-3 text-xs text-slate-400 flex-wrap">
                    <span className="text-slate-500">Popular:</span>
                    <button
                      onClick={() => {
                        setSearchQuery('tiffin');
                        setCurrentView('LocalFinder');
                      }}
                      className="hover:text-teal-300 transition-colors underline decoration-slate-600 underline-offset-2"
                    >
                      Hostel Tiffin
                    </button>
                    <span>·</span>
                    <button
                      onClick={() => {
                        setSearchQuery('hostel');
                        setCurrentView('LocalFinder');
                        setBusinessCategory('hostel');
                      }}
                      className="hover:text-teal-300 transition-colors underline decoration-slate-600 underline-offset-2"
                    >
                      Private Hostels & PGs
                    </button>
                    <span>·</span>
                    <button
                      onClick={() => {
                        setSearchQuery('stationery');
                        setCurrentView('LocalFinder');
                        setBusinessCategory('stationery');
                      }}
                      className="hover:text-teal-300 transition-colors underline decoration-slate-600 underline-offset-2"
                    >
                      Drafters & Stationery
                    </button>
                    <span>·</span>
                    <button
                      onClick={() => {
                        setSearchQuery('laundry');
                        setCurrentView('LocalFinder');
                        setBusinessCategory('laundry');
                      }}
                      className="hover:text-teal-300 transition-colors underline decoration-slate-600 underline-offset-2"
                    >
                      Laundry & Press
                    </button>
                    <span>·</span>
                    <button
                      onClick={() => {
                        setSearchQuery('C Programming');
                        setCurrentView('FirstYearGuide');
                        setGuideTab('study');
                      }}
                      className="hover:text-teal-300 transition-colors underline decoration-slate-600 underline-offset-2"
                    >
                      C Programming Notes
                    </button>
                    <span>·</span>
                    <button
                      onClick={() => {
                        setCurrentView('FirstYearGuide');
                        setGuideTab('survival');
                      }}
                      className="hover:text-teal-300 transition-colors underline decoration-slate-600 underline-offset-2"
                    >
                      75% Attendance Hack
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* QUICK ACCESS GRID (8 clickable cards including Hostels & PGs and Stationery Shops) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3.5">
                {/* 1. Food & Tiffins */}
                <div
                  onClick={() => {
                    setCurrentView('LocalFinder');
                    setBusinessCategory('tiffin');
                  }}
                  className="bg-white p-3.5 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-teal-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                    Food & Tiffins
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Monthly pure veg mess
                  </p>
                </div>

                {/* 2. Hostels & PGs (Feature 2) */}
                <div
                  onClick={() => {
                    setCurrentView('LocalFinder');
                    setBusinessCategory('hostel');
                  }}
                  className="bg-white p-3.5 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-blue-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    Hostels & PGs
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Private & independent PGs
                  </p>
                </div>

                {/* 3. Stationery Shops (Feature 3) */}
                <div
                  onClick={() => {
                    setCurrentView('LocalFinder');
                    setBusinessCategory('stationery');
                  }}
                  className="bg-white p-3.5 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-amber-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    Stationery & Tools
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Drafters, sheets & books
                  </p>
                </div>

                {/* 4. Laundry & Ironing */}
                <div
                  onClick={() => {
                    setCurrentView('LocalFinder');
                    setBusinessCategory('laundry');
                  }}
                  className="bg-white p-3.5 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-cyan-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <Shirt className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
                    Laundry & Press
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    ₹5/pc iron & wash packs
                  </p>
                </div>

                {/* 5. Gyms & Fitness */}
                <div
                  onClick={() => {
                    setCurrentView('LocalFinder');
                    setBusinessCategory('gym');
                  }}
                  className="bg-white p-3.5 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-indigo-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <Dumbbell className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    Gyms & Fitness
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Student plans from ₹800
                  </p>
                </div>

                {/* 6. 1st Year Notes */}
                <div
                  onClick={() => {
                    setCurrentView('FirstYearGuide');
                    setGuideTab('study');
                    setStudyTypeFilter('Handwritten Notes');
                  }}
                  className="bg-white p-3.5 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-emerald-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                    1st-Year Notes
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Topper handwritten copies
                  </p>
                </div>

                {/* 7. Question Papers */}
                <div
                  onClick={() => {
                    setCurrentView('FirstYearGuide');
                    setGuideTab('study');
                    setStudyTypeFilter('Question Paper (PYQ)');
                  }}
                  className="bg-white p-3.5 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-amber-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <FileText className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    PYQ Papers
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Solved 5-year archives
                  </p>
                </div>

                {/* 8. Senior Connect */}
                <div
                  onClick={() => {
                    setCurrentView('SeniorConnect');
                  }}
                  className="bg-white p-3.5 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-purple-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <MessageSquareText className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 group-hover:text-purple-600 transition-colors flex items-center gap-1">
                    <span>Senior Connect</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Ask 3rd/4th-year seniors
                  </p>
                </div>
              </div>
            </section>

            {/* FEED SECTION: Trending Recommendations & Upcoming Events */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Trending Student Recommendations (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <span>Trending Campus Recommendations</span>
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Crowdsourced insider tips and hidden gems from 2nd, 3rd, and 4th-year seniors
                      </p>
                    </div>
                    <button
                      onClick={() => showToast('Recommendation submission form opened!')}
                      className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 shrink-0"
                    >
                      <span>Share a Tip</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {MOCK_RECOMMENDATIONS.map((rec) => (
                      <div
                        key={rec.id}
                        className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-sm hover:border-slate-300 transition-all"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-xs text-slate-500 mb-1">
                              <span>{rec.category}</span>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span>{rec.location}</span>
                            </div>
                            <h3 className="text-base font-bold text-slate-900">
                              {rec.title}
                            </h3>
                          </div>
                          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-700 shrink-0">
                            <ThumbsUp className="w-3.5 h-3.5 text-teal-600" />
                            <span className="tabular-nums font-bold">{rec.upvotes}</span>
                          </div>
                        </div>

                        <p className="text-sm text-slate-600 mt-3 leading-relaxed bg-slate-50/70 p-3 rounded-lg border border-slate-100">
                          "{rec.tip}"
                        </p>

                        <div className="flex items-center justify-between mt-3 pt-2 text-xs text-slate-400">
                          <div className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5" />
                            <span>Submitted by {rec.author} ({rec.year})</span>
                          </div>
                          <button
                            onClick={() => showToast(`Thanks for upvoting ${rec.title}!`)}
                            className="text-teal-600 hover:text-teal-700 font-semibold flex items-center gap-1"
                          >
                            <span>Helpful</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Banner CTA: First Year Survival Guide */}
                  <div className="bg-gradient-to-r from-slate-900 to-[#101D42] text-white p-6 rounded-2xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-teal-400 font-semibold tracking-wide uppercase mb-1">
                        First Year Academic Hub
                      </div>
                      <h4 className="text-base font-bold text-white">
                        Worried about the 75% Attendance Rule & Exams?
                      </h4>
                      <p className="text-xs text-slate-300 mt-1 max-w-md">
                        Use our interactive attendance safety calculator and browse official semester 1 handwritten notes.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setCurrentView('FirstYearGuide');
                        setGuideTab('survival');
                      }}
                      className="px-4 py-2.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-xs rounded-xl shrink-0 transition-colors shadow-sm"
                    >
                      Open Survival Guide
                    </button>
                  </div>
                </div>

                {/* Right Column: Upcoming Events (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="pb-2 border-b border-slate-200">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <span>Upcoming Campus Events</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Don't miss club inductions, hackathons, and sports fixtures
                    </p>
                  </div>

                  <div className="space-y-4">
                    {MOCK_EVENTS.map((event) => {
                      const isRsvpd = !!rsvpEvents[event.id];
                      return (
                        <div
                          key={event.id}
                          className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-center justify-between gap-2 mb-2 text-xs text-slate-500">
                            <span className="font-semibold text-teal-700">{event.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {event.date}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-slate-900 mb-2">
                            {event.title}
                          </h3>

                          <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                            {event.description}
                          </p>

                          <div className="space-y-1 text-xs text-slate-500 mb-4 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                            <div className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              <span>{event.venue}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                            <span className="text-xs text-slate-500 tabular-nums">
                              <strong>{event.rsvps + (isRsvpd ? 1 : 0)}</strong> students going
                            </span>
                            <button
                              onClick={() => handleRSVP(event.id, event.title)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                                isRsvpd
                                  ? 'bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100'
                                  : 'bg-slate-900 text-white hover:bg-slate-800'
                              }`}
                            >
                              {isRsvpd ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                                  <span>RSVP Confirmed</span>
                                </>
                              ) : (
                                <span>RSVP Now</span>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Quick Card: Featured Local Business Spotlight */}
                  <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                    <div className="text-xs text-slate-500 mb-1">Spotlight of the Week</div>
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">Maa Annapurna Tiffin</h4>
                      <span className="text-xs font-semibold text-emerald-700">₹2,100/mo</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Rated 4.8/5 by 140+ students. Delivers warm home thali right to hostel gates.
                    </p>
                    <button
                      onClick={() => {
                        setCurrentView('LocalFinder');
                        setBusinessCategory('tiffin');
                      }}
                      className="mt-3 text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1"
                    >
                      <span>Explore all 7 verified messes & gyms</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* =========================================================================
            SCREEN 2: FIRST-YEAR GUIDE & ACADEMIC HUB
           ========================================================================= */}
        {currentView === 'FirstYearGuide' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Header Title with Editorial Styling */}
            <div className="mb-8">
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                Semester 1 & 2 Blueprint
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                First-Year Guide & Academic Hub
              </h1>
              <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
                Everything you need to navigate college life with confidence — attendance rules, hostel survival strategies, syllabus notes, and previous year exam questions (PYQs).
              </p>
            </div>

            {/* TAB SELECTOR: Survival Guide vs Study Materials */}
            <div className="flex items-center gap-2 p-1.5 bg-slate-200/80 rounded-xl max-w-md mb-8">
              <button
                onClick={() => setGuideTab('survival')}
                className={`flex-1 py-2 px-4 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  guideTab === 'survival'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>Survival Guide & Hacks</span>
              </button>
              <button
                onClick={() => setGuideTab('study')}
                className={`flex-1 py-2 px-4 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  guideTab === 'study'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <span>Study Materials & PYQs</span>
              </button>
            </div>

            {/* TAB 1: SURVIVAL GUIDE */}
            {guideTab === 'survival' && (
              <div className="space-y-8">
                {/* ATTENDANCE SAFETY CALCULATOR WIDGET */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <Calculator className="w-5 h-5 text-teal-600" />
                        <span>Interactive 75% Attendance Safety Calculator</span>
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Test your subject attendance and know exactly how many lectures you can safely bunk or must attend.
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-500">Current Status</div>
                      <div
                        className={`text-2xl font-black tabular-nums ${
                          attendanceAdvice.safe ? 'text-teal-600' : 'text-rose-600'
                        }`}
                      >
                        {attendancePercentage}%
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {/* Controls */}
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                          <span>Total Classes Conducted:</span>
                          <span className="font-bold tabular-nums">{classesHeld}</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="80"
                          value={classesHeld}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setClassesHeld(val);
                            if (classesAttended > val) setClassesAttended(val);
                          }}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                          <span>Classes You Attended:</span>
                          <span className="font-bold tabular-nums">{classesAttended}</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max={classesHeld}
                          value={classesAttended}
                          onChange={(e) => setClassesAttended(Number(e.target.value))}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                        />
                      </div>
                    </div>

                    {/* Result Output Card */}
                    <div
                      className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                        attendanceAdvice.safe
                          ? 'bg-teal-50/70 border-teal-200 text-teal-900'
                          : 'bg-rose-50/70 border-rose-200 text-rose-900'
                      }`}
                    >
                      {attendanceAdvice.safe ? (
                        <CheckCircle2 className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider mb-1">
                          {attendanceAdvice.safe ? 'Safe from Debarment' : 'Debarment Risk Warning'}
                        </div>
                        <p className="text-xs leading-relaxed">
                          {attendanceAdvice.message}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-2">
                          Note: In college, medical certificates require submitting within 3 working days of resumption to the HOD office.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 6 Core Survival Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Pillar 1 */}
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="text-xs font-semibold text-teal-700">01. Academic Protocol</div>
                    <h3 className="text-base font-bold text-slate-900">
                      The Strict 75% Attendance Rule
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      University ERP recalculates attendance every Friday. If you drop below 65%, even medical slips are scrutinized. Always keep a buffer of 4 extra classes before mid-sems.
                    </p>
                    <div className="pt-2 text-xs font-medium text-slate-500 border-t border-slate-100">
                      Tip: Don't miss the 1st lecture on Monday morning; professors mark proxies strictly.
                    </div>
                  </div>

                  {/* Pillar 2 */}
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="text-xs font-semibold text-teal-700">02. Hostel & Curfew</div>
                    <h3 className="text-base font-bold text-slate-900">
                      Hostel Gate In-Time & Night Outs
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Standard hostel gate closing time is 9:30 PM. For weekend night-outs, apply on the warden portal 24 hours prior with parent SMS confirmation.
                    </p>
                    <div className="pt-2 text-xs font-medium text-slate-500 border-t border-slate-100">
                      Emergency: Keep the chief warden's office landline and security gate guard number saved.
                    </div>
                  </div>

                  {/* Pillar 3 */}
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="text-xs font-semibold text-teal-700">03. Digital Infrastructure</div>
                    <h3 className="text-base font-bold text-slate-900">
                      Campus Wi-Fi & Student Portal Access
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Collect your official LDAP login credentials from the Computer Center (Block 2). Set up 802.1x enterprise network on your laptop and phone.
                    </p>
                    <div className="pt-2 text-xs font-medium text-slate-500 border-t border-slate-100">
                      Hack: Use IEEE Xplore & NPTEL access through campus intranet for free research papers.
                    </div>
                  </div>

                  {/* Pillar 4 */}
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="text-xs font-semibold text-teal-700">04. Grading & SGPA</div>
                    <h3 className="text-base font-bold text-slate-900">
                      Internal Marks & End-Sem Split
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Overall course grade is 30% Mid-Semesters, 10% Quizzes/Assignments, 10% Attendance, and 50% End-Sem Examination. Never skip mid-sems!
                    </p>
                    <div className="pt-2 text-xs font-medium text-slate-500 border-t border-slate-100">
                      Benchmark: Target 8.0+ SGPA in 1st year because subjects get tougher in 2nd year.
                    </div>
                  </div>

                  {/* Pillar 5 */}
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="text-xs font-semibold text-teal-700">05. Lab & Workshop</div>
                    <h3 className="text-base font-bold text-slate-900">
                      Lab Practical Records & Viva Strategy
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Always get your lab manual signed by the lab assistant within the same week. Unsigned records cause panic in external examiner viva.
                    </p>
                    <div className="pt-2 text-xs font-medium text-slate-500 border-t border-slate-100">
                      Safety: Heavy workshop carpentry & smithy requires leather shoes and apron.
                    </div>
                  </div>

                  {/* Pillar 6 */}
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                    <div className="text-xs font-semibold text-teal-700">06. Mentorship & Clubs</div>
                    <h3 className="text-base font-bold text-slate-900">
                      Connecting with 3rd/4th Year Seniors
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Join technical clubs (Robotics, WebDev, SAE, Debate) in October. Seniors share previous question patterns and interview referral tips.
                    </p>
                    <div className="pt-2 text-xs font-medium text-slate-500 border-t border-slate-100">
                      Rule of thumb: Be respectful, ask specific questions rather than vague "help me".
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: STUDY MATERIALS & PYQS */}
            {guideTab === 'study' && (
              <div className="space-y-6">
                {/* Filter Bar */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-semibold text-slate-500 mr-2 flex items-center gap-1">
                      <Filter className="w-3.5 h-3.5" />
                      Filter Type:
                    </span>
                    {['all', 'Handwritten Notes', 'Question Paper (PYQ)', 'Lecture Notes', 'Lab Manual'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setStudyTypeFilter(type)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                          studyTypeFilter === type
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {type === 'all' ? 'All Materials' : type}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-xs text-slate-500 tabular-nums">
                      Showing <strong>{filteredStudyMaterials.length}</strong> resources
                    </div>

                    {canManageContent && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setIsNewMaterial(true);
                            setEditingMaterial({
                              title: '',
                              subject: '',
                              semester: 1,
                              type: 'Handwritten Notes',
                              year: '2025-2026',
                              contributor: 'Aryan Saxena (Admin)',
                              fileSize: '12.0 MB',
                              pages: 54,
                              topicsInput: 'Syllabus Summary, Model Solved Questions, Viva Voce Bank'
                            });
                          }}
                          className="px-3 py-1.5 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ Add Study Notes</span>
                        </button>
                        <button
                          onClick={() => {
                            setIsNewMaterial(true);
                            setEditingMaterial({
                              title: '',
                              subject: '',
                              semester: 1,
                              type: 'Question Paper (PYQ)',
                              year: '2024-2025',
                              contributor: 'Aryan Saxena (Admin)',
                              fileSize: '6.5 MB',
                              pages: 14,
                              topicsInput: 'Mid-Sem Solved Paper, End-Sem Marking Scheme'
                            });
                          }}
                          className="px-3 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ Add Question Paper</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Grid of Study Materials */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredStudyMaterials.map((material) => (
                    <div
                      key={material.id}
                      className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                    >
                      <div>
                        {/* Quiet Unboxed Metadata & Admin Actions */}
                        <div className="text-xs text-slate-500 mb-1.5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-teal-700">{material.type}</span>
                            <span>Sem {material.semester}</span>
                          </div>

                          {canManageContent && (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => {
                                  setIsNewMaterial(false);
                                  setEditingMaterial({
                                    ...material,
                                    topicsInput: material.topics.join(', ')
                                  });
                                }}
                                className="p-1.5 rounded text-slate-400 hover:text-teal-600 hover:bg-slate-100 transition-colors cursor-pointer"
                                title="Edit this resource"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteMaterial(material.id, material.title)}
                                className="p-1.5 rounded text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                                title="Delete this resource permanently"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                        <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                          {material.title}
                        </h3>

                        <div className="text-xs text-slate-500 mb-3">
                          <span>{material.subject}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{material.contributor}</span>
                        </div>

                        {/* Topics list */}
                        <div className="space-y-1 mb-4 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          <div className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1">
                            Key Contents:
                          </div>
                          {material.topics.slice(0, 3).map((topic, i) => (
                            <div key={i} className="text-xs text-slate-600 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                              <span className="truncate">{topic}</span>
                            </div>
                          ))}
                          {material.topics.length > 3 && (
                            <div className="text-[11px] text-teal-600 font-medium">
                              +{material.topics.length - 3} more topics included
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-3 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                          <span>{material.pages} Pages · {material.fileSize}</span>
                          <span className="tabular-nums font-medium text-slate-600">
                            {material.downloads} downloads
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setPreviewMaterial(material)}
                            className="w-full py-2 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Preview</span>
                          </button>
                          <button
                            onClick={() => handleDownload(material)}
                            className="w-full py-2 px-3 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            SCREEN 3: LOCAL FINDER (Tiffins, Gyms, Laundry & Ironing, Hangouts)
           ========================================================================= */}
        {currentView === 'LocalFinder' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Page Header */}
            <div className="mb-8">
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
                Student Verified Directory
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Local Finder: Tiffins, Gyms & Laundry
              </h1>
              <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
                Find dependable monthly tiffin services, budget student gyms, ironing press stalls, and laundry wash packages in Vidisha. Every listing is reviewed by campus hostellers.
              </p>
            </div>

            {/* FILTER TOOLBAR (Segmented controls, price cap, veg toggle, laundry sub-filter) */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm mb-8 space-y-4">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                {/* Category tabs */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full">
                  <button
                    onClick={() => {
                      setBusinessCategory('all');
                      setLaundryTagFilter('all');
                      setHostelTagFilter('all');
                      setStationeryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      businessCategory === 'all'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All Services ({businesses.length})
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('tiffin');
                      setLaundryTagFilter('all');
                      setHostelTagFilter('all');
                      setStationeryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      businessCategory === 'tiffin'
                        ? 'bg-white text-teal-900 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Utensils className="w-3.5 h-3.5 text-teal-600" />
                    <span>Tiffin Services</span>
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('hostel');
                      setLaundryTagFilter('all');
                      setHostelTagFilter('all');
                      setStationeryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      businessCategory === 'hostel'
                        ? 'bg-white text-blue-900 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>Hostels & PGs</span>
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('stationery');
                      setLaundryTagFilter('all');
                      setHostelTagFilter('all');
                      setStationeryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      businessCategory === 'stationery'
                        ? 'bg-white text-amber-900 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <PenTool className="w-3.5 h-3.5 text-amber-600" />
                    <span>Stationery Shops</span>
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('laundry');
                      setLaundryTagFilter('all');
                      setHostelTagFilter('all');
                      setStationeryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      businessCategory === 'laundry'
                        ? 'bg-white text-teal-900 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Shirt className="w-3.5 h-3.5 text-teal-600" />
                    <span>Laundry & Ironing</span>
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('gym');
                      setLaundryTagFilter('all');
                      setHostelTagFilter('all');
                      setStationeryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      businessCategory === 'gym'
                        ? 'bg-white text-slate-900 shadow-sm font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Dumbbell className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Student Gyms</span>
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('hangout');
                      setLaundryTagFilter('all');
                      setHostelTagFilter('all');
                      setStationeryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      businessCategory === 'hangout'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Tea & Hangouts
                  </button>
                </div>

                {/* Secondary Filters: Veg Only & Price Caps */}
                <div className="flex items-center gap-2 flex-wrap">
                  {/* Veg filter only relevant for food */}
                  {(businessCategory === 'all' || businessCategory === 'tiffin' || businessCategory === 'hangout') && (
                    <button
                      onClick={() => setFilterVegOnly(!filterVegOnly)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${
                        filterVegOnly
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          filterVegOnly ? 'bg-emerald-600' : 'bg-slate-300'
                        }`}
                      />
                      <span>Pure Veg Only</span>
                    </button>
                  )}

                  <button
                    onClick={() => setFilterMaxPrice(filterMaxPrice === 2000 ? null : 2000)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      filterMaxPrice === 2000
                        ? 'bg-teal-50 text-teal-800 border-teal-300 font-semibold'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    Under ₹2,000/mo
                  </button>

                  {(filterVegOnly || filterMaxPrice !== null || searchQuery || laundryTagFilter !== 'all' || hostelTagFilter !== 'all' || stationeryTagFilter !== 'all') && (
                    <button
                      onClick={() => {
                        setFilterVegOnly(false);
                        setFilterMaxPrice(null);
                        setLaundryTagFilter('all');
                        setHostelTagFilter('all');
                        setStationeryTagFilter('all');
                        setSearchQuery('');
                      }}
                      className="px-2.5 py-1.5 text-xs text-rose-600 hover:text-rose-700 underline font-medium"
                    >
                      Reset Filters
                    </button>
                  )}
                </div>
              </div>

              {/* Sub-Filters specific to Laundry & Ironing */}
              {businessCategory === 'laundry' && (
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5 text-teal-600" />
                    Service Type:
                  </span>
                  {[
                    { key: 'all', label: 'All Services' },
                    { key: 'ironing', label: 'Ironing Only' },
                    { key: 'wash', label: 'Wash & Iron Packages' },
                    { key: 'pickup', label: 'Free Pickup/Delivery' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setLaundryTagFilter(tab.key as any)}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                        laundryTagFilter === tab.key
                          ? 'bg-teal-600 text-white font-semibold shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Sub-Filters specific to Hostels & PGs (Feature 2) */}
              {businessCategory === 'hostel' && (
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5 text-blue-600" />
                    Accommodation Type:
                  </span>
                  {[
                    { key: 'all', label: 'All Hostels & PGs' },
                    { key: 'private', label: 'Private Hostels' },
                    { key: 'independent', label: 'Independent PGs' },
                    { key: 'mess', label: 'Mess / Meals Included' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setHostelTagFilter(tab.key as any)}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                        hostelTagFilter === tab.key
                          ? 'bg-blue-600 text-white font-semibold shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Sub-Filters specific to Stationery Shops (Feature 3) */}
              {businessCategory === 'stationery' && (
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5 text-amber-600" />
                    Supplies & Services:
                  </span>
                  {[
                    { key: 'all', label: 'All Stationery' },
                    { key: 'drafters', label: 'Drafters & Drawing Tools' },
                    { key: 'textbooks', label: 'Engineering Textbooks' },
                    { key: 'xerox', label: 'Print, Xerox & Lab Files' }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setStationeryTagFilter(tab.key as any)}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                        stationeryTagFilter === tab.key
                          ? 'bg-amber-600 text-white font-semibold shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* RESULTS COUNT & SAVED LIST TOGGLE */}
            <div className="flex items-center justify-between mb-6 text-xs text-slate-500">
              <span className="tabular-nums">
                Found <strong>{filteredBusinesses.length}</strong> matching spot{filteredBusinesses.length === 1 ? '' : 's'}
                {businessCategory === 'laundry' && ' in Laundry & Ironing'}
                {businessCategory === 'hostel' && ' in Hostels & PGs'}
                {businessCategory === 'stationery' && ' in Stationery & Tools'}
              </span>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-slate-400">
                  ⭐ Student verified recommendations
                </span>

                {canManageContent && (
                  <button
                    onClick={() => {
                      setIsNewBusiness(true);
                      const cat = businessCategory === 'all' ? 'tiffin' : businessCategory;
                      setEditingBusiness({
                        name: '',
                        category: cat,
                        location: 'College Road, Vidisha',
                        distance: '200m from Campus',
                        priceMonthly: cat === 'hostel' ? 4500 : cat === 'laundry' ? 450 : cat === 'gym' ? 700 : cat === 'stationery' ? 0 : 2000,
                        priceDisplay: cat === 'hostel' ? '₹4,500/mo (Food Included)' : cat === 'laundry' ? '₹450/month' : cat === 'gym' ? '₹700/mo' : cat === 'stationery' ? 'Drafters & Sheets' : '₹2,000/mo',
                        pricePerPiece: cat === 'hostel' ? 'Double Sharing' : cat === 'laundry' ? '₹5 per piece' : cat === 'stationery' ? 'Mini Drafter: ₹280' : '',
                        isVeg: true,
                        hasJain: false,
                        phone: '+91 98260 00000',
                        whatsapp: '919826000000',
                        description: '',
                        timing: '8:00 AM – 9:00 PM',
                        serviceTagsInput: cat === 'hostel' ? 'Private Hostel, Mess Included, Double Sharing' : cat === 'stationery' ? 'Drafters & Drawing Tools, Lab Records, Casio Calculators' : cat === 'laundry' ? 'Wash & Iron, Free Pickup/Delivery' : 'Student Verified',
                        featuresInput: cat === 'hostel' ? '3-Time Mess Included, Wi-Fi, RO Water' : cat === 'stationery' ? 'Casio 991ES, Lab Manuals, Chart Papers' : cat === 'laundry' ? '24hr Turnaround, Eco Detergent' : 'Hostel Gate Delivery, Hot Roti'
                      });
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      + Add New {businessCategory === 'tiffin' ? 'Tiffin' : businessCategory === 'hostel' ? 'Hostel / PG' : businessCategory === 'stationery' ? 'Stationery Shop' : businessCategory === 'gym' ? 'Gym' : businessCategory === 'laundry' ? 'Laundry Shop' : 'Local Place'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* BUSINESS CARDS GRID */}
            {filteredBusinesses.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <Shirt className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-900">No matching services found</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Try clearing your filters or search query to see all verified college spots.
                </p>
                <button
                  onClick={() => {
                    setFilterVegOnly(false);
                    setFilterMaxPrice(null);
                    setLaundryTagFilter('all');
                    setBusinessCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800"
                >
                  Show All Services
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBusinesses.map((biz) => {
                  const isBookmarked = bookmarkedBizIds.includes(biz.id);
                  return (
                    <div
                      key={biz.id}
                      className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                    >
                      <div className="p-5">
                        {/* Top Line: Category & Admin / Bookmark */}
                        <div className="flex items-center justify-between gap-2 mb-2 text-xs">
                          <div className="text-slate-500 flex items-center gap-1.5">
                            <span className="font-semibold text-teal-700 uppercase tracking-wider text-[11px]">
                              {biz.category === 'tiffin'
                                ? 'Tiffin Service'
                                : biz.category === 'gym'
                                ? 'Fitness & Gym'
                                : biz.category === 'laundry'
                                ? 'Laundry & Ironing'
                                : biz.category === 'hostel'
                                ? 'Hostel & PG'
                                : biz.category === 'stationery'
                                ? 'Stationery & Supplies'
                                : 'Tea & Hangout'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{biz.distance}</span>
                          </div>

                          <div className="flex items-center gap-1">
                            {canManageContent && (
                              <>
                                <button
                                  onClick={() => {
                                    setIsNewBusiness(false);
                                    setEditingBusiness({
                                      ...biz,
                                      serviceTagsInput: biz.serviceTags?.join(', ') || '',
                                      featuresInput: biz.features?.join(', ') || ''
                                    });
                                  }}
                                  className="p-1.5 rounded text-slate-400 hover:text-teal-600 hover:bg-slate-100 transition-colors cursor-pointer"
                                  title="Edit Place Details"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeletePlace(biz.id, biz.name)}
                                  className="p-1.5 rounded text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                                  title="Delete Place permanently"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => toggleBookmark(biz.id, biz.name)}
                              className="text-slate-400 hover:text-teal-600 transition-colors p-1"
                              title={isBookmarked ? 'Saved to bookmarks' : 'Bookmark this spot'}
                            >
                              {isBookmarked ? (
                                <BookmarkCheck className="w-4 h-4 text-teal-600 fill-teal-100" />
                              ) : (
                                <Bookmark className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Business Name */}
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                          {biz.name}
                        </h3>

                        {/* Location Subtitle */}
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 mb-2.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{biz.location}</span>
                        </div>

                        {/* Service Tags (e.g. Ironing Only, Wash & Iron, Free Pickup/Delivery) */}
                        {biz.serviceTags && biz.serviceTags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {biz.serviceTags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-teal-50 text-teal-800 border border-teal-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Pricing & Rating Row */}
                        <div className="py-2.5 px-3 bg-slate-50 rounded-xl border border-slate-100 mb-3 space-y-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-[11px] text-slate-400 font-medium">
                                {biz.category === 'laundry' ? 'Rate / Package' : 'Monthly Rate'}
                              </div>
                              <div className="text-sm font-black text-slate-900 tabular-nums">
                                {biz.priceDisplay}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[11px] text-slate-400 font-medium">Rating</div>
                              <div className="text-xs font-bold text-slate-800 flex items-center gap-1 justify-end">
                                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                                <span>{biz.rating}</span>
                                <span className="text-slate-400 font-normal">({biz.reviewCount})</span>
                              </div>
                            </div>
                          </div>

                          {/* Per piece pricing detail if present */}
                          {biz.pricePerPiece && (
                            <div className="pt-1 border-t border-slate-200/60 text-[11px] text-slate-600 flex items-center justify-between">
                              <span className="text-slate-400">Unit Price:</span>
                              <span className="font-semibold text-slate-800">{biz.pricePerPiece}</span>
                            </div>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                          {biz.description}
                        </p>

                        {/* Features List */}
                        <div className="space-y-1.5 mb-2">
                          {biz.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                              <span className="truncate">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Card Bottom CTA Actions */}
                      <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-2">
                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mb-1">
                          <Clock className="w-3 h-3" />
                          <span className="truncate">{biz.timing}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setSelectedBizForWhatsApp(biz)}
                            className="py-2 px-3 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </button>

                          <a
                            href={`tel:${biz.phone}`}
                            onClick={(e) => {
                              showToast(`Calling ${biz.name} at ${biz.phone}...`);
                            }}
                            className="py-2 px-3 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors flex items-center justify-center gap-1.5 text-center"
                          >
                            <Phone className="w-3.5 h-3.5 text-slate-600" />
                            <span>Call Shop</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            SCREEN 3.5: CAMPUS MARKETPLACE (Buy & Sell Used Books, Drafters, Cycles, Coolers)
           ========================================================================= */}
        {currentView === 'Marketplace' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold mb-2">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Campus Marketplace · Student-to-Student Deals</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Buy & Sell Used Campus Gear
                </h1>
                <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
                  Save 60-80% on 1st-year essentials — certified mini-drafters, drawing tubes, engineering physics books, scientific calculators, campus cycles, and hostel coolers.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => {
                    setIsNewMarketplaceItem(true);
                    setEditingMarketplaceItem({
                      title: '',
                      category: 'drafters',
                      price: '',
                      condition: 'Like New',
                      sellerName: currentUserRole === 'superadmin' ? 'Aryan Saxena (Owner)' : loggedInUsername ? `Mentor: ${loggedInUsername}` : (studentProfile?.name || ''),
                      sellerContact: studentProfile?.mobile || '+91 98260 00000',
                      sellerYear: studentProfile?.year || '1st Year',
                      location: 'Campus Hostel',
                      description: ''
                    });
                  }}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>+ Sell Used Item</span>
                </button>
              </div>
            </div>

            {/* Category Filter Pills & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all', label: 'All Items' },
                  { id: 'drafters', label: 'Drafters & Tools' },
                  { id: 'books', label: 'Books & Notes' },
                  { id: 'cycle', label: 'Campus Cycles' },
                  { id: 'electronics', label: 'Calculators & Tech' },
                  { id: 'hostel_gear', label: 'Hostel Coolers & Gear' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setMarketplaceCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      marketplaceCategoryFilter === cat.id
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search drafter, cycle, cooler..."
                  value={marketplaceSearchQuery}
                  onChange={(e) => setMarketplaceSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                {marketplaceSearchQuery && (
                  <button
                    onClick={() => setMarketplaceSearchQuery('')}
                    className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Marketplace Grid */}
            {filteredMarketplaceItems.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
                <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-900">No marketplace listings found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try clearing your search query or post the first listing for fellow students.
                </p>
                <button
                  onClick={() => {
                    setMarketplaceCategoryFilter('all');
                    setMarketplaceSearchQuery('');
                  }}
                  className="text-xs font-semibold text-teal-600 hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredMarketplaceItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Bar: Category badge, condition, price, and Admin/Mentor action buttons */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                            {item.priceDisplay}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-700">
                            {item.condition}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          {canManageContent && (
                            <>
                              <button
                                onClick={() => {
                                  setIsNewMarketplaceItem(false);
                                  setEditingMarketplaceItem(item);
                                }}
                                className="p-1.5 rounded text-slate-400 hover:text-teal-600 hover:bg-slate-100 transition-colors cursor-pointer"
                                title="Edit Listing"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteMarketplaceItem(item.id, item.title)}
                                className="p-1.5 rounded text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                                title="Delete Listing permanently"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-600 mb-4">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Seller:</span>
                          <span className="font-semibold text-slate-800">{item.sellerName} ({item.sellerYear})</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Pickup Location:</span>
                          <span className="text-slate-700 font-medium truncate max-w-[180px]">{item.location}</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-200/60">
                          <span>Posted: {item.postedDate}</span>
                          <span className="text-emerald-700 font-bold">{item.status}</span>
                        </div>
                      </div>
                    </div>

                    {/* Direct Contact Buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      <a
                        href={`https://wa.me/${item.sellerContact.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(item.sellerName)},%20I'm%20interested%20in%20your%20CampusBuddy%20listing:%20${encodeURIComponent(item.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-3 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors flex items-center justify-center gap-1.5 text-center cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${item.sellerContact}`}
                        onClick={() => showToast(`Calling ${item.sellerName} at ${item.sellerContact}...`)}
                        className="py-2 px-3 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors flex items-center justify-center gap-1.5 text-center cursor-pointer"
                      >
                        <Phone className="w-3.5 h-3.5 text-slate-600" />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            SCREEN 4: SENIOR CONNECT (Q&A Community)
           ========================================================================= */}
        {currentView === 'SeniorConnect' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold mb-2">
                  <Users className="w-3.5 h-3.5" />
                  <span>Senior Connect · College Q&A Community</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Ask 3rd & 4th-Year Seniors
                </h1>
                <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
                  Real advice from experienced seniors on attendance policies, tricky faculty, mid-sem exams, lab practicals, placement roadmaps, and hostel survival.
                </p>
              </div>

              {/* Stats Counters */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-center shadow-xs">
                  <div className="text-lg font-black text-slate-900 tabular-nums">
                    {communityQuestions.length}
                  </div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Qs</div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-center shadow-xs">
                  <div className="text-lg font-black text-emerald-600 tabular-nums">
                    {communityQuestions.filter(q => q.answerText).length}
                  </div>
                  <div className="text-[10px] text-emerald-700 uppercase font-semibold">Answered</div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-center shadow-xs">
                  <div className="text-lg font-black text-amber-600 tabular-nums">
                    {communityQuestions.filter(q => !q.answerText).length}
                  </div>
                  <div className="text-[10px] text-amber-700 uppercase font-semibold">Waiting</div>
                </div>
              </div>
            </div>

            {/* FORM: Ask a Question to 3rd/4th Year Seniors (User View - Available to Students) */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Ask a Question to 3rd/4th Year Seniors
                  </h2>
                  <p className="text-xs text-slate-500">
                    Your questions are reviewed and answered directly by verified senior mentors (like Aryan Saxena).
                  </p>
                </div>
              </div>

              <form onSubmit={handleAskQuestion} className="space-y-3.5 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Name & Branch (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Aryan (1st Year CSE) or Ankit (Hostel Block A)"
                    value={newQuestionStudentName}
                    onChange={(e) => setNewQuestionStudentName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Question *
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ask about syllabus difficulty, 75% attendance rule, hostel mess, professors, or exam papers..."
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:bg-white transition-all resize-y"
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-[11px] text-slate-400">
                    💡 Tip: Specific questions about subjects, marks split, or hostel rules receive faster replies.
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-sm flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Question to Seniors</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Filter Tabs & Search Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl">
                <button
                  onClick={() => setSeniorFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    seniorFilter === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All Questions ({communityQuestions.length})
                </button>
                <button
                  onClick={() => setSeniorFilter('answered')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    seniorFilter === 'answered'
                      ? 'bg-white text-emerald-800 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Answered by Seniors ({communityQuestions.filter(q => q.answerText).length})
                </button>
                <button
                  onClick={() => setSeniorFilter('unanswered')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    seniorFilter === 'unanswered'
                      ? 'bg-white text-amber-800 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Waiting for Response ({communityQuestions.filter(q => !q.answerText).length})
                </button>
              </div>

              {canManageContent && (
                <div className="flex items-center gap-1 text-xs text-amber-800 font-semibold bg-amber-500/15 border border-amber-500/30 px-3 py-1.5 rounded-lg">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                  <span>
                    {isSuperAdmin
                      ? 'Super-Admin Mode: You can submit verified senior answers below.'
                      : `Mentor Mode (${loggedInSenior?.name || 'Senior'}): You can submit answers below.`}
                  </span>
                </div>
              )}
            </div>

            {/* FEED: Questions List */}
            <div className="space-y-4">
              {communityQuestions
                .filter((q) => {
                  if (seniorFilter === 'answered') return q.answerText !== null;
                  if (seniorFilter === 'unanswered') return q.answerText === null;
                  return true;
                })
                .map((q) => {
                  const hasAnswer = Boolean(q.answerText);
                  const isUpvoted = upvotedQuestionIds.includes(q.id);

                  return (
                    <div
                      key={q.id}
                      className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 space-y-4 transition-all hover:border-slate-300"
                    >
                      {/* Top Bar: Student Name, Timestamp, Status Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                            <User className="w-3.5 h-3.5 text-slate-600" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900">{q.studentName}</span>
                            {q.timestamp && (
                              <span className="text-[11px] text-slate-400 ml-2">· {q.timestamp}</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {hasAnswer ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Answered by Senior</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                              <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                              <span>Waiting for senior response...</span>
                            </span>
                          )}

                          {canManageContent && (
                            <button
                              onClick={() => handleDeleteQuestion(q.id)}
                              className="p-1 rounded text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Delete Question"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Question Text */}
                      <div className="text-slate-900 text-sm sm:text-base font-semibold leading-snug">
                        {q.questionText}
                      </div>

                      {/* Case 1: Answered Question Display */}
                      {hasAnswer && (
                        <div className="bg-gradient-to-r from-teal-50/70 via-emerald-50/50 to-slate-50 border border-teal-200/80 rounded-xl p-4 sm:p-5 space-y-2">
                          <div className="flex items-center justify-between text-xs font-semibold text-teal-900 pb-1 border-b border-teal-100">
                            <div className="flex items-center gap-1.5">
                              <GraduationCap className="w-4 h-4 text-teal-700" />
                              <span>Senior Advice · Verified Senior Mentor</span>
                            </div>
                            <span className="text-[11px] font-normal text-teal-700 bg-teal-100/60 px-2 py-0.5 rounded-full">
                              Verified Mentor
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed pt-1">
                            {q.answerText}
                          </p>

                          <div className="flex items-center justify-between pt-2 text-xs">
                            <button
                              onClick={() => toggleUpvoteQuestion(q.id)}
                              className={`flex items-center gap-1.5 font-semibold transition-colors px-2.5 py-1 rounded-lg ${
                                isUpvoted
                                  ? 'bg-teal-600 text-white'
                                  : 'text-teal-700 hover:bg-teal-100/60'
                              }`}
                            >
                              <ThumbsUp className="w-3.5 h-3.5" />
                              <span>Helpful ({q.likes || 0})</span>
                            </button>

                            {canManageContent && (
                              <button
                                onClick={() => {
                                  const updatedAnswer = window.prompt(
                                    'Edit Senior Answer:',
                                    q.answerText || ''
                                  );
                                  if (updatedAnswer !== null) {
                                    setCommunityQuestions((prev) =>
                                      prev.map((item) =>
                                        item.id === q.id
                                          ? { ...item, answerText: updatedAnswer.trim() || null }
                                          : item
                                      )
                                    );
                                    showToast('Updated senior answer.');
                                  }
                                }}
                                className="text-xs text-slate-500 hover:text-teal-700 underline font-medium"
                              >
                                Edit Answer
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Case 2: Unanswered Question (No Senior Reply yet) */}
                      {!hasAnswer && (
                        <div>
                          {/* Admin & Mentor View: Can reply with textarea and Submit Answer button */}
                          {canManageContent ? (
                            <div className="bg-amber-50/70 border border-amber-200/90 rounded-xl p-4 space-y-3">
                              <div className="flex items-center justify-between text-xs font-bold text-amber-900">
                                <div className="flex items-center gap-1.5">
                                  <GraduationCap className="w-4 h-4 text-amber-700" />
                                  <span>
                                    Write Senior Reply ({isSuperAdmin ? 'Aryan Saxena · Admin' : loggedInSenior ? `${loggedInSenior.name} · Senior Mentor` : 'Senior Mentor'})
                                  </span>
                                </div>
                                <span className="text-[11px] font-normal text-amber-700">
                                  Your response will be posted as the verified answer
                                </span>
                              </div>

                              <textarea
                                rows={3}
                                placeholder="Write verified guidance and practical advice for this 1st-year student..."
                                value={adminReplies[q.id] || ''}
                                onChange={(e) =>
                                  setAdminReplies({ ...adminReplies, [q.id]: e.target.value })
                                }
                                className="w-full text-xs p-3 rounded-lg border border-amber-300 bg-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500 text-slate-900"
                              />

                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleAdminSubmitAnswer(q.id)}
                                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                                >
                                  <Send className="w-3.5 h-3.5" />
                                  <span>Submit Answer</span>
                                </button>
                              </div>
                            </div>
                          ) : (
                            /* User View (Non-Admin / Non-Mentor): Regular users CANNOT answer questions */
                            <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                              <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                              <span>
                                <strong>Waiting for senior response...</strong> This question has been queued for 3rd and 4th-year mentors. Verified answers will be published here.
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* =========================================================================
            SCREEN 5: SUPER-ADMIN DASHBOARD (Aryan Saxena · User Management & Logs)
           ========================================================================= */}
        {currentView === 'AdminDashboard' && isSuperAdmin && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            {/* Top Security & Admin Status Bar */}
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-96 bg-gradient-to-l from-teal-500/10 to-transparent pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold mb-3">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Master Super-Admin Portal · Aryan Saxena</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Super-Admin Command Center
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
                    Full master oversight: manage student registrations, inspect onboarding visitor logs, control authorized senior mentors, review system analytics, and export student directories.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    onClick={handleExportStudentsCSV}
                    className="px-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-2 hover:scale-105 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Students (CSV)</span>
                  </button>
                  <button
                    onClick={() => setCurrentView('Home')}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition-colors cursor-pointer"
                  >
                    Student View
                  </button>
                  <button
                    onClick={handleAdminLogout}
                    className="px-4 py-2.5 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 font-semibold text-xs rounded-xl border border-rose-500/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Metrics Dashboard Cards (4 Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Registered Students</div>
                  <div className="text-2xl font-black text-slate-900 mt-0.5">{visitorLogs.length}</div>
                  <div className="text-[11px] text-teal-600 font-semibold mt-0.5">
                    {visitorLogs.filter(l => l.year === '1st Year').length} 1st-Year Freshmen
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Study Notes & PYQs</div>
                  <div className="text-2xl font-black text-slate-900 mt-0.5">{studyMaterials.length}</div>
                  <div className="text-[11px] text-indigo-600 font-semibold mt-0.5">
                    {studyMaterials.filter(m => m.type.includes('PYQ')).length} Exam PYQs · {studyMaterials.filter(m => m.type.includes('Notes')).length} Notes
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Campus Directory</div>
                  <div className="text-2xl font-black text-slate-900 mt-0.5">{businesses.length}</div>
                  <div className="text-[11px] text-blue-600 font-semibold mt-0.5">
                    {businesses.filter(b => b.category === 'hostel').length} Hostels · {businesses.filter(b => b.category === 'stationery').length} Stationery
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <MessageSquareText className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Senior Q&A Community</div>
                  <div className="text-2xl font-black text-slate-900 mt-0.5">{communityQuestions.length}</div>
                  <div className="text-[11px] text-purple-600 font-semibold mt-0.5">
                    {communityQuestions.filter(q => q.answerText).length} Solved · {communityQuestions.filter(q => !q.answerText).length} Awaiting
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 1: Registered Students & Visitor Logs (User Management) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider">
                    <ClipboardList className="w-4 h-4 text-teal-600" />
                    <span>User Management & Verification</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                    Registered Students Directory ({filteredVisitorLogs.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Student profiles recorded through the mandatory onboarding registration overlay.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative w-64">
                    <input
                      type="text"
                      placeholder="Search students, branch, city..."
                      value={visitorSearchQuery}
                      onChange={(e) => setVisitorSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  </div>
                  <button
                    onClick={handleExportStudentsCSV}
                    className="px-3.5 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg flex items-center gap-1.5 shadow-sm transition-colors shrink-0 cursor-pointer"
                    title="Export Registered Students to CSV"
                  >
                    <Download className="w-3.5 h-3.5 text-teal-400" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Students Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Student Name</th>
                      <th className="py-3 px-4">Year & Branch</th>
                      <th className="py-3 px-4">Hometown</th>
                      <th className="py-3 px-4">Contact Mobile</th>
                      <th className="py-3 px-4">Registered Timestamp</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredVisitorLogs.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-slate-400">
                          No student records found matching "{visitorSearchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredVisitorLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs shrink-0">
                              {log.name.charAt(0).toUpperCase()}
                            </div>
                            <span>{log.name}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-semibold text-slate-800">{log.year}</span>
                            <span className="text-slate-400 ml-1.5">· {log.branch}</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                              <MapPin className="w-3 h-3 text-slate-500" />
                              <span>{log.hometown}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            {log.mobile ? (
                              <a
                                href={`tel:${log.mobile}`}
                                className="font-mono text-teal-700 hover:underline flex items-center gap-1"
                              >
                                <Phone className="w-3 h-3 text-slate-400" />
                                <span>{log.mobile}</span>
                              </a>
                            ) : (
                              <span className="text-slate-400 italic">Not provided</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                            {log.timestamp}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => handleDeleteVisitorLog(log.id, log.name)}
                              className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Delete student log record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* SECTION 2: Authorized Senior Mentors & Access Control */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Senior Account Creation Form */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Authorize Senior Mentor</h3>
                    <p className="text-[11px] text-slate-500">Grant verified answer permissions to 3rd & 4th years</p>
                  </div>
                </div>

                <form onSubmit={handleCreateSeniorAccount} className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Senior Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Manasvi Jain"
                      value={newSeniorName}
                      onChange={(e) => setNewSeniorName(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Year of Study</label>
                      <select
                        value={newSeniorYear}
                        onChange={(e) => setNewSeniorYear(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                      >
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Branch</label>
                      <select
                        value={newSeniorBranch}
                        onChange={(e) => setNewSeniorBranch(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                      >
                        <option value="Computer Science (CSE)">CSE</option>
                        <option value="Information Technology (IT)">IT</option>
                        <option value="Electronics & Comm (ECE)">ECE</option>
                        <option value="Mechanical (ME)">ME</option>
                        <option value="Civil (CE)">CE</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Username *</label>
                      <input
                        type="text"
                        placeholder="e.g. manasvi.cse"
                        value={newSeniorUsername}
                        onChange={(e) => setNewSeniorUsername(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Passkey *</label>
                      <input
                        type="text"
                        placeholder="Temporary key"
                        value={newSeniorPassword}
                        onChange={(e) => setNewSeniorPassword(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-500"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm mt-2 cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Create Authorized Senior Account</span>
                  </button>
                </form>
              </div>

              {/* Active Senior Mentors List */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Active Senior Mentors ({authorizedSeniors.length})</h3>
                    <p className="text-[11px] text-slate-500">Mentors permitted to post verified guidance in Senior Connect</p>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Master Admin: Aryan Saxena
                  </span>
                </div>

                <div className="space-y-3">
                  {authorizedSeniors.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-xl text-slate-500 text-xs">
                      No authorized seniors found. Create an account using the form on the left.
                    </div>
                  ) : (
                    authorizedSeniors.map((senior) => (
                      <div
                        key={senior.id}
                        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3 hover:border-slate-300 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-800 font-bold text-xs flex items-center justify-center shrink-0">
                            {senior.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                              <span>{senior.name}</span>
                              <span className="text-[11px] text-purple-700 font-semibold bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200">
                                @{senior.username}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {senior.year} · {senior.branch} · Created: {senior.createdAt}
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                              Password: <span className="text-slate-600 font-semibold">{senior.passwordHash}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            {senior.status}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRevokeSenior(senior.id, senior.name)}
                            className="text-xs text-rose-700 hover:text-white hover:bg-rose-600 font-bold px-2.5 py-1.5 rounded-lg border border-rose-300 bg-rose-50 transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                            title={`Revoke access for ${senior.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-500 group-hover:text-white" />
                            <span>Revoke Access</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Restricted fallback if mentor or student somehow hits AdminDashboard view */}
        {currentView === 'AdminDashboard' && !isSuperAdmin && (
          <div className="max-w-md mx-auto px-4 py-24 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-sm">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Super-Admin Access Only</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              This dashboard is restricted to Master Admin (Aryan Saxena). Senior Mentors are granted permissions to curate study notes, add local listings, and reply to Senior Connect student questions, but cannot access user management or visitor logs.
            </p>
            <button
              onClick={() => setCurrentView('Home')}
              className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Return to Home
            </button>
          </div>
        )}
      </main>

      {/* =========================================================================
          FEATURE 4: STUDENT ONBOARDING OVERLAY SCREEN (Mandatory for first-time)
         ========================================================================= */}
      {showOnboarding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 space-y-6">
            {/* Overlay Header */}
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500 to-blue-600 text-white flex items-center justify-center font-black text-2xl mx-auto shadow-lg shadow-teal-500/30">
                CB
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>Student Onboarding · Vidisha Edition</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {studentProfile ? 'Update Your Student Profile' : 'Welcome to College! 🎓'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                {studentProfile
                  ? 'Update your student details to customize your academic notes and local directory recommendation feeds.'
                  : 'Please complete your student profile registration before entering CampusBuddy to unlock topper handwritten notes, hostel mess, and senior mentorship.'}
              </p>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleOnboardingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aryan Sharma"
                  value={onboardingName}
                  onChange={(e) => setOnboardingName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 placeholder-slate-400 font-medium"
                  required
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Year of Study <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={onboardingYear}
                    onChange={(e) => setOnboardingYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    required
                  >
                    <option value="1st Year">1st Year (Freshman)</option>
                    <option value="2nd Year">2nd Year (Sophomore)</option>
                    <option value="3rd Year">3rd Year (Junior)</option>
                    <option value="4th Year">4th Year (Senior)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5">
                    Branch / Department <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={onboardingBranch}
                    onChange={(e) => setOnboardingBranch(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    required
                  >
                    <option value="Computer Science (CSE)">Computer Science (CSE)</option>
                    <option value="Information Technology (IT)">Information Technology (IT)</option>
                    <option value="Electronics & Comm (ECE)">Electronics & Comm (ECE)</option>
                    <option value="Mechanical Engineering (ME)">Mechanical (ME)</option>
                    <option value="Civil Engineering (CE)">Civil (CE)</option>
                    <option value="Electrical Engineering (EE)">Electrical (EE)</option>
                    <option value="AI & Data Science (AIDS)">AI & Data Science (AIDS)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  From / Hometown <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. Bhopal, Indore, Vidisha, Gwalior, Jabalpur..."
                    value={onboardingHometown}
                    onChange={(e) => setOnboardingHometown(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 placeholder-slate-400 font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-800">
                    Mobile Number
                  </label>
                  <span className="text-[11px] text-slate-400 font-medium">Optional</span>
                </div>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={onboardingMobile}
                    onChange={(e) => setOnboardingMobile(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 placeholder-slate-400 font-medium"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Optional. Used for hostel tiffin and laundry delivery confirmations.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                {studentProfile && (
                  <button
                    type="button"
                    onClick={() => setShowOnboarding(false)}
                    className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-800 border border-slate-200 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="w-full flex-1 py-3 px-5 text-sm font-bold text-white bg-gradient-to-r from-teal-500 via-teal-600 to-blue-600 hover:opacity-95 rounded-xl shadow-lg shadow-teal-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{studentProfile ? 'Save Profile Changes' : 'Start Exploring CampusBuddy 🚀'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: Study Material Preview
         ========================================================================= */}
      {previewMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-teal-700">{previewMaterial.type}</span>
                <h3 className="text-lg font-bold text-slate-900 mt-1 leading-snug">
                  {previewMaterial.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewMaterial(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-500 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div><strong>Subject:</strong> {previewMaterial.subject}</div>
              <div><strong>Contributor:</strong> {previewMaterial.contributor}</div>
              <div><strong>Specifications:</strong> {previewMaterial.pages} Pages · {previewMaterial.fileSize}</div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Table of Contents & Important Highlights:
              </h4>
              <ul className="space-y-1.5">
                {previewMaterial.topics.map((t, i) => (
                  <li key={i} className="text-xs text-slate-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setPreviewMaterial(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleDownload(previewMaterial);
                  setPreviewMaterial(null);
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg flex items-center gap-1.5 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Complete PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: Contact via WhatsApp Dummy Dialog
         ========================================================================= */}
      {selectedBizForWhatsApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Contact via WhatsApp
                  </h3>
                  <div className="text-xs text-slate-500">{selectedBizForWhatsApp.name}</div>
                </div>
              </div>
              <button
                onClick={() => setSelectedBizForWhatsApp(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              We've prepared a direct WhatsApp inquiry message for this business. You can send this right away:
            </p>

            {/* Simulated Chat Message Preview */}
            <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-3.5 text-xs text-emerald-950 space-y-2 font-sans">
              <div className="text-[11px] font-semibold text-emerald-700">Pre-filled Message Preview:</div>
              <p className="leading-relaxed bg-white p-2.5 rounded-lg border border-emerald-100 shadow-2xs">
                {selectedBizForWhatsApp.category === 'laundry'
                  ? `"Hello, I am a 1st-year college student inquiring through CampusBuddy about laundry & ironing services at ${selectedBizForWhatsApp.name} (${selectedBizForWhatsApp.priceDisplay}). Do you offer hostel doorstep pickup today? Please share rates and turnaround time."`
                  : selectedBizForWhatsApp.category === 'gym'
                  ? `"Hello, I am a 1st-year college student inquiring through CampusBuddy about gym membership at ${selectedBizForWhatsApp.name} (${selectedBizForWhatsApp.priceDisplay}). Could you please share student pass timings and floor trainer details?"`
                  : `"Hello, I am a 1st-year college student inquiring through CampusBuddy. I would like to know about monthly package rates for ${selectedBizForWhatsApp.name} (${selectedBizForWhatsApp.priceDisplay}) and hostel gate delivery. Could you please share the menu?"`}
              </p>
            </div>

            <div className="text-xs text-slate-500 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5" />
              <span>Contact Number: {selectedBizForWhatsApp.phone}</span>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedBizForWhatsApp(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  showToast(`Opening WhatsApp chat with ${selectedBizForWhatsApp.name}...`);
                  const inquiryText = selectedBizForWhatsApp.category === 'laundry'
                    ? `Hello, I am a 1st-year student inquiring via CampusBuddy about laundry & ironing at ${selectedBizForWhatsApp.name} (${selectedBizForWhatsApp.priceDisplay}). Please share pickup and turnaround details.`
                    : `Hello, I am a 1st-year student inquiring via CampusBuddy about ${selectedBizForWhatsApp.name}. Please share details regarding the ${selectedBizForWhatsApp.priceDisplay} package.`;
                  const encodedMsg = encodeURIComponent(inquiryText);
                  window.open(`https://wa.me/${selectedBizForWhatsApp.whatsapp}?text=${encodedMsg}`, '_blank');
                  setSelectedBizForWhatsApp(null);
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg flex items-center gap-1.5 shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Launch WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          LOGIN MODAL: Simple, Standard Login Dialog
         ========================================================================= */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Login</h3>
                  <p className="text-[11px] text-slate-500">Enter your credentials to continue</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowLoginModal(false);
                  setLoginError('');
                  setAdminPassword('');
                }}
                className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-semibold flex items-center gap-2">
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Username</label>
                <input
                  type="text"
                  placeholder="Enter username"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  autoComplete="current-password"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  required
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false);
                    setLoginError('');
                    setAdminPassword('');
                  }}
                  className="px-3.5 py-2 text-xs text-slate-600 hover:text-slate-800 font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Login</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          ADMIN MODAL 2: Study Material & PYQ Editor / Creator
         ========================================================================= */}
      {editingMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider">
                  Admin Action: {isNewMaterial ? 'Add New Resource' : 'Edit Study Material'}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  {isNewMaterial ? 'Create Academic Material / PYQ' : `Edit "${editingMaterial.title}"`}
                </h3>
              </div>
              <button
                onClick={() => setEditingMaterial(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMaterial} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Resource Title *</label>
                <input
                  type="text"
                  placeholder="e.g. C Programming Master Handwritten Notes"
                  value={editingMaterial.title || ''}
                  onChange={(e) => setEditingMaterial({ ...editingMaterial, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Subject & Code *</label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science (CS-101)"
                    value={editingMaterial.subject || ''}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, subject: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Resource Type</label>
                  <select
                    value={editingMaterial.type || 'Handwritten Notes'}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, type: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Handwritten Notes">Handwritten Notes</option>
                    <option value="Question Paper (PYQ)">Question Paper (PYQ)</option>
                    <option value="Lecture Notes">Lecture Notes</option>
                    <option value="Lab Manual">Lab Manual</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Semester</label>
                  <input
                    type="number"
                    min="1"
                    max="8"
                    value={editingMaterial.semester || 1}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, semester: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Pages</label>
                  <input
                    type="number"
                    value={editingMaterial.pages || 50}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, pages: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">File Size</label>
                  <input
                    type="text"
                    placeholder="e.g. 14.5 MB"
                    value={editingMaterial.fileSize || '10.5 MB'}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, fileSize: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Contributor Credit</label>
                <input
                  type="text"
                  placeholder="e.g. Aryan Sharma (Batch Topper, 9.4 CGPA)"
                  value={editingMaterial.contributor || ''}
                  onChange={(e) => setEditingMaterial({ ...editingMaterial, contributor: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Topics Covered (Comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Pointers, Dynamic Memory, Recursion, Solved Lab Vivas"
                  value={editingMaterial.topicsInput ?? (Array.isArray(editingMaterial.topics) ? editingMaterial.topics.join(', ') : '')}
                  onChange={(e) => setEditingMaterial({ ...editingMaterial, topicsInput: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingMaterial(null)}
                  className="px-4 py-2 text-xs text-slate-600 hover:text-slate-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow-sm"
                >
                  {isNewMaterial ? 'Save & Publish Resource' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          ADMIN MODAL 3: Local Place (Tiffin / Gym / Laundry) Editor / Creator
         ========================================================================= */}
      {editingBusiness && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider">
                  Admin Action: {isNewBusiness ? 'Add New Listing' : 'Edit Place Details'}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  {isNewBusiness ? 'Register Local Business or Stall' : `Edit "${editingBusiness.name}"`}
                </h3>
              </div>
              <button
                onClick={() => setEditingBusiness(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBusiness} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Place Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Maa Annapurna Rasoi"
                    value={editingBusiness.name || ''}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Service Category</label>
                  <select
                    value={editingBusiness.category || 'tiffin'}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="tiffin">Tiffin Service</option>
                    <option value="hostel">Hostels & PGs (Private/PG)</option>
                    <option value="stationery">Stationery & Tools Shop</option>
                    <option value="laundry">Laundry & Ironing</option>
                    <option value="gym">Student Gym</option>
                    <option value="hangout">Tea & Hangout</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Location / Street *</label>
                  <input
                    type="text"
                    placeholder="e.g. Near Gate 2, Vidisha"
                    value={editingBusiness.location || ''}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, location: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Distance from Campus</label>
                  <input
                    type="text"
                    placeholder="e.g. 250m from Main Gate"
                    value={editingBusiness.distance || ''}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, distance: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Display Price *</label>
                  <input
                    type="text"
                    placeholder="e.g. ₹2,100/mo"
                    value={editingBusiness.priceDisplay || ''}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, priceDisplay: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Numeric Monthly (₹)</label>
                  <input
                    type="number"
                    placeholder="2100"
                    value={editingBusiness.priceMonthly ?? 0}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, priceMonthly: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Unit / Piece Price</label>
                  <input
                    type="text"
                    placeholder="e.g. ₹5 per piece"
                    value={editingBusiness.pricePerPiece || ''}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, pricePerPiece: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Tags (Comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ironing Only, Wash & Iron, Free Pickup/Delivery"
                  value={editingBusiness.serviceTagsInput ?? (Array.isArray(editingBusiness.serviceTags) ? editingBusiness.serviceTags.join(', ') : '')}
                  onChange={(e) => setEditingBusiness({ ...editingBusiness, serviceTagsInput: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    placeholder="+91 98260 12345"
                    value={editingBusiness.phone || ''}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp (Digits with country code)</label>
                  <input
                    type="text"
                    placeholder="919826012345"
                    value={editingBusiness.whatsapp || ''}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, whatsapp: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Short overview of meals, gym equipment, or laundry turnaround..."
                  value={editingBusiness.description || ''}
                  onChange={(e) => setEditingBusiness({ ...editingBusiness, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Key Features / Bullets (Comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Free Sunday Sweet, Daily Changing Menu, Hostel Delivery"
                  value={editingBusiness.featuresInput ?? (Array.isArray(editingBusiness.features) ? editingBusiness.features.join(', ') : '')}
                  onChange={(e) => setEditingBusiness({ ...editingBusiness, featuresInput: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="flex items-center gap-4 text-xs font-medium text-slate-700">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingBusiness.isVeg)}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, isVeg: e.target.checked })}
                    className="rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span>Pure Vegetarian</span>
                </label>

                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingBusiness.hasJain)}
                    onChange={(e) => setEditingBusiness({ ...editingBusiness, hasJain: e.target.checked })}
                    className="rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span>Jain Food Option</span>
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingBusiness(null)}
                  className="px-4 py-2 text-xs text-slate-600 hover:text-slate-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow-sm"
                >
                  {isNewBusiness ? 'Add to Directory' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          ADMIN MODAL 4: Marketplace Item (Buy/Sell Used Goods) Editor / Creator
         ========================================================================= */}
      {editingMarketplaceItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider">
                  Marketplace: {isNewMarketplaceItem ? 'Post New Listing' : 'Edit Listing'}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  {isNewMarketplaceItem ? 'Sell Pre-Loved Campus Item' : `Edit "${editingMarketplaceItem.title}"`}
                </h3>
              </div>
              <button
                onClick={() => setEditingMarketplaceItem(null)}
                className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMarketplaceItem} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Item Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Omega Mini Drafter + Tube or ClassWiz Calculator"
                  value={editingMarketplaceItem.title || ''}
                  onChange={(e) => setEditingMarketplaceItem({ ...editingMarketplaceItem, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={editingMarketplaceItem.category || 'drafters'}
                    onChange={(e) => setEditingMarketplaceItem({ ...editingMarketplaceItem, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="drafters">Drafters & Drawing Tools</option>
                    <option value="books">Textbooks & Notes</option>
                    <option value="cycle">Campus Bicycles</option>
                    <option value="electronics">Calculators & Electronics</option>
                    <option value="hostel_gear">Hostel Gear & Coolers</option>
                    <option value="other">Other Campus Gear</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Condition</label>
                  <select
                    value={editingMarketplaceItem.condition || 'Like New'}
                    onChange={(e) => setEditingMarketplaceItem({ ...editingMarketplaceItem, condition: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Like New">Like New (Mint)</option>
                    <option value="Good">Good (Working fine)</option>
                    <option value="Fair">Fair (Minor signs of use)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    placeholder="350"
                    value={editingMarketplaceItem.price || ''}
                    onChange={(e) => setEditingMarketplaceItem({ ...editingMarketplaceItem, price: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Seller Contact (Phone/WhatsApp) *</label>
                  <input
                    type="text"
                    placeholder="+91 98260 00000"
                    value={editingMarketplaceItem.sellerContact || ''}
                    onChange={(e) => setEditingMarketplaceItem({ ...editingMarketplaceItem, sellerContact: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Seller Name</label>
                  <input
                    type="text"
                    placeholder="Your Name / Senior Name"
                    value={editingMarketplaceItem.sellerName || ''}
                    onChange={(e) => setEditingMarketplaceItem({ ...editingMarketplaceItem, sellerName: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Hostel / Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Hostel Block B, Room 214"
                    value={editingMarketplaceItem.location || ''}
                    onChange={(e) => setEditingMarketplaceItem({ ...editingMarketplaceItem, location: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Item Description</label>
                <textarea
                  rows={2}
                  placeholder="Details about condition, reason for selling, accessories included..."
                  value={editingMarketplaceItem.description || ''}
                  onChange={(e) => setEditingMarketplaceItem({ ...editingMarketplaceItem, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingMarketplaceItem(null)}
                  className="px-4 py-2 text-xs text-slate-600 hover:text-slate-800 font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow-sm cursor-pointer"
                >
                  {isNewMarketplaceItem ? 'Post to Marketplace' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          FOOTER (Clean, quiet, single-row design with copyright and links)
         ========================================================================= */}
      <footer className="bg-[#0B132B] text-slate-400 text-xs py-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-tight">CampusBuddy</span>
            <span>·</span>
            <span>Your Complete College Life Guide</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400 flex-wrap justify-center">
            <button
              onClick={() => {
                setCurrentView('Home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Home
            </button>
            <span>·</span>
            <button
              onClick={() => {
                setCurrentView('FirstYearGuide');
                setGuideTab('survival');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Survival Guide
            </button>
            <span>·</span>
            <button
              onClick={() => {
                setCurrentView('FirstYearGuide');
                setGuideTab('study');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Notes & PYQs
            </button>
            <span>·</span>
            <button
              onClick={() => {
                setCurrentView('LocalFinder');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Tiffins, Gyms & Laundry
            </button>
            <span>·</span>
            <button
              onClick={() => {
                setCurrentView('Marketplace');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Marketplace
            </button>
            <span>·</span>
            <button
              onClick={() => {
                setCurrentView('SeniorConnect');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors"
            >
              Senior Connect (Q&A)
            </button>
            <span>·</span>
            {currentUserRole ? (
              <button
                onClick={handleAdminLogout}
                className="text-amber-400 hover:text-amber-300 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Unlock className="w-3 h-3" />
                <span>{isSuperAdmin ? 'Owner Active' : 'Mentor Active'} (Logout)</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setShowLoginModal(true);
                  setLoginError('');
                }}
                className="text-teal-400 hover:text-teal-300 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Lock className="w-3 h-3" />
                <span>Login</span>
              </button>
            )}
          </div>

          <div className="text-slate-500">
            Designed for Campus Students · Vidisha Edition
          </div>
        </div>
      </footer>
    </div>
  );
}
