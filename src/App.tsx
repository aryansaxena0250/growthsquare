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
  KeyRound
} from 'lucide-react';

// --- Types ---
type ViewType = 'Home' | 'FirstYearGuide' | 'LocalFinder';
type GuideTab = 'survival' | 'study';
type BusinessCategory = 'all' | 'tiffin' | 'gym' | 'hangout' | 'laundry';

interface Business {
  id: string;
  name: string;
  category: 'tiffin' | 'gym' | 'hangout' | 'laundry';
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

export default function App() {
  // Navigation state
  const [currentView, setCurrentView] = useState<ViewType>('Home');
  const [guideTab, setGuideTab] = useState<GuideTab>('survival');
  
  // Data State (Mutable by Admin)
  const [businesses, setBusinesses] = useState<Business[]>(MOCK_BUSINESSES);
  const [studyMaterials, setStudyMaterials] = useState<StudyMaterial[]>(MOCK_STUDY_MATERIALS);

  // Admin Authentication State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Admin Form Modals for CRUD
  const [editingBusiness, setEditingBusiness] = useState<any | null>(null);
  const [isNewBusiness, setIsNewBusiness] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<any | null>(null);
  const [isNewMaterial, setIsNewMaterial] = useState(false);

  // Search & Global state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchFilter, setActiveSearchFilter] = useState<'all' | 'notes' | 'tiffin' | 'gym'>('all');
  
  // Local Finder Filters
  const [businessCategory, setBusinessCategory] = useState<BusinessCategory>('all');
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null); // e.g. 2000
  const [laundryTagFilter, setLaundryTagFilter] = useState<'all' | 'ironing' | 'wash' | 'pickup'>('all');
  const [bookmarkedBizIds, setBookmarkedBizIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cb_saved_biz');
      return saved ? JSON.parse(saved) : ['biz-1'];
    } catch {
      return ['biz-1'];
    }
  });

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

  // --- Admin Authentication Handlers ---
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUsername === 'Aryan saxena' && adminPassword === '1234321') {
      setIsAdminLoggedIn(true);
      setShowLoginModal(false);
      setAdminUsername('');
      setAdminPassword('');
      setLoginError('');
      showToast('Welcome, Aryan Saxena! Admin mode activated.');
    } else {
      setLoginError('Invalid credentials. Username must be "Aryan saxena" and Password "1234321".');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    showToast('Admin logged out. Returned to student view.');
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

  const handleDeleteMaterial = (id: string, title: string) => {
    if (window.confirm(`Admin confirmation: Delete "${title}"?`)) {
      setStudyMaterials((prev) => prev.filter((m) => m.id !== id));
      showToast(`Deleted resource: "${title}"`);
    }
  };

  // --- Admin CRUD Handlers for Local Places (Tiffin, Gym, Laundry) ---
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
      setBusinesses((prev) => [newBiz, ...prev]);
      showToast(`Added new place: "${newBiz.name}"`);
    } else {
      setBusinesses((prev) =>
        prev.map((b) =>
          b.id === editingBusiness.id
            ? {
                ...b,
                ...editingBusiness,
                serviceTags: parsedTags,
                features: parsedFeatures
              }
            : b
        )
      );
      showToast(`Updated "${editingBusiness.name}"`);
    }
    setEditingBusiness(null);
  };

  const handleDeleteBusiness = (id: string, name: string) => {
    if (window.confirm(`Admin confirmation: Delete "${name}" from local directory?`)) {
      setBusinesses((prev) => prev.filter((b) => b.id !== id));
      showToast(`Deleted "${name}"`);
    }
  };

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
  }, [businesses, businessCategory, filterVegOnly, filterMaxPrice, laundryTagFilter, searchQuery]);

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
          {/* Zone 1: Brand Wordmark */}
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
          </div>

          {/* Zone 2: Navigation Links & Search Trigger */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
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
              Tiffins, Gyms & Laundry
            </button>
          </nav>

          {/* Zone 3: Search Bar / Quick Action */}
          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block w-64">
              <input
                type="text"
                placeholder="Search notes, tiffins, laundry, gyms..."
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

            <button
              onClick={() => {
                setCurrentView('LocalFinder');
                setBusinessCategory('tiffin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-950 bg-teal-400 rounded-lg hover:bg-teal-300 transition-colors whitespace-nowrap shrink-0 shadow-sm flex items-center gap-1.5"
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Find Tiffin</span>
            </button>

            {/* Admin Authentication Button */}
            {isAdminLoggedIn ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-700">
                <div className="hidden lg:flex items-center gap-1 text-[11px] text-amber-300 font-semibold bg-amber-500/10 border border-amber-500/30 px-2 py-1 rounded-md">
                  <Unlock className="w-3 h-3 text-amber-400" />
                  <span>Admin: Aryan</span>
                </div>
                <button
                  onClick={handleAdminLogout}
                  className="px-2.5 py-1.5 text-xs font-medium text-rose-300 hover:text-white hover:bg-rose-950/60 border border-rose-800/60 rounded-lg transition-colors flex items-center gap-1 shrink-0"
                  title="Logout Admin Mode"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setShowLoginModal(true);
                  setLoginError('');
                }}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                title="Admin Login"
              >
                <KeyRound className="w-3.5 h-3.5 text-teal-400" />
                <span className="hidden sm:inline">Admin Login</span>
              </button>
            )}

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

            {/* Mobile Admin Action */}
            <div className="pt-2 border-t border-slate-800">
              {isAdminLoggedIn ? (
                <div className="flex items-center justify-between px-3 py-2 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <span className="text-xs font-semibold text-amber-300">Admin Mode Active</span>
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
                  <span>Admin Login (Aryan Saxena)</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Admin Mode Global Banner */}
      {isAdminLoggedIn && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2.5 text-xs text-amber-950 sticky top-16 z-30 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="font-bold text-amber-950">Admin Mode Active (Logged in as Aryan Saxena):</span>
              <span className="text-amber-900 hidden md:inline">
                You can add, edit, and delete notes, question papers, and local directory listings in real time.
              </span>
            </div>
            <div className="flex items-center gap-2">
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
                <span>+ Add Notes</span>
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
                <span>+ Add PYQ Paper</span>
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
                <span>+ Add Place</span>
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
                  New to College? <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-teal-400 to-indigo-300">
                    We've Got You Covered.
                  </span>
                </h1>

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
                        setSearchQuery('gym');
                        setCurrentView('LocalFinder');
                        setBusinessCategory('gym');
                      }}
                      className="hover:text-teal-300 transition-colors underline decoration-slate-600 underline-offset-2"
                    >
                      Student Gyms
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

            {/* QUICK ACCESS GRID (6 clickable cards) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {/* 1. Food & Tiffins */}
                <div
                  onClick={() => {
                    setCurrentView('LocalFinder');
                    setBusinessCategory('tiffin');
                  }}
                  className="bg-white p-4 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-teal-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                    Food & Tiffins
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Monthly mess & pure veg home thalis
                  </p>
                </div>

                {/* 2. Gyms & Fitness */}
                <div
                  onClick={() => {
                    setCurrentView('LocalFinder');
                    setBusinessCategory('gym');
                  }}
                  className="bg-white p-4 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-teal-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    Gyms & Fitness
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Student plans from ₹800/mo
                  </p>
                </div>

                {/* 3. Laundry & Ironing */}
                <div
                  onClick={() => {
                    setCurrentView('LocalFinder');
                    setBusinessCategory('laundry');
                  }}
                  className="bg-white p-4 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-teal-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Shirt className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
                    Laundry & Ironing
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Press from ₹5/pc & wash packages
                  </p>
                </div>

                {/* 4. 1st Year Notes */}
                <div
                  onClick={() => {
                    setCurrentView('FirstYearGuide');
                    setGuideTab('study');
                    setStudyTypeFilter('Handwritten Notes');
                  }}
                  className="bg-white p-4 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-teal-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                    1st-Year Notes
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Topper handwritten B.Tech copies
                  </p>
                </div>

                {/* 5. Question Papers */}
                <div
                  onClick={() => {
                    setCurrentView('FirstYearGuide');
                    setGuideTab('study');
                    setStudyTypeFilter('Question Paper (PYQ)');
                  }}
                  className="bg-white p-4 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-teal-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    PYQ Papers
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Solved 5-year exam archives
                  </p>
                </div>

                {/* 6. Seniors' Guidance */}
                <div
                  onClick={() => {
                    setCurrentView('FirstYearGuide');
                    setGuideTab('survival');
                  }}
                  className="bg-white p-4 rounded-xl shadow-md border border-slate-200/80 hover:shadow-lg hover:border-teal-400 transition-all cursor-pointer group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                    Survival Guide
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    75% rule, hostel passes & hacks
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

                    {isAdminLoggedIn && (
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

                          {isAdminLoggedIn && (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => {
                                  setIsNewMaterial(false);
                                  setEditingMaterial({
                                    ...material,
                                    topicsInput: material.topics.join(', ')
                                  });
                                }}
                                className="p-1 rounded text-slate-400 hover:text-teal-600 hover:bg-slate-100 transition-colors"
                                title="Edit this resource"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteMaterial(material.id, material.title)}
                                className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                                title="Delete this resource"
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
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      businessCategory === 'all'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All Services ({MOCK_BUSINESSES.length})
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('tiffin');
                      setLaundryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      businessCategory === 'tiffin'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Tiffin Services
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('gym');
                      setLaundryTagFilter('all');
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      businessCategory === 'gym'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Student Gyms
                  </button>
                  <button
                    onClick={() => {
                      setBusinessCategory('laundry');
                      setLaundryTagFilter('all');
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
                      setBusinessCategory('hangout');
                      setLaundryTagFilter('all');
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

                  {(filterVegOnly || filterMaxPrice !== null || searchQuery || laundryTagFilter !== 'all') && (
                    <button
                      onClick={() => {
                        setFilterVegOnly(false);
                        setFilterMaxPrice(null);
                        setLaundryTagFilter('all');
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
            </div>

            {/* RESULTS COUNT & SAVED LIST TOGGLE */}
            <div className="flex items-center justify-between mb-6 text-xs text-slate-500">
              <span className="tabular-nums">
                Found <strong>{filteredBusinesses.length}</strong> matching spot{filteredBusinesses.length === 1 ? '' : 's'}
                {businessCategory === 'laundry' && ' in Laundry & Ironing'}
              </span>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-slate-400">
                  ⭐ Student rating verified by hostel council
                </span>

                {isAdminLoggedIn && (
                  <button
                    onClick={() => {
                      setIsNewBusiness(true);
                      const cat = businessCategory === 'all' ? 'tiffin' : businessCategory;
                      setEditingBusiness({
                        name: '',
                        category: cat,
                        location: 'College Road, Vidisha',
                        distance: '250m from Campus',
                        priceMonthly: cat === 'laundry' ? 450 : cat === 'gym' ? 700 : 2000,
                        priceDisplay: cat === 'laundry' ? '₹450/month' : cat === 'gym' ? '₹700/mo' : '₹2,000/mo',
                        pricePerPiece: cat === 'laundry' ? '₹5 per piece' : '',
                        isVeg: true,
                        hasJain: false,
                        phone: '+91 98260 00000',
                        whatsapp: '919826000000',
                        description: '',
                        timing: '8:00 AM – 9:00 PM',
                        serviceTagsInput: cat === 'laundry' ? 'Wash & Iron, Free Pickup/Delivery' : 'Student Verified',
                        featuresInput: cat === 'laundry' ? '24hr Turnaround, Eco Detergent' : cat === 'gym' ? 'Certified Trainer, Free Water' : 'Hostel Gate Delivery, Hot Roti'
                      });
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      + Add New {businessCategory === 'tiffin' ? 'Tiffin Service' : businessCategory === 'gym' ? 'Gym' : businessCategory === 'laundry' ? 'Laundry / Press Shop' : 'Local Place'}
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
                                : 'Tea & Hangout'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{biz.distance}</span>
                          </div>

                          <div className="flex items-center gap-1">
                            {isAdminLoggedIn && (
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
                                  className="p-1 rounded text-slate-400 hover:text-teal-600 hover:bg-slate-100 transition-colors"
                                  title="Edit Place Details"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteBusiness(biz.id, biz.name)}
                                  className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                                  title="Delete Place"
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
      </main>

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
          ADMIN MODAL 1: Login Authentication Dialog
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
                  <h3 className="text-base font-bold text-slate-900">Admin Authentication</h3>
                  <p className="text-[11px] text-slate-500">Sign in to add and edit campus resources</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowLoginModal(false);
                  setLoginError('');
                }}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Username</label>
                <input
                  type="text"
                  placeholder="e.g. Aryan saxena"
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
                  placeholder="•••••••"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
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
                  }}
                  className="px-3.5 py-2 text-xs text-slate-600 hover:text-slate-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow-sm flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Sign In as Admin</span>
                </button>
              </div>
            </form>

            <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 text-center">
              Prototype Credentials: User: <code className="text-slate-700 font-mono font-bold">Aryan saxena</code> | Pass: <code className="text-slate-700 font-mono font-bold">1234321</code>
            </div>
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
                    <option value="gym">Student Gym</option>
                    <option value="laundry">Laundry & Ironing</option>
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
            {isAdminLoggedIn ? (
              <button
                onClick={handleAdminLogout}
                className="text-amber-400 hover:text-amber-300 font-semibold transition-colors flex items-center gap-1"
              >
                <Unlock className="w-3 h-3" />
                <span>Admin Active (Logout)</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setShowLoginModal(true);
                  setLoginError('');
                }}
                className="text-teal-400 hover:text-teal-300 font-semibold transition-colors flex items-center gap-1"
              >
                <Lock className="w-3 h-3" />
                <span>Admin Login</span>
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
