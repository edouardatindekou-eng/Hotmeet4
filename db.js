// hotmeet - Sample US Database
const USERS_DB = [
  {
    id: 1,
    name: "Jessica",
    age: 26,
    city: "Miami",
    state: "Florida",
    bio: "Marketing manager who loves beach sunsets, yoga, and trying new taco spots. Looking for someone genuine.",
    photos: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600",
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600"
    ],
    verified: true,
    premium: false,
    online: true
  },
  {
    id: 2,
    name: "Ryan",
    age: 29,
    city: "Los Angeles",
    state: "California",
    bio: "Software engineer, weekend hiker, coffee snob. Let's grab a pour-over and talk startups.",
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"
    ],
    verified: true,
    premium: true,
    online: true
  },
  {
    id: 3,
    name: "Ashley",
    age: 24,
    city: "New York",
    state: "New York",
    bio: "NYC photographer. Into art galleries, rooftop bars, and spontaneous weekend trips.",
    photos: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
      "https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=600",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600"
    ],
    verified: true,
    premium: false,
    online: true
  },
  {
    id: 4,
    name: "Michael",
    age: 31,
    city: "Austin",
    state: "Texas",
    bio: "Live music junkie, BBQ pitmaster, dog dad to Cooper. Looking for my concert buddy.",
    photos: [
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600",
      "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=600",
      "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=600",
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600"
    ],
    verified: true,
    premium: false,
    online: false
  },
  {
    id: 5,
    name: "Samantha",
    age: 27,
    city: "Chicago",
    state: "Illinois",
    bio: "Teacher by day, improv comedian by night. Let's laugh and explore the city together.",
    photos: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600",
      "https://images.unsplash.com/photo-1546967191-fdfb13ed6b1e?w=600",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600",
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600"
    ],
    verified: true,
    premium: true,
    online: true
  },
  {
    id: 6,
    name: "David",
    age: 33,
    city: "Seattle",
    state: "Washington",
    bio: "Product designer at a tech startup. Into hiking, craft beer, and good books.",
    photos: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600",
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=600"
    ],
    verified: true,
    premium: false,
    online: true
  },
  {
    id: 7,
    name: "Emily",
    age: 25,
    city: "Denver",
    state: "Colorado",
    bio: "Mountain girl, ski instructor in winter. Looking for adventure partner.",
    photos: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
      "https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=600"
    ],
    verified: true,
    premium: false,
    online: false
  },
  {
    id: 8,
    name: "Chris",
    age: 28,
    city: "Atlanta",
    state: "Georgia",
    bio: "Finance guy who secretly loves baking. Let's make cookies and watch the game.",
    photos: [
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=600",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600",
      "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=600"
    ],
    verified: true,
    premium: true,
    online: true
  },
  {
    id: 9,
    name: "Lauren",
    age: 30,
    city: "San Diego",
    state: "California",
    bio: "Marine biologist, surfer, environmental advocate. Ocean lover seeking same.",
    photos: [
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600"
    ],
    verified: true,
    premium: false,
    online: true
  },
  {
    id: 10,
    name: "Tyler",
    age: 26,
    city: "Nashville",
    state: "Tennessee",
    bio: "Music producer. Guitar collector. Let's hit Broadway or cook at home.",
    photos: [
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600",
      "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=600",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=600"
    ],
    verified: true,
    premium: false,
    online: false
  },
  {
    id: 11,
    name: "Megan",
    age: 29,
    city: "Boston",
    state: "Massachusetts",
    bio: "Doctor, marathon runner, wine enthusiast. Looking for someone driven and kind.",
    photos: [
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600",
      "https://images.unsplash.com/photo-1546967191-fdfb13ed6b1e?w=600"
    ],
    verified: true,
    premium: true,
    online: true
  },
  {
    id: 12,
    name: "Jordan",
    age: 32,
    city: "Phoenix",
    state: "Arizona",
    bio: "Entrepreneur, CrossFit coach, travel addict. Been to 28 countries.",
    photos: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600",
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=600",
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=600"
    ],
    verified: true,
    premium: false,
    online: true
  }
];

const CITIES_BY_STATE = {
  "California": ["Los Angeles", "San Diego", "San Francisco", "San Jose"],
  "Florida": ["Miami", "Orlando", "Tampa", "Jacksonville"],
  "New York": ["New York", "Buffalo", "Rochester", "Albany"],
  "Texas": ["Austin", "Houston", "Dallas", "San Antonio"],
  "Illinois": ["Chicago", "Springfield", "Naperville"],
  "Georgia": ["Atlanta", "Savannah"],
  "Washington": ["Seattle", "Spokane"],
  "Colorado": ["Denver", "Boulder"],
  "Tennessee": ["Nashville", "Memphis"],
  "Massachusetts": ["Boston", "Cambridge"],
  "Arizona": ["Phoenix", "Tucson"]
};