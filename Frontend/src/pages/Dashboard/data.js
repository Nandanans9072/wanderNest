// Packages
export const PACKAGES = [
  {
    id: 1,
    name: "Kerala Classic 5-Day",
    duration: 5,
    price: 12500,
    includes: ["Munnar", "Alleppey", "Kovalam"],
    category: "Classic",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
  },
  {
    id: 2,
    name: "Wildlife Explorer 4-Day",
    duration: 4,
    price: 9800,
    includes: ["Periyar", "Wayanad"],
    category: "Wildlife",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1709730705218-3ccc27971489?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fFdpbGRsaWZlJTIwRXhwbG9yZXIlMjBrZXJhbGF8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 3,
    name: "Beach & Relax 3-Day",
    duration: 3,
    price: 7200,
    includes: ["Kovalam", "Varkala"],
    category: "Beach",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1634980968183-dcd085d2d0ed?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEJlYWNoJTIwa2VyYWxhfGVufDB8fDB8fHww",
  },
  {
    id: 4,
    name: "Heritage Trail 6-Day",
    duration: 6,
    price: 15000,
    includes: ["Fort Kochi", "Thrissur"],
    category: "Heritage",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1616388969587-8196f32388b4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8SGVyaXRhZ2UlMjBUcmFpbCUyMGtlcmFsYXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 5,
    name: "Complete Kerala 10-Day",
    duration: 10,
    price: 25000,
    includes: ["Munnar", "Alleppey", "Wayanad", "Kovalam"],
    category: "Premium",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=800&q=80",
  },
];

// Users
export const USERS = [
  {
    id: 1,
    name: "Anjali Menon",
    email: "anjali@gmail.com",
    date: "2024-11-01",
    status: "Active",
  },
  {
    id: 2,
    name: "Rahul Nair",
    email: "rahul.n@yahoo.com",
    date: "2024-11-14",
    status: "Active",
  },
  {
    id: 3,
    name: "Priya Thomas",
    email: "priya.t@hotmail.com",
    date: "2024-12-02",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Arun Krishnan",
    email: "arun.k@gmail.com",
    date: "2024-12-20",
    status: "Active",
  },
  {
    id: 5,
    name: "Sneha Pillai",
    email: "sneha.p@gmail.com",
    date: "2025-01-08",
    status: "Active",
  },
  {
    id: 6,
    name: "Vishnu Das",
    email: "vishnu.d@gmail.com",
    date: "2025-01-22",
    status: "Banned",
  },
];

// Reviews
export const REVIEWS = [
  {
    id: 1,
    user: "Anjali Menon",
    place: "Munnar Hill Station",
    rating: 5,
    comment: "Absolutely breathtaking views!",
  },
  {
    id: 2,
    user: "Rahul Nair",
    place: "Alleppey Backwaters",
    rating: 4,
    comment: "Houseboat experience was fantastic.",
  },
  {
    id: 3,
    user: "Priya Thomas",
    place: "Kovalam Beach",
    rating: 3,
    comment: "Nice beach but gets crowded.",
  },
  {
    id: 4,
    user: "Arun Krishnan",
    place: "Periyar Wildlife Sanctuary",
    rating: 5,
    comment: "Spotted a herd of elephants!",
  },
  {
    id: 5,
    user: "Sneha Pillai",
    place: "Fort Kochi",
    rating: 4,
    comment: "Wonderful colonial heritage.",
  },
];

// Bookings
// Added a `date` (YYYY-MM-DD) field to every booking. The dashboard's
// revenue chart groups confirmed bookings by month using this field, so
// any new booking you create should also include a `date`.
export const BOOKINGS = [
  {
    id: "BK-001",
    user: "Anjali Menon",
    place: "Munnar Hill Station",
    amount: 4500,
    status: "Confirmed",
    date: "2024-11-03",
  },
  {
    id: "BK-002",
    user: "Rahul Nair",
    place: "Alleppey Backwaters",
    amount: 8200,
    status: "Pending",
    date: "2024-11-16",
  },
  {
    id: "BK-003",
    user: "Priya Thomas",
    place: "Kovalam Beach",
    amount: 3100,
    status: "Cancelled",
    date: "2024-12-04",
  },
  {
    id: "BK-004",
    user: "Arun Krishnan",
    place: "Periyar Wildlife Sanctuary",
    amount: 6700,
    status: "Confirmed",
    date: "2024-12-22",
  },
  {
    id: "BK-005",
    user: "Sneha Pillai",
    place: "Fort Kochi",
    amount: 2900,
    status: "Confirmed",
    date: "2025-01-09",
  },
  {
    id: "BK-006",
    user: "Vishnu Das",
    place: "Varkala Cliff Beach",
    amount: 1800,
    status: "Pending",
    date: "2025-01-23",
  },
];