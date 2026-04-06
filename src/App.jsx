import { useState, useEffect, useCallback, useRef, useMemo, useReducer } from "react";

// ─── Constants & Config ───────────────────────────────────────────────────────
const TRANSLATIONS = {
  en: {
    appName: "AVS Matrimony",
    tagline: "Trusted Matchmaking for Arunattu Vellalar Community",
    free: "Currently Free",
    login: "Login",
    register: "Register",
    logout: "Logout",
    home: "Home",
    search: "Search",
    matches: "Matches",
    interests: "Interests",
    shortlist: "Shortlist",
    profile: "Profile",
    admin: "Admin",
    bride: "Bride",
    groom: "Groom",
    name: "Name",
    email: "Email ID",
    whatsapp: "WhatsApp Number",
    contact: "Contact Number",
    altContact: "Alternate Contact",
    sameAsWhatsapp: "Contact number same as WhatsApp",
    sendOtp: "Send OTP",
    verifyOtp: "Verify OTP",
    enterOtp: "Enter OTP",
    dob: "Date of Birth",
    age: "Age",
    height: "Height",
    maritalStatus: "Marital Status",
    education: "Education",
    occupation: "Occupation",
    salary: "Annual Salary",
    religion: "Religion",
    community: "Community",
    subCaste: "Sub Caste",
    motherTongue: "Mother Tongue",
    country: "Country",
    state: "State",
    district: "District",
    city: "City",
    familyDetails: "Family Details",
    aboutMe: "About Me",
    profilePhoto: "Profile Photo",
    photos: "Photos",
    horoscope: "Horoscope",
    single: "Single",
    divorced: "Divorced",
    widowed: "Widowed",
    married: "Married",
    active: "Active",
    inactive: "Inactive",
    deleted: "Deleted",
    saveProfile: "Save Profile",
    editProfile: "Edit Profile",
    sendInterest: "Send Interest",
    accept: "Accept",
    reject: "Reject",
    addToShortlist: "Shortlist",
    block: "Block",
    dashboard: "Dashboard",
    totalUsers: "Total Users",
    activeProfiles: "Active Profiles",
    marriedProfiles: "Married Profiles",
    successCount: "Success Stories",
    newRegistrations: "New Registrations",
    approve: "Approve",
    pending: "Pending Approval",
    approved: "Approved",
    rejected: "Rejected",
    marriedDate: "Married Date",
    partnerName: "Partner Name",
    marriageType: "Marriage Type",
    arranged: "Arranged",
    love: "Love",
    matrimonyMatch: "Matrimony Match",
    photoPrivacy: "Photo Privacy",
    public: "Public",
    acceptedOnly: "Accepted Users Only",
    loggedInOnly: "Logged In Users Only",
    ageRange: "Age Range",
    filterDistrict: "District",
    filterEducation: "Education",
    filterJob: "Occupation",
    filterMarital: "Marital Status",
    filterSubCaste: "Sub Caste",
    noResults: "No matching profiles found",
    viewProfile: "View Profile",
    personalDetails: "Personal Details",
    communityDetails: "Community Details",
    locationDetails: "Location",
    additionalDetails: "Additional Details",
    marriageDetails: "Marriage Details",
    notifications: "Notifications",
    settings: "Settings",
    language: "Language",
    tamil: "தமிழ்",
    english: "English",
    createProfile: "Create Profile",
    step: "Step",
    next: "Next",
    previous: "Previous",
    submit: "Submit",
    welcomeMsg: "Find your perfect life partner from the Arunattu Vellalar community",
    featuredProfiles: "Featured Profiles",
    recentMatches: "Recent Matches",
    howItWorks: "How It Works",
    step1Title: "Register",
    step1Desc: "Create your account with email or mobile OTP verification",
    step2Title: "Create Profile",
    step2Desc: "Add your personal, family and preference details",
    step3Title: "Get Matched",
    step3Desc: "Admin approves your profile and you start receiving matches",
    step4Title: "Connect",
    step4Desc: "Send interest, communicate and find your life partner",
    interestSent: "Interest Sent",
    interestReceived: "Interest Received",
    accepted: "Accepted",
    profileId: "Profile ID",
    yrs: "yrs",
    lpa: "LPA",
    mapPartner: "Map Partner",
    reports: "Reports",
    manageUsers: "Manage Users",
    approveUsers: "Approve Users",
    marriedUsers: "Married Users",
    allUsers: "All Users",
    searchProfiles: "Search Profiles",
  },
  ta: {
    appName: "AVS திருமண தகவல்",
    tagline: "ஆறுநாட்டு வெள்ளாளர் சமூகத்திற்கான நம்பகமான திருமண சேவை",
    free: "தற்போது இலவசம்",
    login: "உள்நுழை",
    register: "பதிவு செய்",
    logout: "வெளியேறு",
    home: "முகப்பு",
    search: "தேடல்",
    matches: "பொருத்தங்கள்",
    interests: "விருப்பங்கள்",
    shortlist: "குறுந்தேர்வு",
    profile: "சுயவிவரம்",
    admin: "நிர்வாகம்",
    bride: "மணப்பெண்",
    groom: "மணமகன்",
    name: "பெயர்",
    email: "மின்னஞ்சல்",
    whatsapp: "வாட்ஸ்அப் எண்",
    contact: "தொடர்பு எண்",
    altContact: "மாற்று தொடர்பு எண்",
    sameAsWhatsapp: "வாட்ஸ்அப் எண்ணே தொடர்பு எண்",
    sendOtp: "OTP அனுப்பு",
    verifyOtp: "OTP சரிபார்",
    enterOtp: "OTP உள்ளிடவும்",
    dob: "பிறந்த தேதி",
    age: "வயது",
    height: "உயரம்",
    maritalStatus: "திருமண நிலை",
    education: "கல்வி",
    occupation: "தொழில்",
    salary: "ஆண்டு சம்பளம்",
    religion: "மதம்",
    community: "சமூகம்",
    subCaste: "உள் பிரிவு",
    motherTongue: "தாய்மொழி",
    country: "நாடு",
    state: "மாநிலம்",
    district: "மாவட்டம்",
    city: "நகரம்",
    familyDetails: "குடும்ப விவரங்கள்",
    aboutMe: "என்னைப் பற்றி",
    profilePhoto: "சுயவிவர புகைப்படம்",
    photos: "புகைப்படங்கள்",
    horoscope: "ஜாதகம்",
    single: "திருமணமாகாதவர்",
    divorced: "விவாகரத்து",
    widowed: "விதவை/விதுரர்",
    married: "திருமணமானவர்",
    active: "செயலில்",
    inactive: "செயலற்ற",
    deleted: "நீக்கப்பட்ட",
    saveProfile: "சுயவிவரம் சேமி",
    editProfile: "சுயவிவரம் திருத்து",
    sendInterest: "விருப்பம் அனுப்பு",
    accept: "ஏற்கவும்",
    reject: "நிராகரி",
    addToShortlist: "குறுந்தேர்வு",
    block: "தடை",
    dashboard: "டாஷ்போர்டு",
    totalUsers: "மொத்த பயனர்கள்",
    activeProfiles: "செயலில் உள்ள சுயவிவரங்கள்",
    marriedProfiles: "திருமணமான சுயவிவரங்கள்",
    successCount: "வெற்றிக் கதைகள்",
    newRegistrations: "புதிய பதிவுகள்",
    approve: "அனுமதி",
    pending: "ஒப்புதலுக்கு காத்திருக்கிறது",
    approved: "ஒப்புதல் அளிக்கப்பட்டது",
    rejected: "நிராகரிக்கப்பட்டது",
    marriedDate: "திருமண தேதி",
    partnerName: "துணை பெயர்",
    marriageType: "திருமண வகை",
    arranged: "நிச்சயிக்கப்பட்ட",
    love: "காதல்",
    matrimonyMatch: "மேட்ரிமோனி பொருத்தம்",
    photoPrivacy: "புகைப்பட தனியுரிமை",
    public: "பொது",
    acceptedOnly: "ஏற்றுக்கொண்டவர்கள் மட்டும்",
    loggedInOnly: "உள்நுழைந்தவர்கள் மட்டும்",
    ageRange: "வயது வரம்பு",
    filterDistrict: "மாவட்டம்",
    filterEducation: "கல்வி",
    filterJob: "தொழில்",
    filterMarital: "திருமண நிலை",
    filterSubCaste: "உள் பிரிவு",
    noResults: "பொருத்தமான சுயவிவரங்கள் இல்லை",
    viewProfile: "சுயவிவரம் பார்",
    personalDetails: "தனிப்பட்ட விவரங்கள்",
    communityDetails: "சமூக விவரங்கள்",
    locationDetails: "இடம்",
    additionalDetails: "கூடுதல் விவரங்கள்",
    marriageDetails: "திருமண விவரங்கள்",
    notifications: "அறிவிப்புகள்",
    settings: "அமைப்புகள்",
    language: "மொழி",
    tamil: "தமிழ்",
    english: "English",
    createProfile: "சுயவிவரம் உருவாக்கு",
    step: "படி",
    next: "அடுத்து",
    previous: "முந்தைய",
    submit: "சமர்ப்பி",
    welcomeMsg: "ஆறுநாட்டு வெள்ளாளர் சமூகத்தில் உங்கள் சரியான வாழ்க்கை துணையை கண்டறியுங்கள்",
    featuredProfiles: "சிறப்பு சுயவிவரங்கள்",
    recentMatches: "சமீபத்திய பொருத்தங்கள்",
    howItWorks: "எப்படி செயல்படுகிறது",
    step1Title: "பதிவு செய்",
    step1Desc: "மின்னஞ்சல் அல்லது மொபைல் OTP மூலம் கணக்கை உருவாக்குங்கள்",
    step2Title: "சுயவிவரம் உருவாக்கு",
    step2Desc: "உங்கள் தனிப்பட்ட, குடும்ப மற்றும் விருப்ப விவரங்களைச் சேர்க்கவும்",
    step3Title: "பொருத்தம் பெறுங்கள்",
    step3Desc: "நிர்வாகி ஒப்புதல் அளித்தவுடன் பொருத்தங்கள் வரத் தொடங்கும்",
    step4Title: "இணையுங்கள்",
    step4Desc: "விருப்பம் அனுப்பி, தொடர்பு கொண்டு உங்கள் வாழ்க்கை துணையை கண்டறியுங்கள்",
    interestSent: "விருப்பம் அனுப்பப்பட்டது",
    interestReceived: "விருப்பம் பெறப்பட்டது",
    accepted: "ஏற்கப்பட்டது",
    profileId: "சுயவிவர எண்",
    yrs: "வயது",
    lpa: "லட்சம்/வருடம்",
    mapPartner: "துணை இணை",
    reports: "அறிக்கைகள்",
    manageUsers: "பயனர்கள் நிர்வகி",
    approveUsers: "பயனர் ஒப்புதல்",
    marriedUsers: "திருமணமானவர்கள்",
    allUsers: "அனைத்து பயனர்கள்",
    searchProfiles: "சுயவிவரங்கள் தேடு",
  },
};

