export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  pointsPerYear: number;
  stayDuration: string;
  apartmentAccess: string;
  color: string;
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "platinum",
    name: "Platinum",
    price: 2500000,
    priceLabel: "₹25,00,000",
    pointsPerYear: 50000,
    stayDuration: "Unlimited stays (up to 60 nights/year)",
    apartmentAccess: "7★ Ultra Luxury",
    color: "from-[hsl(43,10%,75%)] to-[hsl(43,20%,55%)]",
  },
  {
    id: "gold",
    name: "Gold",
    price: 1500000,
    priceLabel: "₹15,00,000",
    pointsPerYear: 30000,
    stayDuration: "Up to 40 nights/year",
    apartmentAccess: "5★ Premium",
    color: "from-[hsl(43,65%,52%)] to-[hsl(43,60%,38%)]",
  },
  {
    id: "silver",
    name: "Silver",
    price: 800000,
    priceLabel: "₹8,00,000",
    pointsPerYear: 15000,
    stayDuration: "Up to 20 nights/year",
    apartmentAccess: "4★ Classic",
    color: "from-[hsl(0,0%,65%)] to-[hsl(0,0%,45%)]",
  },
];

export interface Country {
  id: string;
  name: string;
  flag: string;
  cities: City[];
}

export interface City {
  id: string;
  name: string;
  countryId: string;
}

export const countries: Country[] = [
  {
    id: "uae", name: "UAE", flag: "🇦🇪",
    cities: [
      { id: "dubai", name: "Dubai", countryId: "uae" },
      { id: "abu-dhabi", name: "Abu Dhabi", countryId: "uae" },
      { id: "sharjah", name: "Sharjah", countryId: "uae" },
      { id: "ras-al-khaimah", name: "Ras Al Khaimah", countryId: "uae" },
    ],
  },
  {
    id: "usa", name: "USA", flag: "🇺🇸",
    cities: [
      { id: "new-york", name: "New York", countryId: "usa" },
      { id: "los-angeles", name: "Los Angeles", countryId: "usa" },
      { id: "las-vegas", name: "Las Vegas", countryId: "usa" },
      { id: "miami", name: "Miami", countryId: "usa" },
      { id: "san-francisco", name: "San Francisco", countryId: "usa" },
      { id: "chicago", name: "Chicago", countryId: "usa" },
    ],
  },
  {
    id: "uk", name: "UK", flag: "🇬🇧",
    cities: [
      { id: "london", name: "London", countryId: "uk" },
      { id: "manchester", name: "Manchester", countryId: "uk" },
      { id: "birmingham", name: "Birmingham", countryId: "uk" },
      { id: "liverpool", name: "Liverpool", countryId: "uk" },
      { id: "edinburgh", name: "Edinburgh", countryId: "uk" },
    ],
  },
  {
    id: "france", name: "France", flag: "🇫🇷",
    cities: [
      { id: "paris", name: "Paris", countryId: "france" },
      { id: "nice", name: "Nice", countryId: "france" },
      { id: "cannes", name: "Cannes", countryId: "france" },
      { id: "lyon", name: "Lyon", countryId: "france" },
      { id: "marseille", name: "Marseille", countryId: "france" },
    ],
  },
  {
    id: "japan", name: "Japan", flag: "🇯🇵",
    cities: [
      { id: "tokyo", name: "Tokyo", countryId: "japan" },
      { id: "osaka", name: "Osaka", countryId: "japan" },
      { id: "kyoto", name: "Kyoto", countryId: "japan" },
      { id: "yokohama", name: "Yokohama", countryId: "japan" },
      { id: "hiroshima", name: "Hiroshima", countryId: "japan" },
    ],
  },
  {
    id: "singapore", name: "Singapore", flag: "🇸🇬",
    cities: [
      { id: "singapore-city", name: "Singapore City", countryId: "singapore" },
      { id: "marina-bay", name: "Marina Bay", countryId: "singapore" },
      { id: "sentosa", name: "Sentosa Island", countryId: "singapore" },
    ],
  },
  {
    id: "australia", name: "Australia", flag: "🇦🇺",
    cities: [
      { id: "sydney", name: "Sydney", countryId: "australia" },
      { id: "melbourne", name: "Melbourne", countryId: "australia" },
      { id: "brisbane", name: "Brisbane", countryId: "australia" },
      { id: "perth", name: "Perth", countryId: "australia" },
      { id: "gold-coast", name: "Gold Coast", countryId: "australia" },
    ],
  },
  {
    id: "india", name: "India", flag: "🇮🇳",
    cities: [
      { id: "mumbai", name: "Mumbai", countryId: "india" },
      { id: "delhi", name: "Delhi", countryId: "india" },
      { id: "goa", name: "Goa", countryId: "india" },
      { id: "jaipur", name: "Jaipur", countryId: "india" },
      { id: "udaipur", name: "Udaipur", countryId: "india" },
      { id: "bangalore", name: "Bangalore", countryId: "india" },
    ],
  },
];

export interface Apartment {
  id: string;
  name: string;
  cityId: string;
  type: "7-star" | "5-star" | "4-star";
  typeLabel: string;
  capacity: number;
  available: boolean;
  pointsPerNight: number;
  description: string;
}