const DISTRICTS = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore",
  "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kancheepuram",
  "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam",
  "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram",
  "Ranipet", "Salem", "Sivagangai", "Tenkasi", "Thanjavur",
  "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupattur",
  "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
  "Viluppuram", "Virudhunagar",
];

const EDUCATIONS = [
  "10th", "12th", "Diploma", "B.E / B.Tech", "B.Sc", "B.Com", "B.A",
  "BBA", "BCA", "M.E / M.Tech", "M.Sc", "M.Com", "M.A", "MBA", "MCA",
  "MBBS", "MD", "B.L / LLB", "Ph.D", "CA", "Other",
];

const OCCUPATIONS = [
  "Private Employee", "Government Employee", "Business", "Self Employed",
  "Doctor", "Engineer", "Teacher/Professor", "Lawyer", "CA/Accountant",
  "IT Professional", "Bank Employee", "Police/Army", "Agriculture",
  "Not Working", "Student", "Other",
];

const MARITAL_STATUSES = ["single", "divorced", "widowed"];

// ─── Sample Data ──────────────────────────────────────────────────────────────
const SAMPLE_PROFILES = [
  {
    id: "1", profile_id: "AVS-BR-001", type: "bride", name: "Priya Selvan",
    age: 25, dob: "2001-03-15", height: "5'4\"", education: "M.E / M.Tech",
    occupation: "IT Professional", salary: "8", marital_status: "single",
    religion: "Hindu", community: "Arunattu Vellalar", sub_caste: "Kongu Vellalar",
    mother_tongue: "Tamil", country: "India", state: "Tamil Nadu",
    district: "Coimbatore", city: "Coimbatore", about: "Working as a software engineer in a reputed MNC. Looking for a well-educated partner.",
    family: "Father: Retired Government Employee, Mother: Homemaker, 1 Brother (Married)",
    photo_privacy: "public", profile_status: "active", approval_status: "approved",
    avatar: "PR",
  },
  {
    id: "2", profile_id: "AVS-GR-001", type: "groom", name: "Karthik Raja",
    age: 28, dob: "1998-07-22", height: "5'10\"", education: "MBA",
    occupation: "Business", salary: "12", marital_status: "single",
    religion: "Hindu", community: "Arunattu Vellalar", sub_caste: "Kongu Vellalar",
    mother_tongue: "Tamil", country: "India", state: "Tamil Nadu",
    district: "Salem", city: "Salem", about: "Running a family business in textiles. Looking for a caring and understanding life partner.",
    family: "Father: Businessman, Mother: Homemaker, 1 Sister (Married)",
    photo_privacy: "public", profile_status: "active", approval_status: "approved",
    avatar: "KR",
  },
  {
    id: "3", profile_id: "AVS-BR-002", type: "bride", name: "Divya Kumar",
    age: 24, dob: "2002-01-10", height: "5'3\"", education: "MBBS",
    occupation: "Doctor", salary: "10", marital_status: "single",
    religion: "Hindu", community: "Arunattu Vellalar", sub_caste: "",
    mother_tongue: "Tamil", country: "India", state: "Tamil Nadu",
    district: "Madurai", city: "Madurai", about: "Completed MBBS and currently doing internship. Looking for a well-settled groom.",
    family: "Father: Doctor, Mother: Teacher, 1 Brother",
    photo_privacy: "loggedIn", profile_status: "active", approval_status: "approved",
    avatar: "DK",
  },
  {
    id: "4", profile_id: "AVS-GR-002", type: "groom", name: "Surya Prakash",
    age: 30, dob: "1996-11-05", height: "5'9\"", education: "B.E / B.Tech",
    occupation: "Engineer", salary: "15", marital_status: "single",
    religion: "Hindu", community: "Arunattu Vellalar", sub_caste: "Kongu Vellalar",
    mother_tongue: "Tamil", country: "India", state: "Tamil Nadu",
    district: "Chennai", city: "Chennai", about: "Working in a top IT company. Family oriented and value traditions.",
    family: "Father: Government Employee, Mother: Homemaker, 1 Sister",
    photo_privacy: "public", profile_status: "active", approval_status: "approved",
    avatar: "SP",
  },
  {
    id: "5", profile_id: "AVS-BR-003", type: "bride", name: "Meena Devi",
    age: 26, dob: "2000-05-20", height: "5'5\"", education: "CA",
    occupation: "CA/Accountant", salary: "9", marital_status: "single",
    religion: "Hindu", community: "Arunattu Vellalar", sub_caste: "",
    mother_tongue: "Tamil", country: "India", state: "Tamil Nadu",
    district: "Tiruchirappalli", city: "Trichy", about: "Chartered Accountant working in a Big 4 firm. Loves music and cooking.",
    family: "Father: Bank Manager, Mother: Teacher, No siblings",
    photo_privacy: "public", profile_status: "active", approval_status: "pending",
    avatar: "MD",
  },
  {
    id: "6", profile_id: "AVS-GR-003", type: "groom", name: "Arun Mohan",
    age: 27, dob: "1999-09-12", height: "5'11\"", education: "M.Sc",
    occupation: "Teacher/Professor", salary: "6", marital_status: "divorced",
    religion: "Hindu", community: "Arunattu Vellalar", sub_caste: "",
    mother_tongue: "Tamil", country: "India", state: "Tamil Nadu",
    district: "Thanjavur", city: "Thanjavur", about: "Assistant Professor in a reputed college. Simple and down to earth person.",
    family: "Father: Retired, Mother: Homemaker, 2 Sisters (Married)",
    photo_privacy: "public", profile_status: "active", approval_status: "approved",
    avatar: "AM",
  },
];

const SAMPLE_NOTIFICATIONS = [
  { id: 1, type: "interest", message: "Karthik Raja (AVS-GR-001) sent you an interest", time: "2 hours ago", read: false },
  { id: 2, type: "match", message: "New match found! Surya Prakash matches your preferences", time: "1 day ago", read: false },
  { id: 3, type: "approved", message: "Your profile has been approved by admin", time: "2 days ago", read: true },
  { id: 4, type: "anniversary", message: "Happy Wedding Anniversary! Wishing you a wonderful year ahead. - AVS Matrimony", time: "5 days ago", read: true },
];

// ─── Utility ──────────────────────────────────────────────────────────────────
const calcAge = (dob) => {
  if (!dob) return "";
  const d = new Date(dob);
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
};

// ─── Icons (inline SVG) ──────────────────────────────────────────────────────
const Icon = ({ name, size = 20, className = "" }) => {
  const icons = {
    home: <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />,
    search: <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
    heart: <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />,
    star: <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />,
    user: <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
    users: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></>,
    bell: <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" /></>,
    check: <path d="M5 13l4 4L19 7" />,
    x: <path d="M6 18L18 6M6 6l12 12" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    chevronRight: <path d="M9 5l7 7-7 7" />,
    chevronDown: <path d="M19 9l-7 7-7-7" />,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><path d="M22 6l-10 7L2 6" /></>,
    phone: <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    award: <><circle cx="12" cy="8" r="7" /><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" /></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></>,
    filter: <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>,
    lock: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></>,
    logout: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><path d="M16 17l5-5-5-5M21 12H9" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    edit: <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></>,
    trash: <><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></>,
    link: <><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" /></>,
    activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
    trendingUp: <path d="M23 6l-9.5 9.5-5-5L1 18" />,
    barChart: <><rect x="18" y="3" width="4" height="18" /><rect x="10" y="8" width="4" height="13" /><rect x="2" y="13" width="4" height="8" /></>,
    pieChart: <><path d="M21.21 15.89A10 10 0 118 2.83" /><path d="M22 12A10 10 0 0012 2v10z" /></>,
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round" className={className} style={{ flexShrink: 0 }}>
      {icons[name]}
    </svg>
  );
};

// ─── Global Styles ────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&family=Noto+Sans+Tamil:wght@300;400;500;600;700&display=swap');

    :root {
      --clr-saffron: #E8652E;
      --clr-saffron-light: #F4A261;
      --clr-gold: #D4A843;
      --clr-gold-light: #F2E4B3;
      --clr-maroon: #8B1A1A;
      --clr-maroon-dark: #5C1010;
      --clr-cream: #FFF8F0;
      --clr-cream-dark: #F5EDE0;
      --clr-olive: #4A6741;
      --clr-olive-light: #7BA370;
      --clr-text: #2D2418;
      --clr-text-muted: #8B7D6B;
      --clr-border: #E8DFD3;
      --clr-white: #FFFFFF;
      --clr-bg: #FDFAF5;
      --clr-surface: #FFFFFF;
      --clr-surface-alt: #F9F4EC;
      --clr-danger: #C53030;
      --clr-success: #38A169;
      --clr-info: #3182CE;
      --font-display: 'Playfair Display', serif;
      --font-body: 'DM Sans', 'Noto Sans Tamil', sans-serif;
      --shadow-sm: 0 1px 3px rgba(45,36,24,0.08);
      --shadow-md: 0 4px 16px rgba(45,36,24,0.1);
      --shadow-lg: 0 8px 32px rgba(45,36,24,0.12);
      --shadow-xl: 0 16px 48px rgba(45,36,24,0.16);
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --radius-xl: 24px;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    .avs-root {
      font-family: var(--font-body);
      background: var(--clr-bg);
      color: var(--clr-text);
      min-height: 100vh;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    .avs-root input, .avs-root select, .avs-root textarea, .avs-root button {
      font-family: var(--font-body);
    }

    /* Patterns & Decorations */
    .kolam-border {
      background-image: repeating-linear-gradient(
        90deg,
        var(--clr-gold) 0px, var(--clr-gold) 4px,
        transparent 4px, transparent 8px,
        var(--clr-saffron) 8px, var(--clr-saffron) 12px,
        transparent 12px, transparent 16px
      );
      height: 4px;
    }

    .gradient-saffron {
      background: linear-gradient(135deg, var(--clr-maroon) 0%, var(--clr-saffron) 50%, var(--clr-gold) 100%);
    }

    .text-gradient {
      background: linear-gradient(135deg, var(--clr-maroon) 0%, var(--clr-saffron) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: var(--radius-sm);
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      border: none;
      transition: all 0.2s ease;
      text-decoration: none;
      white-space: nowrap;
    }

    .btn:active { transform: scale(0.97); }

    .btn-primary {
      background: linear-gradient(135deg, var(--clr-saffron) 0%, var(--clr-maroon) 100%);
      color: white;
    }
    .btn-primary:hover { opacity: 0.9; box-shadow: var(--shadow-md); }

    .btn-secondary {
      background: var(--clr-surface);
      color: var(--clr-text);
      border: 1.5px solid var(--clr-border);
    }
    .btn-secondary:hover { border-color: var(--clr-saffron); color: var(--clr-saffron); }

    .btn-gold {
      background: linear-gradient(135deg, var(--clr-gold) 0%, var(--clr-saffron-light) 100%);
      color: var(--clr-maroon-dark);
    }

    .btn-success { background: var(--clr-success); color: white; }
    .btn-danger { background: var(--clr-danger); color: white; }
    .btn-sm { padding: 6px 14px; font-size: 13px; }
    .btn-lg { padding: 14px 32px; font-size: 16px; }
    .btn-block { width: 100%; justify-content: center; }

    /* Cards */
    .card {
      background: var(--clr-surface);
      border-radius: var(--radius-md);
      border: 1px solid var(--clr-border);
      overflow: hidden;
      transition: all 0.2s ease;
    }
    .card:hover { box-shadow: var(--shadow-md); }
    .card-body { padding: 20px; }

    /* Form elements */
    .form-group { margin-bottom: 16px; }
    .form-label {
      display: block;
      font-size: 13px;
      font-weight: 600;
      color: var(--clr-text);
      margin-bottom: 6px;
      letter-spacing: 0.3px;
    }
    .form-input {
      width: 100%;
      padding: 10px 14px;
      border: 1.5px solid var(--clr-border);
      border-radius: var(--radius-sm);
      font-size: 14px;
      background: var(--clr-white);
      color: var(--clr-text);
      transition: border-color 0.2s;
      outline: none;
    }
    .form-input:focus { border-color: var(--clr-saffron); box-shadow: 0 0 0 3px rgba(232,101,46,0.1); }
    .form-input::placeholder { color: var(--clr-text-muted); }

    select.form-input { cursor: pointer; appearance: auto; }
    textarea.form-input { resize: vertical; min-height: 80px; }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      cursor: pointer;
    }
    .checkbox-label input[type="checkbox"] {
      width: 18px; height: 18px;
      accent-color: var(--clr-saffron);
    }

    /* Profile Avatar */
    .avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      font-weight: 700;
      text-transform: uppercase;
      flex-shrink: 0;
    }
    .avatar-sm { width: 36px; height: 36px; font-size: 13px; }
    .avatar-md { width: 48px; height: 48px; font-size: 16px; }
    .avatar-lg { width: 72px; height: 72px; font-size: 24px; }
    .avatar-xl { width: 120px; height: 120px; font-size: 40px; }
    .avatar-bride { background: linear-gradient(135deg, #FFD1DC, #FFB6C1); color: var(--clr-maroon); }
    .avatar-groom { background: linear-gradient(135deg, #B8D4E3, #87CEEB); color: #1a3a5c; }

    /* Badge */
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
    .badge-bride { background: #FFE8ED; color: var(--clr-maroon); }
    .badge-groom { background: #E3F0F8; color: #1a3a5c; }
    .badge-active { background: #E6F9EE; color: #1B7A3D; }
    .badge-pending { background: #FFF3E0; color: #E65100; }
    .badge-married { background: #F3E8FF; color: #6B21A8; }
    .badge-approved { background: #E6F9EE; color: #1B7A3D; }
    .badge-rejected { background: #FEE2E2; color: var(--clr-danger); }

    /* Stat Card */
    .stat-card {
      background: var(--clr-surface);
      border-radius: var(--radius-md);
      padding: 20px;
      border: 1px solid var(--clr-border);
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }
    .stat-icon {
      width: 48px; height: 48px;
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .stat-value { font-size: 28px; font-weight: 700; font-family: var(--font-display); line-height: 1.2; }
    .stat-label { font-size: 13px; color: var(--clr-text-muted); margin-top: 2px; }

    /* Table */
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px 16px; text-align: left; font-size: 14px; }
    th { font-weight: 600; color: var(--clr-text-muted); font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 2px solid var(--clr-border); }
    td { border-bottom: 1px solid var(--clr-border); }
    tr:hover td { background: var(--clr-surface-alt); }

    /* Notification dot */
    .notif-dot {
      width: 8px; height: 8px;
      background: var(--clr-saffron);
      border-radius: 50%;
      position: absolute;
      top: -2px; right: -2px;
    }

    /* Tabs */
    .tabs { display: flex; border-bottom: 2px solid var(--clr-border); gap: 4px; overflow-x: auto; }
    .tab {
      padding: 10px 20px;
      font-size: 14px;
      font-weight: 500;
      color: var(--clr-text-muted);
      cursor: pointer;
      border-bottom: 2px solid transparent;
      margin-bottom: -2px;
      white-space: nowrap;
      background: none;
      border-top: none;
      border-left: none;
      border-right: none;
      transition: all 0.2s;
    }
    .tab:hover { color: var(--clr-saffron); }
    .tab.active { color: var(--clr-saffron); border-bottom-color: var(--clr-saffron); font-weight: 600; }

    /* Steps */
    .steps { display: flex; align-items: center; gap: 0; margin-bottom: 32px; }
    .step-item {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1;
    }
    .step-circle {
      width: 32px; height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 700;
      flex-shrink: 0;
      border: 2px solid var(--clr-border);
      color: var(--clr-text-muted);
      background: var(--clr-white);
    }
    .step-circle.active { background: var(--clr-saffron); color: white; border-color: var(--clr-saffron); }
    .step-circle.done { background: var(--clr-success); color: white; border-color: var(--clr-success); }
    .step-line { flex: 1; height: 2px; background: var(--clr-border); margin: 0 8px; }
    .step-line.done { background: var(--clr-success); }
    .step-label { font-size: 12px; color: var(--clr-text-muted); display: none; }

    /* Notification item */
    .notif-item {
      display: flex;
      gap: 12px;
      padding: 14px 16px;
      border-bottom: 1px solid var(--clr-border);
      cursor: pointer;
      transition: background 0.15s;
    }
    .notif-item:hover { background: var(--clr-surface-alt); }
    .notif-item.unread { background: #FFF8F0; }
    .notif-icon {
      width: 40px; height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    /* Animations */
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    .animate-in { animation: fadeIn 0.4s ease forwards; }
    .animate-slide { animation: slideIn 0.3s ease forwards; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--clr-border); border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--clr-text-muted); }

    /* Layout */
    .page-container { max-width: 1200px; margin: 0 auto; padding: 0 16px; }

    /* Responsive */
    @media (max-width: 768px) {
      .hide-mobile { display: none !important; }
      .step-label { display: none !important; }
    }
    @media (min-width: 769px) {
      .hide-desktop { display: none !important; }
      .step-label { display: block; }
    }

    /* Empty state */
    .empty-state {
      text-align: center;
      padding: 48px 20px;
      color: var(--clr-text-muted);
    }
    .empty-state svg { opacity: 0.3; margin-bottom: 16px; }

    /* Modal overlay */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      padding: 20px;
    }
    .modal-content {
      background: var(--clr-white);
      border-radius: var(--radius-lg);
      max-width: 560px;
      width: 100%;
      max-height: 85vh;
      overflow-y: auto;
      box-shadow: var(--shadow-xl);
    }
    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 24px;
      border-bottom: 1px solid var(--clr-border);
    }
    .modal-body { padding: 24px; }
  `}</style>
);

// ─── App State Reducer ────────────────────────────────────────────────────────
const initialState = {
  lang: "en",
  page: "home",
  user: null,
  isAdmin: false,
  profiles: SAMPLE_PROFILES,
  notifications: SAMPLE_NOTIFICATIONS,
  interests: [],
  shortlisted: [],
  blocked: [],
  selectedProfile: null,
  showModal: null,
  sidebarOpen: false,
  searchFilters: { ageMin: "", ageMax: "", district: "", education: "", occupation: "", marital_status: "", sub_caste: "", type: "" },
  regStep: 0,
  regData: { type: "bride", name: "", email: "", whatsapp: "", contact: "", altContact: "", sameAsWhatsapp: true, otp: "", otpSent: false, otpVerified: false },
  profileForm: {},
  adminTab: "dashboard",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_LANG": return { ...state, lang: action.payload };
    case "SET_PAGE": return { ...state, page: action.payload, sidebarOpen: false, selectedProfile: null };
    case "LOGIN": return { ...state, user: action.payload, page: "home" };
    case "LOGIN_ADMIN": return { ...state, isAdmin: true, user: { name: "Admin", email: "admin@avs.com" }, page: "admin" };
    case "LOGOUT": return { ...state, user: null, isAdmin: false, page: "home" };
    case "SELECT_PROFILE": return { ...state, selectedProfile: action.payload, page: "viewProfile" };
    case "TOGGLE_SIDEBAR": return { ...state, sidebarOpen: !state.sidebarOpen };
    case "SET_MODAL": return { ...state, showModal: action.payload };
    case "SET_REG_STEP": return { ...state, regStep: action.payload };
    case "UPDATE_REG": return { ...state, regData: { ...state.regData, ...action.payload } };
    case "UPDATE_FILTERS": return { ...state, searchFilters: { ...state.searchFilters, ...action.payload } };
    case "RESET_FILTERS": return { ...state, searchFilters: initialState.searchFilters };
    case "ADD_INTEREST": {
      if (state.interests.includes(action.payload)) return state;
      return { ...state, interests: [...state.interests, action.payload] };
    }
    case "TOGGLE_SHORTLIST": {
      const exists = state.shortlisted.includes(action.payload);
      return { ...state, shortlisted: exists ? state.shortlisted.filter(id => id !== action.payload) : [...state.shortlisted, action.payload] };
    }
    case "BLOCK_USER": {
      return { ...state, blocked: [...state.blocked, action.payload] };
    }
    case "APPROVE_PROFILE": {
      return { ...state, profiles: state.profiles.map(p => p.id === action.payload ? { ...p, approval_status: "approved" } : p) };
    }
    case "REJECT_PROFILE": {
      return { ...state, profiles: state.profiles.map(p => p.id === action.payload ? { ...p, approval_status: "rejected" } : p) };
    }
    case "SET_ADMIN_TAB": return { ...state, adminTab: action.payload };
    case "UPDATE_PROFILE_FORM": return { ...state, profileForm: { ...state.profileForm, ...action.payload } };
    default: return state;
  }
}

// ─── Components ───────────────────────────────────────────────────────────────

// Header
const Header = ({ state, dispatch, t }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = state.notifications.filter(n => !n.read).length;

  return (
    <>
      <div className="kolam-border" />
      <header style={{
        background: "var(--clr-white)",
        borderBottom: "1px solid var(--clr-border)",
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <div className="page-container" style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 64, gap: 16,
        }}>
          {/* Left */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {state.user && (
              <button className="hide-desktop" onClick={() => dispatch({ type: "TOGGLE_SIDEBAR" })}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--clr-text)", padding: 4 }}>
                <Icon name="menu" size={22} />
              </button>
            )}
            <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
              onClick={() => dispatch({ type: "SET_PAGE", payload: "home" })}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "linear-gradient(135deg, var(--clr-saffron), var(--clr-maroon))",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14,
              }}>A</div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, lineHeight: 1.2 }} className="text-gradient">
                  {t("appName")}
                </div>
                <div style={{ fontSize: 10, color: "var(--clr-text-muted)", fontWeight: 500, letterSpacing: 0.5 }}>
                  {t("free")}
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Language Toggle */}
            <button className="btn btn-sm btn-secondary"
              onClick={() => dispatch({ type: "SET_LANG", payload: state.lang === "en" ? "ta" : "en" })}
              style={{ fontSize: 12, padding: "5px 10px" }}>
              <Icon name="globe" size={14} />
              {state.lang === "en" ? "தமிழ்" : "EN"}
            </button>

            {state.user ? (
              <>
                {/* Notifications */}
                <div style={{ position: "relative" }}>
                  <button onClick={() => setNotifOpen(!notifOpen)}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "var(--clr-text)", padding: 6, position: "relative" }}>
                    <Icon name="bell" size={20} />
                    {unreadCount > 0 && <span className="notif-dot" />}
                  </button>
                  {notifOpen && (
                    <div style={{
                      position: "absolute", right: 0, top: "100%", marginTop: 8,
                      width: 340, background: "var(--clr-white)", borderRadius: "var(--radius-md)",
                      border: "1px solid var(--clr-border)", boxShadow: "var(--shadow-lg)", zIndex: 60,
                    }} className="animate-in">
                      <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--clr-border)", fontWeight: 600, fontSize: 15 }}>
                        {t("notifications")}
                      </div>
                      {state.notifications.map(n => (
                        <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                          <div className="notif-icon" style={{
                            background: n.type === "interest" ? "#FFE8ED" : n.type === "match" ? "#E6F9EE" : n.type === "anniversary" ? "#F3E8FF" : "#E3F0F8",
                            color: n.type === "interest" ? "var(--clr-maroon)" : n.type === "match" ? "#1B7A3D" : n.type === "anniversary" ? "#6B21A8" : "#1a3a5c",
                          }}>
                            <Icon name={n.type === "interest" ? "heart" : n.type === "match" ? "users" : n.type === "anniversary" ? "award" : "check"} size={18} />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, lineHeight: 1.4 }}>{n.message}</div>
                            <div style={{ fontSize: 11, color: "var(--clr-text-muted)", marginTop: 2 }}>{n.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Profile */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: 4 }}>
                  <div className="avatar avatar-sm avatar-bride" style={{ cursor: "pointer" }}
                    onClick={() => dispatch({ type: "SET_PAGE", payload: "profile" })}>
                    {state.user.name?.[0] || "U"}
                  </div>
                  <button className="btn btn-sm btn-secondary hide-mobile" onClick={() => dispatch({ type: "LOGOUT" })}
                    style={{ fontSize: 12, padding: "5px 10px" }}>
                    <Icon name="logout" size={14} />
                  </button>
                </div>
              </>
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-sm btn-secondary" onClick={() => dispatch({ type: "SET_PAGE", payload: "login" })}>
                  {t("login")}
                </button>
                <button className="btn btn-sm btn-primary" onClick={() => dispatch({ type: "SET_PAGE", payload: "register" })}>
                  {t("register")}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      {/* Click outside to close notifications */}
      {notifOpen && <div style={{ position: "fixed", inset: 0, zIndex: 49 }} onClick={() => setNotifOpen(false)} />}
    </>
  );
};

// Sidebar Navigation
const Sidebar = ({ state, dispatch, t }) => {
  const navItems = state.isAdmin
    ? [
        { id: "admin", icon: "grid", label: t("admin") },
        { id: "home", icon: "home", label: t("home") },
      ]
    : [
        { id: "home", icon: "home", label: t("home") },
        { id: "search", icon: "search", label: t("search") },
        { id: "matches", icon: "heart", label: t("matches") },
        { id: "interests", icon: "mail", label: t("interests") },
        { id: "shortlist", icon: "star", label: t("shortlist") },
        { id: "profile", icon: "user", label: t("profile") },
      ];

  return (
    <>
      {state.sidebarOpen && (
        <div className="hide-desktop" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 59 }}
          onClick={() => dispatch({ type: "TOGGLE_SIDEBAR" })} />
      )}
      <nav style={{
        width: 220, background: "var(--clr-white)", borderRight: "1px solid var(--clr-border)",
        height: "calc(100vh - 68px)", position: "fixed", top: 68, left: state.sidebarOpen ? 0 : -240,
        zIndex: 60, transition: "left 0.3s ease", overflowY: "auto", padding: "16px 0",
      }} className={window.innerWidth > 768 ? "" : ""}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => dispatch({ type: "SET_PAGE", payload: item.id })}
            style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", width: "100%",
              background: state.page === item.id ? "var(--clr-surface-alt)" : "none",
              border: "none", cursor: "pointer", fontSize: 14, fontWeight: state.page === item.id ? 600 : 400,
              color: state.page === item.id ? "var(--clr-saffron)" : "var(--clr-text)",
              borderRight: state.page === item.id ? "3px solid var(--clr-saffron)" : "3px solid transparent",
              transition: "all 0.15s",
            }}>
            <Icon name={item.icon} size={18} />
            {item.label}
          </button>
        ))}
        {state.user && !state.isAdmin && (
          <button onClick={() => dispatch({ type: "LOGIN_ADMIN" })}
            style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", width: "100%",
              background: "none", border: "none", cursor: "pointer", fontSize: 14,
              color: "var(--clr-text-muted)", marginTop: 20,
              borderRight: "3px solid transparent",
            }}>
            <Icon name="shield" size={18} />
            {t("admin")} (Demo)
          </button>
        )}
      </nav>
    </>
  );
};

// Bottom Navigation (Mobile)
const BottomNav = ({ state, dispatch, t }) => {
  if (!state.user) return null;
  const items = [
    { id: "home", icon: "home", label: t("home") },
    { id: "search", icon: "search", label: t("search") },
    { id: "matches", icon: "heart", label: t("matches") },
    { id: "interests", icon: "mail", label: t("interests") },
    { id: "profile", icon: "user", label: t("profile") },
  ];
  return (
    <div className="hide-desktop" style={{
      position: "fixed", bottom: 0, left: 0, right: 0, background: "var(--clr-white)",
      borderTop: "1px solid var(--clr-border)", display: "flex", zIndex: 50, paddingBottom: "env(safe-area-inset-bottom)",
    }}>
      {items.map(item => (
        <button key={item.id} onClick={() => dispatch({ type: "SET_PAGE", payload: item.id })}
          style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            padding: "8px 4px", background: "none", border: "none", cursor: "pointer",
            color: state.page === item.id ? "var(--clr-saffron)" : "var(--clr-text-muted)",
            fontSize: 10, fontWeight: state.page === item.id ? 600 : 400,
          }}>
          <Icon name={item.icon} size={20} />
          {item.label}
        </button>
      ))}
    </div>
  );
};

// ─── Profile Card ─────────────────────────────────────────────────────────────
const ProfileCard = ({ profile, state, dispatch, t, compact = false }) => {
  const isShortlisted = state.shortlisted.includes(profile.id);
  const interestSent = state.interests.includes(profile.id);

  if (compact) {
    return (
      <div className="card" style={{ cursor: "pointer" }}
        onClick={() => dispatch({ type: "SELECT_PROFILE", payload: profile })}>
        <div style={{ padding: 16, display: "flex", gap: 14, alignItems: "center" }}>
          <div className={`avatar avatar-md avatar-${profile.type}`}>{profile.avatar}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 14 }}>{profile.name}</div>
            <div style={{ fontSize: 12, color: "var(--clr-text-muted)" }}>
              {profile.age} {t("yrs")} · {profile.education} · {profile.district}
            </div>
          </div>
          <span className={`badge badge-${profile.type}`}>{t(profile.type)}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card animate-in" style={{ display: "flex", flexDirection: "column" }}>
      <div style={{
        height: 80,
        background: profile.type === "bride"
          ? "linear-gradient(135deg, #FFD1DC 0%, #FFB6C1 50%, #FFC0CB 100%)"
          : "linear-gradient(135deg, #B8D4E3 0%, #87CEEB 50%, #ADD8E6 100%)",
        position: "relative",
      }}>
        <span className={`badge badge-${profile.type}`} style={{ position: "absolute", top: 10, right: 10 }}>
          {t(profile.type)}
        </span>
      </div>
      <div style={{ padding: "0 20px 20px", marginTop: -30, position: "relative" }}>
        <div className={`avatar avatar-lg avatar-${profile.type}`} style={{ border: "3px solid white", boxShadow: "var(--shadow-sm)" }}>
          {profile.avatar}
        </div>
        <div style={{ marginTop: 10 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 17 }}>{profile.name}</div>
          <div style={{ fontSize: 12, color: "var(--clr-text-muted)", marginTop: 2 }}>{profile.profile_id}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12, fontSize: 13, color: "var(--clr-text)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Icon name="calendar" size={13} className="" /> {profile.age} {t("yrs")}
          </span>
          <span style={{ color: "var(--clr-border)" }}>·</span>
          <span>{profile.height}</span>
          <span style={{ color: "var(--clr-border)" }}>·</span>
          <span>{profile.education}</span>
        </div>
        <div style={{ fontSize: 13, color: "var(--clr-text-muted)", marginTop: 4 }}>
          {profile.occupation} · {profile.district}
        </div>
        {profile.salary && (
          <div style={{ fontSize: 12, color: "var(--clr-text-muted)", marginTop: 2 }}>
            ₹{profile.salary} {t("lpa")}
          </div>
        )}
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          <button className="btn btn-sm btn-primary" style={{ flex: 1 }}
            onClick={() => dispatch({ type: "SELECT_PROFILE", payload: profile })}>
            {t("viewProfile")}
          </button>
          {state.user && !state.isAdmin && (
            <button className={`btn btn-sm ${isShortlisted ? 'btn-gold' : 'btn-secondary'}`}
              onClick={(e) => { e.stopPropagation(); dispatch({ type: "TOGGLE_SHORTLIST", payload: profile.id }); }}
              title={t("addToShortlist")}>
              <Icon name="star" size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Pages ────────────────────────────────────────────────────────────────────

// Home Page
const HomePage = ({ state, dispatch, t }) => (
  <div className="animate-in">
    {/* Hero */}
    <section style={{
      padding: "48px 0 40px",
      background: "linear-gradient(180deg, var(--clr-cream) 0%, var(--clr-bg) 100%)",
      textAlign: "center",
    }}>
      <div className="page-container">
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6, background: "var(--clr-gold-light)",
          padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600, color: "var(--clr-maroon-dark)",
          marginBottom: 20,
        }}>
          <Icon name="award" size={14} />
          Arunattu Vellalar Community
        </div>
        <h1 style={{
          fontFamily: "var(--font-display)", fontSize: "clamp(28px, 5vw, 42px)",
          fontWeight: 700, lineHeight: 1.2, maxWidth: 600, margin: "0 auto 16px",
        }}>
          <span className="text-gradient">{t("welcomeMsg")}</span>
        </h1>
        <p style={{ fontSize: 16, color: "var(--clr-text-muted)", maxWidth: 480, margin: "0 auto 28px" }}>
          {t("tagline")}
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {!state.user ? (
            <>
              <button className="btn btn-lg btn-primary" onClick={() => dispatch({ type: "SET_PAGE", payload: "register" })}>
                {t("register")} <Icon name="chevronRight" size={18} />
              </button>
              <button className="btn btn-lg btn-secondary" onClick={() => dispatch({ type: "SET_PAGE", payload: "login" })}>
                {t("login")}
              </button>
            </>
          ) : (
            <button className="btn btn-lg btn-primary" onClick={() => dispatch({ type: "SET_PAGE", payload: "search" })}>
              {t("searchProfiles")} <Icon name="search" size={18} />
            </button>
          )}
        </div>
      </div>
    </section>

    {/* How It Works */}
    <section style={{ padding: "48px 0" }}>
      <div className="page-container">
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, textAlign: "center", marginBottom: 32 }}>
          {t("howItWorks")}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {[
            { icon: "user", title: t("step1Title"), desc: t("step1Desc"), color: "#E3F0F8" },
            { icon: "edit", title: t("step2Title"), desc: t("step2Desc"), color: "#FFE8ED" },
            { icon: "heart", title: t("step3Title"), desc: t("step3Desc"), color: "#E6F9EE" },
            { icon: "link", title: t("step4Title"), desc: t("step4Desc"), color: "#F3E8FF" },
          ].map((step, i) => (
            <div key={i} className="card" style={{ textAlign: "center", padding: 24 }}>
              <div style={{
                width: 56, height: 56, borderRadius: "50%", background: step.color,
                display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px",
              }}>
                <Icon name={step.icon} size={24} />
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, marginBottom: 6 }}>
                {step.title}
              </div>
              <div style={{ fontSize: 13, color: "var(--clr-text-muted)", lineHeight: 1.5 }}>{step.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Featured Profiles */}
    <section style={{ padding: "0 0 48px" }}>
      <div className="page-container">
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700, marginBottom: 24 }}>
          {t("featuredProfiles")}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {state.profiles.filter(p => p.approval_status === "approved").slice(0, 4).map(p => (
            <ProfileCard key={p.id} profile={p} state={state} dispatch={dispatch} t={t} />
          ))}
        </div>
      </div>
    </section>
  </div>
);

// Login Page
const LoginPage = ({ state, dispatch, t }) => {
  const [loginType, setLoginType] = useState("email");
  const [value, setValue] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const handleLogin = () => {
    dispatch({
      type: "LOGIN",
      payload: {
        name: "Priya Selvan",
        email: "priya@example.com",
        profile_id: "AVS-BR-001",
        type: "bride",
      },
    });
  };

  return (
    <div className="animate-in" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 180px)", padding: 20 }}>
      <div className="card" style={{ maxWidth: 420, width: "100%" }}>
        <div style={{ padding: "32px 28px" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{
              width: 56, height: 56, borderRadius: "50%", margin: "0 auto 14px",
              background: "linear-gradient(135deg, var(--clr-saffron), var(--clr-maroon))",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20,
            }}>A</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700 }}>{t("login")}</h2>
            <p style={{ fontSize: 13, color: "var(--clr-text-muted)", marginTop: 4 }}>{t("appName")}</p>
          </div>

          {/* Login Type */}
          <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
            {["email", "mobile"].map(type => (
              <button key={type} className={`btn btn-sm ${loginType === type ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1 }} onClick={() => { setLoginType(type); setOtpSent(false); setValue(""); setOtp(""); }}>
                <Icon name={type === "email" ? "mail" : "phone"} size={14} />
                {type === "email" ? t("email") : "Mobile"}
              </button>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label">{loginType === "email" ? t("email") : "Mobile Number"}</label>
            <input className="form-input" type={loginType === "email" ? "email" : "tel"}
              placeholder={loginType === "email" ? "name@example.com" : "+91 XXXXX XXXXX"}
              value={value} onChange={e => setValue(e.target.value)} />
          </div>

          {!otpSent ? (
            <button className="btn btn-primary btn-block btn-lg" onClick={() => setOtpSent(true)}>
              {t("sendOtp")} <Icon name="chevronRight" size={16} />
            </button>
          ) : (
            <>
              <div className="form-group">
                <label className="form-label">{t("enterOtp")}</label>
                <input className="form-input" type="text" placeholder="Enter 6-digit OTP"
                  value={otp} onChange={e => setOtp(e.target.value)} maxLength={6}
                  style={{ letterSpacing: 8, textAlign: "center", fontSize: 20, fontWeight: 700 }} />
                <div style={{ fontSize: 12, color: "var(--clr-success)", marginTop: 6 }}>
                  ✓ OTP sent to {value || "your " + loginType} (Demo: use any 6 digits)
                </div>
              </div>
              <button className="btn btn-primary btn-block btn-lg" onClick={handleLogin}>
                {t("verifyOtp")} & {t("login")} <Icon name="check" size={16} />
              </button>
            </>
          )}

          <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "var(--clr-text-muted)" }}>
            Don't have an account?{" "}
            <span style={{ color: "var(--clr-saffron)", cursor: "pointer", fontWeight: 600 }}
              onClick={() => dispatch({ type: "SET_PAGE", payload: "register" })}>
              {t("register")}
            </span>
          </div>

          {/* Demo Admin Login */}
          <div style={{ borderTop: "1px solid var(--clr-border)", marginTop: 20, paddingTop: 16, textAlign: "center" }}>
            <button className="btn btn-sm btn-secondary" onClick={() => dispatch({ type: "LOGIN_ADMIN" })}>
              <Icon name="shield" size={14} /> Admin Demo Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Registration Page
const RegisterPage = ({ state, dispatch, t }) => {
  const { regData, regStep } = state;
  const update = (data) => dispatch({ type: "UPDATE_REG", payload: data });

  const steps = [
    { label: t("type"), icon: "user" },
    { label: t("personalDetails"), icon: "edit" },
    { label: "OTP", icon: "lock" },
  ];

  const handleRegister = () => {
    dispatch({
      type: "LOGIN",
      payload: {
        name: regData.name,
        email: regData.email,
        type: regData.type,
        profile_id: regData.type === "bride" ? "AVS-BR-004" : "AVS-GR-004",
      },
    });
  };

  return (
    <div className="animate-in" style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", minHeight: "calc(100vh - 180px)", padding: "32px 20px" }}>
      <div className="card" style={{ maxWidth: 520, width: "100%" }}>
        <div style={{ padding: "28px 24px" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 4, textAlign: "center" }}>
            {t("register")}
          </h2>
          <p style={{ fontSize: 13, color: "var(--clr-text-muted)", textAlign: "center", marginBottom: 24 }}>
            {t("appName")} - {t("tagline")}
          </p>

          {/* Steps */}
          <div className="steps">
            {steps.map((s, i) => (
              <div key={i} className="step-item">
                <div className={`step-circle ${i < regStep ? 'done' : i === regStep ? 'active' : ''}`}>
                  {i < regStep ? <Icon name="check" size={16} /> : i + 1}
                </div>
                <span className="step-label">{s.label}</span>
                {i < steps.length - 1 && <div className={`step-line ${i < regStep ? 'done' : ''}`} />}
              </div>
            ))}
          </div>

          {/* Step 0: Bride/Groom */}
          {regStep === 0 && (
            <div>
              <div className="form-label" style={{ marginBottom: 12 }}>{t("bride")} / {t("groom")}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {["bride", "groom"].map(type => (
                  <button key={type} onClick={() => update({ type })}
                    style={{
                      padding: 20, borderRadius: "var(--radius-md)", cursor: "pointer", textAlign: "center",
                      border: `2px solid ${regData.type === type ? 'var(--clr-saffron)' : 'var(--clr-border)'}`,
                      background: regData.type === type ? "#FFF5F0" : "var(--clr-white)",
                      transition: "all 0.2s",
                    }}>
                    <div className={`avatar avatar-lg avatar-${type}`} style={{ margin: "0 auto 10px" }}>
                      <Icon name="user" size={28} />
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{t(type)}</div>
                  </button>
                ))}
              </div>
              <button className="btn btn-primary btn-block" style={{ marginTop: 24 }}
                onClick={() => dispatch({ type: "SET_REG_STEP", payload: 1 })}>
                {t("next")} <Icon name="chevronRight" size={16} />
              </button>
            </div>
          )}

          {/* Step 1: Details */}
          {regStep === 1 && (
            <div>
              <div className="form-group">
                <label className="form-label">{t("name")} *</label>
                <input className="form-input" value={regData.name} onChange={e => update({ name: e.target.value })} placeholder="Full Name" />
              </div>
              <div className="form-group">
                <label className="form-label">{t("email")} *</label>
                <input className="form-input" type="email" value={regData.email} onChange={e => update({ email: e.target.value })} placeholder="name@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">{t("whatsapp")} *</label>
                <input className="form-input" type="tel" value={regData.whatsapp} onChange={e => update({ whatsapp: e.target.value })} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-group">
                <label className="checkbox-label">
                  <input type="checkbox" checked={regData.sameAsWhatsapp} onChange={e => update({ sameAsWhatsapp: e.target.checked })} />
                  {t("sameAsWhatsapp")}
                </label>
              </div>
              {!regData.sameAsWhatsapp && (
                <div className="form-group">
                  <label className="form-label">{t("contact")} *</label>
                  <input className="form-input" type="tel" value={regData.contact} onChange={e => update({ contact: e.target.value })} placeholder="+91 XXXXX XXXXX" />
                </div>
              )}
              <div className="form-group">
                <label className="form-label">{t("altContact")} *</label>
                <input className="form-input" type="tel" value={regData.altContact} onChange={e => update({ altContact: e.target.value })} placeholder="Alternate contact number" />
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button className="btn btn-secondary" onClick={() => dispatch({ type: "SET_REG_STEP", payload: 0 })}>
                  {t("previous")}
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }}
                  onClick={() => { update({ otpSent: true }); dispatch({ type: "SET_REG_STEP", payload: 2 }); }}>
                  {t("next")} <Icon name="chevronRight" size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: OTP */}
          {regStep === 2 && (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 14, color: "var(--clr-text-muted)", marginBottom: 20 }}>
                OTP sent to <strong>{regData.email || "your email"}</strong>
              </div>
              <div className="form-group">
                <input className="form-input" type="text" placeholder="Enter 6-digit OTP"
                  value={regData.otp} onChange={e => update({ otp: e.target.value })} maxLength={6}
                  style={{ letterSpacing: 8, textAlign: "center", fontSize: 22, fontWeight: 700, maxWidth: 240, margin: "0 auto" }} />
              </div>
              <div style={{ fontSize: 12, color: "var(--clr-success)", marginBottom: 20 }}>
                ✓ Demo: Enter any 6 digits to verify
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn btn-secondary" onClick={() => dispatch({ type: "SET_REG_STEP", payload: 1 })}>
                  {t("previous")}
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleRegister}>
                  {t("verifyOtp")} & {t("register")} <Icon name="check" size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Search Page
const SearchPage = ({ state, dispatch, t }) => {
  const { searchFilters } = state;
  const [showFilters, setShowFilters] = useState(true);

  const filtered = state.profiles.filter(p => {
    if (p.approval_status !== "approved") return false;
    if (state.blocked.includes(p.id)) return false;
    const f = searchFilters;
    if (f.type && p.type !== f.type) return false;
    if (f.ageMin && p.age < parseInt(f.ageMin)) return false;
    if (f.ageMax && p.age > parseInt(f.ageMax)) return false;
    if (f.district && p.district !== f.district) return false;
    if (f.education && p.education !== f.education) return false;
    if (f.occupation && p.occupation !== f.occupation) return false;
    if (f.marital_status && p.marital_status !== f.marital_status) return false;
    return true;
  });

  return (
    <div className="page-container animate-in" style={{ padding: "24px 16px", paddingBottom: 80 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700 }}>{t("searchProfiles")}</h2>
        <button className="btn btn-sm btn-secondary" onClick={() => setShowFilters(!showFilters)}>
          <Icon name="filter" size={14} /> {showFilters ? "Hide" : "Filters"}
        </button>
      </div>

      {showFilters && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-body">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">{t("bride")}/{t("groom")}</label>
                <select className="form-input" value={searchFilters.type}
                  onChange={e => dispatch({ type: "UPDATE_FILTERS", payload: { type: e.target.value } })}>
                  <option value="">All</option>
                  <option value="bride">{t("bride")}</option>
                  <option value="groom">{t("groom")}</option>
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">{t("ageRange")} (Min)</label>
                <input className="form-input" type="number" placeholder="18" value={searchFilters.ageMin}
                  onChange={e => dispatch({ type: "UPDATE_FILTERS", payload: { ageMin: e.target.value } })} />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">{t("ageRange")} (Max)</label>
                <input className="form-input" type="number" placeholder="40" value={searchFilters.ageMax}
                  onChange={e => dispatch({ type: "UPDATE_FILTERS", payload: { ageMax: e.target.value } })} />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">{t("filterDistrict")}</label>
                <select className="form-input" value={searchFilters.district}
                  onChange={e => dispatch({ type: "UPDATE_FILTERS", payload: { district: e.target.value } })}>
                  <option value="">All Districts</option>
                  {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">{t("filterEducation")}</label>
                <select className="form-input" value={searchFilters.education}
                  onChange={e => dispatch({ type: "UPDATE_FILTERS", payload: { education: e.target.value } })}>
                  <option value="">All</option>
                  {EDUCATIONS.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">{t("filterMarital")}</label>
                <select className="form-input" value={searchFilters.marital_status}
                  onChange={e => dispatch({ type: "UPDATE_FILTERS", payload: { marital_status: e.target.value } })}>
                  <option value="">All</option>
                  {MARITAL_STATUSES.map(s => <option key={s} value={s}>{t(s)}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button className="btn btn-sm btn-secondary" onClick={() => dispatch({ type: "RESET_FILTERS" })}>
                <Icon name="x" size={14} /> Clear
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ fontSize: 13, color: "var(--clr-text-muted)", marginBottom: 16 }}>
        {filtered.length} profile{filtered.length !== 1 ? 's' : ''} found
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Icon name="search" size={48} />
          <p>{t("noResults")}</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {filtered.map(p => <ProfileCard key={p.id} profile={p} state={state} dispatch={dispatch} t={t} />)}
        </div>
      )}
    </div>
  );
};

// View Profile Page
const ViewProfilePage = ({ state, dispatch, t }) => {
  const p = state.selectedProfile;
  if (!p) return <div className="page-container" style={{ padding: 40, textAlign: "center" }}>No profile selected</div>;

  const interestSent = state.interests.includes(p.id);
  const isShortlisted = state.shortlisted.includes(p.id);

  return (
    <div className="page-container animate-in" style={{ padding: "24px 16px", maxWidth: 720, paddingBottom: 80 }}>
      <button className="btn btn-sm btn-secondary" style={{ marginBottom: 16 }}
        onClick={() => dispatch({ type: "SET_PAGE", payload: "search" })}>
        ← Back
      </button>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{
          height: 120,
          background: p.type === "bride"
            ? "linear-gradient(135deg, #FFD1DC 0%, #FFB6C1 50%, #FFC0CB 100%)"
            : "linear-gradient(135deg, #B8D4E3 0%, #87CEEB 50%, #ADD8E6 100%)",
        }} />
        <div style={{ padding: "0 24px 24px", marginTop: -48 }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
            <div className={`avatar avatar-xl avatar-${p.type}`} style={{ border: "4px solid white", boxShadow: "var(--shadow-md)" }}>
              {p.avatar}
            </div>
            <div style={{ flex: 1, minWidth: 200, paddingBottom: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700 }}>{p.name}</h2>
                <span className={`badge badge-${p.type}`}>{t(p.type)}</span>
                <span className="badge badge-active">{t(p.profile_status)}</span>
              </div>
              <div style={{ fontSize: 14, color: "var(--clr-text-muted)", marginTop: 4 }}>{p.profile_id}</div>
            </div>
          </div>

          {state.user && !state.isAdmin && (
            <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
              <button className={`btn ${interestSent ? 'btn-success' : 'btn-primary'}`}
                onClick={() => dispatch({ type: "ADD_INTEREST", payload: p.id })} disabled={interestSent}>
                <Icon name="heart" size={16} /> {interestSent ? t("interestSent") : t("sendInterest")}
              </button>
              <button className={`btn ${isShortlisted ? 'btn-gold' : 'btn-secondary'}`}
                onClick={() => dispatch({ type: "TOGGLE_SHORTLIST", payload: p.id })}>
                <Icon name="star" size={16} /> {t("addToShortlist")}
              </button>
              <button className="btn btn-secondary" style={{ color: "var(--clr-danger)" }}
                onClick={() => dispatch({ type: "BLOCK_USER", payload: p.id })}>
                <Icon name="x" size={16} /> {t("block")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Details Sections */}
      {[
        {
          title: t("personalDetails"),
          fields: [
            [t("age"), `${p.age} ${t("yrs")}`],
            [t("dob"), p.dob],
            [t("height"), p.height],
            [t("maritalStatus"), t(p.marital_status)],
            [t("education"), p.education],
            [t("occupation"), p.occupation],
            [t("salary"), p.salary ? `₹${p.salary} ${t("lpa")}` : "-"],
          ],
        },
        {
          title: t("communityDetails"),
          fields: [
            [t("religion"), p.religion],
            [t("community"), p.community],
            [t("subCaste"), p.sub_caste || "-"],
            [t("motherTongue"), p.mother_tongue],
          ],
        },
        {
          title: t("locationDetails"),
          fields: [
            [t("country"), p.country],
            [t("state"), p.state],
            [t("district"), p.district],
            [t("city"), p.city],
          ],
        },
      ].map((section, i) => (
        <div key={i} className="card" style={{ marginBottom: 16 }}>
          <div className="card-body">
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 14 }}>
              {section.title}
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
              {section.fields.map(([label, value], j) => (
                <div key={j}>
                  <div style={{ fontSize: 12, color: "var(--clr-text-muted)", marginBottom: 2 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* About & Family */}
      {(p.about || p.family) && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="card-body">
            {p.about && (
              <>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
                  {t("aboutMe")}
                </h3>
                <p style={{ fontSize: 14, color: "var(--clr-text)", lineHeight: 1.6, marginBottom: 16 }}>{p.about}</p>
              </>
            )}
            {p.family && (
              <>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
                  {t("familyDetails")}
                </h3>
                <p style={{ fontSize: 14, color: "var(--clr-text)", lineHeight: 1.6 }}>{p.family}</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Matches Page
const MatchesPage = ({ state, dispatch, t }) => {
  const userType = state.user?.type || "bride";
  const matchType = userType === "bride" ? "groom" : "bride";
  const matches = state.profiles.filter(p => p.type === matchType && p.approval_status === "approved" && !state.blocked.includes(p.id));

  return (
    <div className="page-container animate-in" style={{ padding: "24px 16px", paddingBottom: 80 }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 20 }}>{t("matches")}</h2>
      {matches.length === 0 ? (
        <div className="empty-state">
          <Icon name="heart" size={48} />
          <p>{t("noResults")}</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {matches.map(p => <ProfileCard key={p.id} profile={p} state={state} dispatch={dispatch} t={t} />)}
        </div>
      )}
    </div>
  );
};

// Interests Page
const InterestsPage = ({ state, dispatch, t }) => {
  const [tab, setTab] = useState("sent");

  const sentProfiles = state.profiles.filter(p => state.interests.includes(p.id));
  const receivedProfiles = state.profiles.filter(p => ["2", "4"].includes(p.id)); // Demo

  return (
    <div className="page-container animate-in" style={{ padding: "24px 16px", paddingBottom: 80 }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 20 }}>{t("interests")}</h2>

      <div className="tabs" style={{ marginBottom: 20 }}>
        <button className={`tab ${tab === 'sent' ? 'active' : ''}`} onClick={() => setTab("sent")}>
          {t("interestSent")} ({sentProfiles.length})
        </button>
        <button className={`tab ${tab === 'received' ? 'active' : ''}`} onClick={() => setTab("received")}>
          {t("interestReceived")} ({receivedProfiles.length})
        </button>
      </div>

      {tab === "sent" && (
        sentProfiles.length === 0 ? (
          <div className="empty-state">
            <Icon name="heart" size={48} />
            <p>No interests sent yet</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {sentProfiles.map(p => (
              <div key={p.id} className="card" style={{ display: "flex", alignItems: "center", padding: 16, gap: 14 }}>
                <div className={`avatar avatar-md avatar-${p.type}`}>{p.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: "var(--clr-text-muted)" }}>{p.profile_id} · {p.age} {t("yrs")} · {p.district}</div>
                </div>
                <span className="badge badge-pending">{t("pending")}</span>
              </div>
            ))}
          </div>
        )
      )}

      {tab === "received" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {receivedProfiles.map(p => (
            <div key={p.id} className="card" style={{ display: "flex", alignItems: "center", padding: 16, gap: 14, flexWrap: "wrap" }}>
              <div className={`avatar avatar-md avatar-${p.type}`}>{p.avatar}</div>
              <div style={{ flex: 1, minWidth: 150 }}>
                <div style={{ fontWeight: 600 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--clr-text-muted)" }}>{p.profile_id} · {p.age} {t("yrs")} · {p.district}</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button className="btn btn-sm btn-success"><Icon name="check" size={14} /> {t("accept")}</button>
                <button className="btn btn-sm btn-danger"><Icon name="x" size={14} /> {t("reject")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Shortlist Page
const ShortlistPage = ({ state, dispatch, t }) => {
  const shortlisted = state.profiles.filter(p => state.shortlisted.includes(p.id));

  return (
    <div className="page-container animate-in" style={{ padding: "24px 16px", paddingBottom: 80 }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
        {t("shortlist")} ({shortlisted.length})
      </h2>
      {shortlisted.length === 0 ? (
        <div className="empty-state">
          <Icon name="star" size={48} />
          <p>No profiles shortlisted yet</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {shortlisted.map(p => <ProfileCard key={p.id} profile={p} state={state} dispatch={dispatch} t={t} />)}
        </div>
      )}
    </div>
  );
};

// Profile / Edit Profile Page
const ProfilePage = ({ state, dispatch, t }) => {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: state.user?.name || "",
    dob: "2001-03-15",
    height: "5'4\"",
    marital_status: "single",
    education: "M.E / M.Tech",
    occupation: "IT Professional",
    salary: "8",
    sub_caste: "Kongu Vellalar",
    mother_tongue: "Tamil",
    country: "India",
    state: "Tamil Nadu",
    district: "Coimbatore",
    city: "Coimbatore",
    about: "Working as a software engineer.",
    family: "Father: Retired, Mother: Homemaker",
    photo_privacy: "public",
    profile_status: "active",
  });

  const update = (k, v) => setForm({ ...form, [k]: v });

  if (!state.user) {
    return (
      <div className="empty-state">
        <Icon name="lock" size={48} />
        <p>Please login to view your profile</p>
        <button className="btn btn-primary" style={{ marginTop: 16 }}
          onClick={() => dispatch({ type: "SET_PAGE", payload: "login" })}>
          {t("login")}
        </button>
      </div>
    );
  }

  return (
    <div className="page-container animate-in" style={{ padding: "24px 16px", maxWidth: 720, paddingBottom: 80 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700 }}>{t("profile")}</h2>
        <button className="btn btn-sm btn-secondary" onClick={() => setEditing(!editing)}>
          <Icon name="edit" size={14} /> {editing ? "Cancel" : t("editProfile")}
        </button>
      </div>

      {/* Profile Header Card */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-body" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <div className={`avatar avatar-xl avatar-${state.user.type || 'bride'}`}
            style={{ border: "3px solid var(--clr-border)" }}>
            {state.user.name?.[0] || "U"}
          </div>
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700 }}>{state.user.name}</h3>
            <div style={{ fontSize: 13, color: "var(--clr-text-muted)" }}>{state.user.profile_id}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <span className={`badge badge-${state.user.type || 'bride'}`}>{t(state.user.type || 'bride')}</span>
              <span className="badge badge-active">{t("active")}</span>
              <span className="badge badge-pending">{t("pending")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Editable Form Sections */}
      {[
        {
          title: t("personalDetails"),
          fields: [
            { key: "name", label: t("name"), type: "text" },
            { key: "dob", label: t("dob"), type: "date" },
            { key: "height", label: t("height"), type: "text" },
            { key: "marital_status", label: t("maritalStatus"), type: "select", options: MARITAL_STATUSES.map(s => ({ v: s, l: t(s) })) },
            { key: "education", label: t("education"), type: "select", options: EDUCATIONS.map(e => ({ v: e, l: e })) },
            { key: "occupation", label: t("occupation"), type: "select", options: OCCUPATIONS.map(o => ({ v: o, l: o })) },
            { key: "salary", label: t("salary") + " (LPA)", type: "text" },
          ],
        },
        {
          title: t("communityDetails"),
          fields: [
            { key: "religion", label: t("religion"), type: "text", value: "Hindu", disabled: true },
            { key: "community", label: t("community"), type: "text", value: "Arunattu Vellalar", disabled: true },
            { key: "sub_caste", label: t("subCaste"), type: "text" },
            { key: "mother_tongue", label: t("motherTongue"), type: "text" },
          ],
        },
        {
          title: t("locationDetails"),
          fields: [
            { key: "country", label: t("country"), type: "text" },
            { key: "state", label: t("state"), type: "text" },
            { key: "district", label: t("district"), type: "select", options: DISTRICTS.map(d => ({ v: d, l: d })) },
            { key: "city", label: t("city"), type: "text" },
          ],
        },
      ].map((section, i) => (
        <div key={i} className="card" style={{ marginBottom: 16 }}>
          <div className="card-body">
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
              {section.title}
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
              {section.fields.map(f => (
                <div key={f.key} className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">{f.label}</label>
                  {editing ? (
                    f.type === "select" ? (
                      <select className="form-input" value={form[f.key]} onChange={e => update(f.key, e.target.value)} disabled={f.disabled}>
                        {f.options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
                      </select>
                    ) : (
                      <input className="form-input" type={f.type} value={f.disabled ? f.value : form[f.key]}
                        onChange={e => update(f.key, e.target.value)} disabled={f.disabled} />
                    )
                  ) : (
                    <div style={{ fontSize: 14, fontWeight: 500, padding: "10px 0 0" }}>
                      {f.disabled ? f.value : (f.type === "select" && f.options ? f.options.find(o => o.v === form[f.key])?.l : form[f.key]) || "-"}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* About & Family */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-body">
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>{t("additionalDetails")}</h3>
          <div className="form-group">
            <label className="form-label">{t("aboutMe")}</label>
            {editing ? (
              <textarea className="form-input" value={form.about} onChange={e => update("about", e.target.value)} />
            ) : (
              <p style={{ fontSize: 14 }}>{form.about}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">{t("familyDetails")}</label>
            {editing ? (
              <textarea className="form-input" value={form.family} onChange={e => update("family", e.target.value)} />
            ) : (
              <p style={{ fontSize: 14 }}>{form.family}</p>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">{t("photoPrivacy")}</label>
            {editing ? (
              <select className="form-input" value={form.photo_privacy} onChange={e => update("photo_privacy", e.target.value)}>
                <option value="public">{t("public")}</option>
                <option value="accepted">{t("acceptedOnly")}</option>
                <option value="loggedIn">{t("loggedInOnly")}</option>
              </select>
            ) : (
              <div style={{ fontSize: 14, fontWeight: 500, paddingTop: 4 }}>{t(form.photo_privacy === "accepted" ? "acceptedOnly" : form.photo_privacy === "loggedIn" ? "loggedInOnly" : "public")}</div>
            )}
          </div>
        </div>
      </div>

      {editing && (
        <button className="btn btn-primary btn-block btn-lg" onClick={() => setEditing(false)}>
          <Icon name="check" size={16} /> {t("saveProfile")}
        </button>
      )}
    </div>
  );
};

// ─── Admin Panel ──────────────────────────────────────────────────────────────
const AdminPanel = ({ state, dispatch, t }) => {
  const { adminTab } = state;
  const tabs = [
    { id: "dashboard", icon: "grid", label: t("dashboard") },
    { id: "approve", icon: "check", label: t("approveUsers") },
    { id: "users", icon: "users", label: t("allUsers") },
    { id: "married", icon: "award", label: t("marriedUsers") },
    { id: "reports", icon: "barChart", label: t("reports") },
  ];

  const stats = {
    total: state.profiles.length,
    active: state.profiles.filter(p => p.profile_status === "active").length,
    married: state.profiles.filter(p => p.profile_status === "married").length,
    success: 2,
    newReg: 3,
    pending: state.profiles.filter(p => p.approval_status === "pending").length,
  };

  return (
    <div className="animate-in" style={{ padding: "24px 16px", paddingBottom: 80 }}>
      <div className="page-container">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
          <Icon name="shield" size={24} />
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700 }}>{t("admin")}</h2>
        </div>

        {/* Tabs */}
        <div className="tabs" style={{ marginBottom: 24, flexWrap: "nowrap" }}>
          {tabs.map(tab => (
            <button key={tab.id} className={`tab ${adminTab === tab.id ? 'active' : ''}`}
              onClick={() => dispatch({ type: "SET_ADMIN_TAB", payload: tab.id })}>
              <Icon name={tab.icon} size={14} style={{ marginRight: 6 }} />
              <span className="hide-mobile">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {adminTab === "dashboard" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
              {[
                { label: t("totalUsers"), value: stats.total, icon: "users", color: "#E3F0F8", iconColor: "#1a3a5c" },
                { label: t("activeProfiles"), value: stats.active, icon: "activity", color: "#E6F9EE", iconColor: "#1B7A3D" },
                { label: t("marriedProfiles"), value: stats.married, icon: "award", color: "#F3E8FF", iconColor: "#6B21A8" },
                { label: t("successCount"), value: stats.success, icon: "heart", color: "#FFE8ED", iconColor: "var(--clr-maroon)" },
                { label: t("newRegistrations"), value: stats.newReg, icon: "trendingUp", color: "#FFF3E0", iconColor: "#E65100" },
                { label: t("pending"), value: stats.pending, icon: "eye", color: "#FFFDE7", iconColor: "#F57F17" },
              ].map((s, i) => (
                <div key={i} className="stat-card">
                  <div className="stat-icon" style={{ background: s.color, color: s.iconColor }}>
                    <Icon name={s.icon} size={22} />
                  </div>
                  <div>
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Profiles */}
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                  Recent Profiles
                </h3>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>{t("profileId")}</th>
                        <th>{t("name")}</th>
                        <th>Type</th>
                        <th>{t("district")}</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {state.profiles.slice(0, 5).map(p => (
                        <tr key={p.id}>
                          <td style={{ fontWeight: 600, fontSize: 13 }}>{p.profile_id}</td>
                          <td>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <div className={`avatar avatar-sm avatar-${p.type}`}>{p.avatar}</div>
                              {p.name}
                            </div>
                          </td>
                          <td><span className={`badge badge-${p.type}`}>{t(p.type)}</span></td>
                          <td>{p.district}</td>
                          <td><span className={`badge badge-${p.approval_status}`}>{t(p.approval_status)}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Approve Users */}
        {adminTab === "approve" && (
          <div className="card">
            <div className="card-body">
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                {t("approveUsers")}
              </h3>
              {state.profiles.filter(p => p.approval_status === "pending").length === 0 ? (
                <div className="empty-state" style={{ padding: 32 }}>
                  <Icon name="check" size={40} />
                  <p>All profiles have been reviewed</p>
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Profile</th>
                        <th>Details</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {state.profiles.filter(p => p.approval_status === "pending").map(p => (
                        <tr key={p.id}>
                          <td>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <div className={`avatar avatar-md avatar-${p.type}`}>{p.avatar}</div>
                              <div>
                                <div style={{ fontWeight: 600 }}>{p.name}</div>
                                <div style={{ fontSize: 12, color: "var(--clr-text-muted)" }}>{p.profile_id}</div>
                              </div>
                            </div>
                          </td>
                          <td style={{ fontSize: 13, color: "var(--clr-text-muted)" }}>
                            {p.age} {t("yrs")} · {p.education} · {p.district}
                          </td>
                          <td>
                            <div style={{ display: "flex", gap: 6 }}>
                              <button className="btn btn-sm btn-success" onClick={() => dispatch({ type: "APPROVE_PROFILE", payload: p.id })}>
                                <Icon name="check" size={14} /> {t("approve")}
                              </button>
                              <button className="btn btn-sm btn-danger" onClick={() => dispatch({ type: "REJECT_PROFILE", payload: p.id })}>
                                <Icon name="x" size={14} /> {t("reject")}
                              </button>
                              <button className="btn btn-sm btn-secondary" onClick={() => dispatch({ type: "SELECT_PROFILE", payload: p })}>
                                <Icon name="eye" size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* All Users */}
        {adminTab === "users" && (
          <div className="card">
            <div className="card-body">
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                {t("allUsers")} ({state.profiles.length})
              </h3>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{t("profileId")}</th>
                      <th>{t("name")}</th>
                      <th>Type</th>
                      <th>{t("education")}</th>
                      <th>{t("district")}</th>
                      <th>Status</th>
                      <th>Approval</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.profiles.map(p => (
                      <tr key={p.id}>
                        <td style={{ fontWeight: 600, fontSize: 13 }}>{p.profile_id}</td>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div className={`avatar avatar-sm avatar-${p.type}`}>{p.avatar}</div>
                            {p.name}
                          </div>
                        </td>
                        <td><span className={`badge badge-${p.type}`}>{t(p.type)}</span></td>
                        <td style={{ fontSize: 13 }}>{p.education}</td>
                        <td style={{ fontSize: 13 }}>{p.district}</td>
                        <td><span className={`badge badge-${p.profile_status}`}>{t(p.profile_status)}</span></td>
                        <td><span className={`badge badge-${p.approval_status}`}>{t(p.approval_status)}</span></td>
                        <td>
                          <div style={{ display: "flex", gap: 4 }}>
                            <button className="btn btn-sm btn-secondary" onClick={() => dispatch({ type: "SELECT_PROFILE", payload: p })}
                              title="View"><Icon name="eye" size={14} /></button>
                            <button className="btn btn-sm btn-secondary" title="Edit"><Icon name="edit" size={14} /></button>
                            <button className="btn btn-sm btn-secondary" style={{ color: "var(--clr-danger)" }} title="Delete">
                              <Icon name="trash" size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Married Users */}
        {adminTab === "married" && (
          <div className="card">
            <div className="card-body">
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                {t("marriedUsers")} — {t("mapPartner")}
              </h3>
              <div style={{ background: "var(--clr-surface-alt)", borderRadius: "var(--radius-sm)", padding: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Map Marriage</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">{t("bride")} {t("profileId")}</label>
                    <select className="form-input">
                      <option value="">Select Bride</option>
                      {state.profiles.filter(p => p.type === "bride").map(p => (
                        <option key={p.id} value={p.id}>{p.profile_id} - {p.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">{t("groom")} {t("profileId")}</label>
                    <select className="form-input">
                      <option value="">Select Groom</option>
                      {state.profiles.filter(p => p.type === "groom").map(p => (
                        <option key={p.id} value={p.id}>{p.profile_id} - {p.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">{t("marriedDate")}</label>
                    <input className="form-input" type="date" />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">{t("marriageType")}</label>
                    <select className="form-input">
                      <option value="arranged">{t("arranged")}</option>
                      <option value="love">{t("love")}</option>
                      <option value="matrimony">{t("matrimonyMatch")}</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary" style={{ marginTop: 14 }}>
                  <Icon name="link" size={14} /> {t("mapPartner")}
                </button>
              </div>
              <div className="empty-state" style={{ padding: 24 }}>
                <Icon name="award" size={40} />
                <p>No married profiles mapped yet</p>
              </div>
            </div>
          </div>
        )}

        {/* Reports */}
        {adminTab === "reports" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            <div className="card">
              <div className="card-body" style={{ textAlign: "center", padding: 32 }}>
                <Icon name="pieChart" size={40} style={{ color: "var(--clr-saffron)", marginBottom: 12 }} />
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Gender Distribution</h3>
                <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 16 }}>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "var(--font-display)", color: "var(--clr-maroon)" }}>
                      {state.profiles.filter(p => p.type === "bride").length}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--clr-text-muted)" }}>Brides</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "var(--font-display)", color: "#1a3a5c" }}>
                      {state.profiles.filter(p => p.type === "groom").length}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--clr-text-muted)" }}>Grooms</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-body" style={{ textAlign: "center", padding: 32 }}>
                <Icon name="barChart" size={40} style={{ color: "var(--clr-olive)", marginBottom: 12 }} />
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 8 }}>District Wise</h3>
                <div style={{ marginTop: 16 }}>
                  {[...new Set(state.profiles.map(p => p.district))].map(d => {
                    const count = state.profiles.filter(p => p.district === d).length;
                    return (
                      <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                        <div style={{ width: 100, fontSize: 13, textAlign: "right" }}>{d}</div>
                        <div style={{ flex: 1, height: 20, background: "var(--clr-surface-alt)", borderRadius: 4, overflow: "hidden" }}>
                          <div style={{
                            width: `${(count / state.profiles.length) * 100}%`,
                            height: "100%",
                            background: "linear-gradient(90deg, var(--clr-saffron), var(--clr-gold))",
                            borderRadius: 4,
                            minWidth: 20,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-end",
                            paddingRight: 6,
                            fontSize: 11,
                            fontWeight: 600,
                            color: "white",
                          }}>{count}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-body" style={{ textAlign: "center", padding: 32 }}>
                <Icon name="trendingUp" size={40} style={{ color: "var(--clr-success)", marginBottom: 12 }} />
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Success Rate</h3>
                <div style={{ fontSize: 48, fontWeight: 700, fontFamily: "var(--font-display)", color: "var(--clr-success)", marginTop: 16 }}>
                  33%
                </div>
                <div style={{ fontSize: 13, color: "var(--clr-text-muted)" }}>of matched profiles got married</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const t = useCallback((key) => TRANSLATIONS[state.lang]?.[key] || TRANSLATIONS.en[key] || key, [state.lang]);

  const showSidebar = state.user && !["login", "register"].includes(state.page);

  const renderPage = () => {
    switch (state.page) {
      case "login": return <LoginPage state={state} dispatch={dispatch} t={t} />;
      case "register": return <RegisterPage state={state} dispatch={dispatch} t={t} />;
      case "search": return <SearchPage state={state} dispatch={dispatch} t={t} />;
      case "viewProfile": return <ViewProfilePage state={state} dispatch={dispatch} t={t} />;
      case "matches": return <MatchesPage state={state} dispatch={dispatch} t={t} />;
      case "interests": return <InterestsPage state={state} dispatch={dispatch} t={t} />;
      case "shortlist": return <ShortlistPage state={state} dispatch={dispatch} t={t} />;
      case "profile": return <ProfilePage state={state} dispatch={dispatch} t={t} />;
      case "admin": return <AdminPanel state={state} dispatch={dispatch} t={t} />;
      default: return <HomePage state={state} dispatch={dispatch} t={t} />;
    }
  };

  return (
    <div className="avs-root">
      <GlobalStyles />
      <Header state={state} dispatch={dispatch} t={t} />

      <div style={{ display: "flex" }}>
        {showSidebar && (
          <div className="hide-mobile" style={{ width: 220, flexShrink: 0 }}>
            <Sidebar state={state} dispatch={dispatch} t={t} />
          </div>
        )}
        {/* Mobile sidebar */}
        {showSidebar && <Sidebar state={state} dispatch={dispatch} t={t} />}

        <main style={{ flex: 1, minHeight: "calc(100vh - 68px)", minWidth: 0 }}>
          {renderPage()}
        </main>
      </div>

      <BottomNav state={state} dispatch={dispatch} t={t} />

      {/* Footer (only on home when not logged in) */}
      {state.page === "home" && !state.user && (
        <footer style={{
          background: "var(--clr-maroon-dark)", color: "rgba(255,255,255,0.7)",
          padding: "32px 0", textAlign: "center", fontSize: 13,
        }}>
          <div className="page-container">
            <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "white", marginBottom: 8 }}>
              {t("appName")}
            </div>
            <div style={{ marginBottom: 4 }}>{t("tagline")}</div>
            <div style={{ marginTop: 16, fontSize: 11, opacity: 0.6 }}>
              © 2026 AVS Matrimony. All rights reserved.
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