export const apartments: Apartment[] = [
  { id: "a1", name: "Royal Penthouse Suite", cityId: "dubai", type: "7-star", typeLabel: "7★ Ultra Luxury", capacity: 4, available: true, pointsPerNight: 2500, description: "Breathtaking skyline views with private pool" },
  { id: "a2", name: "Gold Tower Residence", cityId: "dubai", type: "5-star", typeLabel: "5★ Premium", capacity: 3, available: true, pointsPerNight: 1500, description: "Elegant living in the heart of Dubai" },
  { id: "a3", name: "Marina View Suite", cityId: "dubai", type: "4-star", typeLabel: "4★ Classic", capacity: 2, available: true, pointsPerNight: 800, description: "Modern comfort with marina views" },
  { id: "a4", name: "Manhattan Sky Loft", cityId: "new-york", type: "7-star", typeLabel: "7★ Ultra Luxury", capacity: 4, available: true, pointsPerNight: 3000, description: "Central Park views from the 80th floor" },
  { id: "a5", name: "Times Square Premium", cityId: "new-york", type: "5-star", typeLabel: "5★ Premium", capacity: 2, available: true, pointsPerNight: 1800, description: "In the heart of Manhattan" },
  { id: "a6", name: "Thames Royal Suite", cityId: "london", type: "7-star", typeLabel: "7★ Ultra Luxury", capacity: 4, available: true, pointsPerNight: 2800, description: "Overlooking the Thames and Parliament" },
  { id: "a7", name: "Eiffel Grand Residence", cityId: "paris", type: "7-star", typeLabel: "7★ Ultra Luxury", capacity: 4, available: true, pointsPerNight: 2600, description: "Direct Eiffel Tower views" },
  { id: "a8", name: "Tokyo Imperial Suite", cityId: "tokyo", type: "7-star", typeLabel: "7★ Ultra Luxury", capacity: 3, available: true, pointsPerNight: 2400, description: "Traditional luxury meets modern Tokyo" },
  { id: "a9", name: "Marina Bay Penthouse", cityId: "marina-bay", type: "7-star", typeLabel: "7★ Ultra Luxury", capacity: 4, available: true, pointsPerNight: 2700, description: "Iconic Singapore skyline" },
  { id: "a10", name: "Harbour Bridge View", cityId: "sydney", type: "5-star", typeLabel: "5★ Premium", capacity: 3, available: true, pointsPerNight: 1600, description: "Opera House and Harbour Bridge views" },
  { id: "a11", name: "Taj Palace Suite", cityId: "mumbai", type: "7-star", typeLabel: "7★ Ultra Luxury", capacity: 4, available: true, pointsPerNight: 2000, description: "Gateway of India panoramic views" },
  { id: "a12", name: "Lake Palace Retreat", cityId: "udaipur", type: "5-star", typeLabel: "5★ Premium", capacity: 3, available: true, pointsPerNight: 1200, description: "Serene lake-side luxury" },
  { id: "a13", name: "Beach Villa Goa", cityId: "goa", type: "4-star", typeLabel: "4★ Classic", capacity: 4, available: true, pointsPerNight: 600, description: "Beachfront paradise" },
  { id: "a14", name: "Beverly Hills Mansion", cityId: "los-angeles", type: "7-star", typeLabel: "7★ Ultra Luxury", capacity: 6, available: true, pointsPerNight: 3500, description: "Hollywood glamour at its finest" },
  { id: "a15", name: "Strip View Suite", cityId: "las-vegas", type: "5-star", typeLabel: "5★ Premium", capacity: 2, available: true, pointsPerNight: 1400, description: "Vegas strip panoramic views" },
];

export interface Booking {
  id: string;
  memberId: string;
  apartmentId: string;
  checkIn: string;
  checkOut: string;
  status: "confirmed" | "pending" | "cancelled";
  pointsUsed: number;
}

export interface Member {
  id: string;
  fullName: string;
  age: number;
  gender: string;
  aadhaar: string;
  pan: string;
  email: string;
  contact: string;
  membershipPlan: string;
  points: number;
  bookings: Booking[];
  joinDate: string;
}

export const dummyMembers: Member[] = [
  {
    id: "m1",
    fullName: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    aadhaar: "1234-5678-9012",
    pan: "ABCDE1234F",
    email: "rajesh@example.com",
    contact: "+91 98765 43210",
    membershipPlan: "platinum",
    points: 42000,
    bookings: [
      { id: "b1", memberId: "m1", apartmentId: "a1", checkIn: "2025-03-15", checkOut: "2025-03-20", status: "confirmed", pointsUsed: 12500 },
    ],
    joinDate: "2024-01-15",
  },
  {
    id: "m2",
    fullName: "Priya Sharma",
    age: 38,
    gender: "Female",
    aadhaar: "9876-5432-1098",
    pan: "FGHIJ5678K",
    email: "priya@example.com",
    contact: "+91 87654 32109",
    membershipPlan: "gold",
    points: 25000,
    bookings: [],
    joinDate: "2024-06-20",
  },
];
