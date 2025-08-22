// Sample data for the tourism platform
const touristSpots = [
    {
        id: 1,
        name: "Prem Mandir",
        location: "Vrindavan, Uttar Pradesh",
        city: "Vrindavan",
        category: "cultural",
        image: "https://tse3.mm.bing.net/th/id/OIP.swexb_-iDCbh_esX0ORf_gHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
        rating: 4.8,
        price: `Free!!`,
        description: "Prem Mandir – a marble symphony of divine love, devotion, and timeless beauty.",
        openingHours: `<ul><li>Morning: 5:30 AM to 12:00 PM (Darshan starts at 8:30 AM).</li><li>Afternoon: 4:30 PM to 8:30 PM (Evening Aarti starts at 4:30 PM). 
3

</li>`,
        visitingHours: "2-3 hours recommended",
        ticketBooking: "Entry Free",
        features: ["Spacious Courtyards & Seating Areas", "Magnificent White Marble Architecture", "Grand Light & Musical Fountain Show", "Spiritual Murals & Sculptures"],
        coordinates: { lat: 27.5721, lng: 77.6718 }
    },
    {
        id: 2,
        name: "Taj Mahal",
        location: "Agra, Uttar Pradesh",
        city: "Agra",
        category: "cultural",
        image: "https://wallpapercave.com/wp/U8Ybmyp.jpg",
        rating: 4.7,
        price: "&#8377;500",
        description: "The Taj Mahal — a timeless symphony of love carved in white marble.",
        openingHours: "<ul><li>Opening-30 mins before sunrise.</li><li>Closing-30 mins before sunset.</li><li>Closed on Friday.</li></ul>",
        visitingHours: "2-3 hours recommended",
        ticketBooking: "Advance booking recommended",
        features: ["Architectural Masterpiece", "Intricate Marble Work", "Symmetry & Gardens", "Illumination & Night Viewing"],
        coordinates: { lat: 27.1712, lng: 78.0387 }
    },
    {
        id: 3,
        name: "Sidhnathdari Waterfall",
        location: "Sidhnathdari, Chunar",
        city: "Varanasi",
        category: "nature",
        image: "https://i.pinimg.com/originals/6a/dc/3b/6adc3bef9a90af4a1cfb283ed46c9e5c.jpg",
        rating: 4.9,
        price: "Free!!",
        description: "Sidhnath Ki Dari – a hidden waterfall oasis where nature roars with beauty and peace.",
        openingHours: `<ul><li>Opening hours: 9:30 AM - 6:00 PM</li><b>Recommended Time Slots</b><li>Morning (8 AM – 11 AM)</li><li>Evening (4 PM – 6:30 PM)</li></ul>`,
        visitingHours: "2-3 hours recommended",
        ticketBooking: "Entry Free",
        features: ["Majestic Waterfall", "Peaceful Escape", "Viewpoints & Sitting Areas", "Trekking & Nature Walks"],
        coordinates: { lat: 24.963525377130807, lng: 82.82697774557853 }
    },
    {
        id: 4,
        name: "Sarnath Meuseum",
        location: "Sarnath, Varanasi",
        city: "Varanasi",
        category: "cultural",
        image: "https://www.adotrip.com/public/images/city/master_images/5ea80f0fa0b2d-Sarnath_Attractions.jpg",
        rating: 4.6,
        price: "&#8377;5",
        description: "Sarnath – where Buddha’s voice first echoed, lighting the path of peace for the world.",
        openingHours: "<ul><li>Museum Opening & Closing time 9.00 Am to 5.00 Pm (Closed on Friday)</li></ul>",
        visitingHours: "Half day recommended",
        ticketBooking: "Skip-the-line tickets available",
        features: ["Dhamek Stupa", "Zoo", "Monasteries & Temples", "Archaeological Museum"],
        coordinates: { lat: 25.379597,  lng: 83.023393 }
    },
    {
        id: 5,
        name: "Blue World Themed Water Park",
        location: "kanpur, Uttar Pradesh",
        city: "Kanpur",
        category: "Adventure",
        image: "https://media-cdn.tripadvisor.com/media/photo-s/0f/07/f7/dd/lake-view.jpg",
        rating: 4.8,
        price: "&#8377;1000",
        description: "“Blue World Water Park – where thrill, splash, and fun meet under one sky.",
        openingHours: "Opening & Closing Time:<ul><li>Monday – Sunday: 10:00 AM – 7:30 PM (water rides usually till 6:00 PM, amusement rides & shows till closing).</li></ul>",
        visitingHours: "6-8 hours recommended to explore all rides.",
        ticketBooking: "Advance booking recommended",
        features: ["Water Rides & Slides", "Amusement Rides", "Themed Attractions", "Food Courts & Restaurants","Changing Rooms & Lockers","Parking & Accessibility"],
        coordinates: { lat: 26.4397, lng: 80.2686 }
    },
    {
        id: 6,
        name: "Bara Imambarah",
        location: "Lucknow, Uttar Pradesh",
        city: "Lucknow",
        category: "heritage",
        image: "https://static.toiimg.com/photo/38469547/.jpg",
        rating: 4.7,
        price: "&#8377;50",
        description: "“Bara Imambara – a masterpiece of mystery and grandeur, where history hides in every arch and corridor.",
        openingHours: "<ul><li>Opening & Closing Time: Everyday: 6:00 AM – 5:00 PM</li></ul>",
        visitingHours: "2-3 hours recommended",
        ticketBooking: "Skip-the-line tickets available",
        features: ["Bhulbhulaiya", "Mughal-Awadh Architecture", "Stepwel", "Gardens & Courtyards"],
        coordinates: { lat: 26.8696, lng: 80.9131 }
    }
];

const tourGuides = [
    {
        id: 1,
        name: "Shivani Yadav",
        location: "Vrindavan, Uttar pradesh",
        city: "Vrindavan",
        image: "https://www.merzougatours.com/wp-content/smush-webp/2018/03/IMG_5133-1024x683.jpg.webp",
        rating: 4.9,
        experience: "8 years",
        languages: ["French", "English", "Spanish","Hindi"],
        specialties: ["Historical Tours", "Art & Culture", "Food Tours"],
        price: "&#8377;800/hour",
        status: "available",
        contact: {
            phone: "+33 6 12 34 56 78",
            email: "marie.dubois@guides.com",
            whatsapp: "+33 6 12 34 56 78"
        },
        description: "Passionate guide with expertise in art history and local cuisine.",
        availability: {
            monday: "9:00-18:00",
            tuesday: "9:00-18:00",
            wednesday: "9:00-18:00",
            thursday: "9:00-18:00",
            friday: "9:00-18:00",
            saturday: "10:00-16:00",
            sunday: "closed"
        }
    },
    {
        id: 2,
        name: "Ramesh Kushwaha",
        location: "Agra, Uttar Pradesh",
        city: "Agra",
        image: "https://india-custom-tours.com/wp-content/uploads/2023/08/shyam-private-tour-guide-driver-resized-uai-466x700.webp",
        rating: 4.8,
        experience: "12 years",
        languages: ["Hindi", "English", "Korean"],
        specialties: ["Traditional Culture", "Modern places", "Temple Tours"],
        price: "&#8377;400/hour",
        status: "available",
        contact: {
            phone: "+91 90 1234 5678",
            email: "Tajtravel@gmail.com",
            whatsapp: "+81 90 1234 5678"
        },
        description: "Local and experienced guide, expert specializing in both traditional and contemporary culture.",
        availability: {
            monday: "8:00-17:00",
            tuesday: "8:00-17:00",
            wednesday: "8:00-17:00",
            thursday: "8:00-17:00",
            friday: "8:00-17:00",
            saturday: "9:00-15:00",
            sunday: "9:00-15:00"
        }
    },
    {
        id: 3,
        name: "Shubham Sharma",
        location: "Varanasi, Uttar Pradesh",
        city: "Varanasi",
        image: "https://cdn.getyourguide.com/image/format=auto,fit=contain,gravity=auto,quality=60,width=1440,height=650,dpr=2/tour_img/96ed432f2b92a6f09dba628956767ead2e8b88a7791ea2d86a2f4dc99766d768.jpg",
        rating: 4.9,
        experience: "6 years",
        languages: ["Hindi", "English", "Dutch"],
        specialties: ["Nature Tours", "Cultural Experiences", "Spiritual Tours"],
        price: "&#8377;500/hour",
        status: "busy",
        contact: {
            phone: "+91 812 345 7890",
            email: "Shubhamtravels@gmail.com",
            whatsapp: "+91 812 345 7890"
        },
        description: "Local Balinese guide offering authentic cultural and spiritual experiences.",
        availability: {
            monday: "7:00-16:00",
            tuesday: "7:00-16:00",
            wednesday: "7:00-16:00",
            thursday: "closed",
            friday: "7:00-16:00",
            saturday: "7:00-16:00",
            sunday: "8:00-14:00"
        }
    },
    {
        id: 4,
        name: "Ramakant Gupta",
        location: "Lucknow, Uttar Pradesh",
        city: "Lucknow",
        image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-720x480/15/73/c1/b0.jpg",
        rating: 4.7,
        experience: "10 years",
        languages: ["English", "Spanish", "Hindi"],
        specialties: ["Architecture", "Food Tours", "Spiritual Tours"],
        price: "&#8377;200/hour",
        status: "available",
        contact: {
            phone: "+1 (555) 123-4567",
            email: "michael.r@nycguides.com",
            whatsapp: "+1 (555) 123-4567"
        },
        description: "Guide with deep knowledge of the city's architecture and culinary scene.",
        availability: {
            monday: "9:00-18:00",
            tuesday: "9:00-18:00",
            wednesday: "9:00-18:00",
            thursday: "9:00-18:00",
            friday: "9:00-18:00",
            saturday: "10:00-17:00",
            sunday: "11:00-16:00"
        }
    }
];

const tourPackages = [
    {
        id: 1,
        name: "Vrindavan-Barsana Tour",
        destination: "Vrindavan, Uttar  Pradesh",
        city: "Vrindavan",
        image: "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=60,width=620,height=400,dpr=2/tour_img/c2acbe3e2bd9ca18f706e69884cb7d51658dcc1775481aa67c574d291781d0c0.jpg",
        duration: "5 days, 4 nights",
        price: "&#8377;4,999",
        originalPrice: "&#8377;5,599",
        rating: 4.8,
        groupSize: "2-8 people",
        includes: ["4-star hotel", "Daily breakfast", "Spritual temple tour", "Bikaner dinner", "City tours"],
        highlights: ["Private guide", "Skip-the-line tickets", "Pure indian food", "Radhakrisha Museum"],
        agency: "RadhaKrishna Tours",
        contact: {
            phone: "+91 1 42 33 44 55",
            email: "radhakrishna@gmail.com",
        }
    },
    {
        id: 2,
        name: "UP-Tour",
        destination: "Uttar Pradesh",
        city: "all cities",
        image: "https://i.pinimg.com/1200x/a5/6e/8d/a56e8dbb004038a8e8ed3f269d729b57.jpg",
        duration: "10 days, 9 nights",
        price: "&#8377;18,299",
        originalPrice: "&#8377;20,299",
        rating: 4.9,
        groupSize: "4-12 people",
        includes: ["3-star hotel", "JR Pass", "Traditional meals", "Temple visits", "Cultural workshops"],
        highlights: ["Agra tour", "City Tour", "Hidden Beauties", "Best restaurant"],
        agency: "UP travel and tours",
        contact: {
            phone: "+81 3 1234 5678",
            email: "uptravelandtours@gmail.com",
            website: "www.tokyoadventures.com"
        }
    },
    {
        id: 3,
        name: "Glorified Banaras",
        destination: "Varanasi",
        city: "Varanasi",
        image: "https://www.travelshrine.com/wp-content/uploads/2025/04/Luxury-Varanasi-Tour-Package.webp",
        duration: "4 days, 3 nights",
        price: "&#8377;1,299",
        originalPrice: "&#8377;1,499",
        rating: 4.7,
        groupSize: "4-5 people",
        includes: ["4-star Hotels", "Ganga Aarti", "Temple tours", "Ghats", "Observatories"],
        highlights: ["RamNagar fort", "Banarasi Chats", "Best Views", "Temples"],
        agency: "Mahadev Spiritual Tours",
        contact: {
            phone: "+91 361 123456",
            email: "baba@gmail.com",
            website: "www.balispiritualtrips.com"
        }
    },
    {
        id: 4,
        name: "Nawab's City Explorer",
        destination: "Lucknow, Uttar Pradesh",
        city: "Lucknow",
        image: "https://www.tempotravellerhire.in/blog/wp-content/uploads/2016/12/tour-package-for-lucknow-scaled.webp",
        duration: "3 days, 2 nights",
        price: "&#8377;999",
        originalPrice: "&#8377;1,299",
        rating: 4.6,
        groupSize: "2-6 people",
        includes: ["4-star hotel", "Heritage Sites", "Parks", "Zoo", "Food tours"],
        highlights: ["Lulu Mall", "RiverFronts", "Premium city area", "Temples"],
        agency: "Nawab Tours",
        contact: {
            phone: "+91 643 555 0123",
            email: "nawabicity@gmail.com",
            website: "www.bigappletours.com"
        }
    }
];

const hotels = [
    {
        id: 1,
        name: "Krishna Hotel",
        location: "Vrindavan, Uttar Pradesh",
        city: "Vrindavan",
        image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg",
        rating: 4.8,
        price: "&#8377;1,299/night",
        starRating: 5,
        amenities: ["Free WiFi", "Pool", "Spa", "Restaurant", "Gym", "Room Service"],
        description: "Luxury hotel in the heart of Vrindavan with elegant rooms and world-class service.",
        contact: {
            phone: "+91 142 6038 915",
            email: "reservations@legrandparis.com",
            website: "www.legrandhotelparis.com"
        },
        nearbyAttractions: ["Bihari lal Temple - 0.5km", "Prem Mandir - 1.2km", "Yamuna River - 2km"]
    },
    {
        id: 2,
        name: "Taj Hotel",
        location: "Varanasi, Uttar Pradesh",
        city: "Varanasi",
        image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg",
        rating: 4.7,
        price: "&#8377;10,899/night",
        starRating: 4,
        amenities: ["Free WiFi", "Restaurant", "Bar", "Concierge", "Laundry", "Airport Shuttle"],
        description: "Modern hotel offering traditional hospitality in downtown.",
        contact: {
            phone: "+91 38 3504 1111",
            email: "tajhotel@gmail.com",
            website: "www.tokyoimperialhotel.com"
        },
        nearbyAttractions: ["JHV Malls - 2km", "Ghats - 10km", "mahadev Temple - 3km"]
    },
    {
        id: 3,
        name: "The Leela",
        location: "Lucknow, Uttar Pradesh",
        city: "Lucknow",
        image: "https://thehospitalitydaily.com/wp-content/uploads/2023/03/Exploring-the-Best-Luxury-Hotels-in-City-or-Region.jpg",
        rating: 4.9,
        price: "&#8377;5,129/night",
        starRating: 4,
        amenities: ["Pool", "Spa", "Yoga", "Restaurant", "Free WiFi", "Garden View"],
        description: "Tropical paradise resort surrounded by rice terraces and lush nature.",
        contact: {
            phone: "+62 361 975432",
            email: "lucknowbesthotel@gmail.com",
            website: "www.baliparadiseresort.com"
        },
        nearbyAttractions: ["Ambedkar Nagar - 0.2km", "AminaBaad - 5km", "Chatori gali - 2km"]
    },
    {
        id: 4,
        name: "Rambagh Hotel",
        location: "Kanpur, Uttar Pradesh",
        city: "Kapur",
        image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg",
        rating: 4.5,
        price: "&#8377;1,159/night",
        starRating: 4,
        amenities: ["Free WiFi", "Gym", "Restaurant", "Business Center", "Concierge", "Room Service"],
        description: "Contemporary hotel in Midtown Manhattan, perfect for business and leisure.",
        contact: {
            phone: "+91 212 555 7890",
            email: "reservations@manhattanplaza.com",
            website: "www.manhattanplazahotel.com"
        },
        nearbyAttractions: ["Z-Square - 0.3km", "Central Park - 0.8km", "Parade - 0.2km"]
    }
];

// Chatbot responses and conversation flows
const chatbotResponses = {
    greetings: [
        "Hello! I'm your travel assistant. How can I help you plan your perfect trip?",
        "Hi there! Ready to explore the world? What destination interests you?",
        "Welcome! I'm here to help you discover amazing places and plan your journey."
    ],
    destinations: [
        "We have amazing destinations like Paris, Tokyo, Bali, New York, and Rome. Which one catches your eye?",
        "Popular destinations include romantic Paris, vibrant Tokyo, tropical Bali, and historic Rome. What type of experience are you looking for?",
        "Our top destinations offer everything from cultural experiences to natural beauty. Tell me what interests you most!"
    ],
    hotels: [
        "I can help you find the perfect accommodation! Which city are you planning to visit?",
        "We have partnerships with great hotels worldwide. What's your budget range and preferred location?",
        "From luxury resorts to boutique hotels, we have options for every traveler. Where are you heading?"
    ],
    guides: [
        "Our local guides are experts who know the hidden gems of their cities. Which destination would you like a guide for?",
        "Professional guides can make your trip unforgettable with insider knowledge. Are you interested in cultural, adventure, or food tours?",
        "Local guides offer personalized experiences. What type of tour interests you most?"
    ],
    packages: [
        "Our tour packages include everything you need for a worry-free trip. What kind of experience are you looking for?",
        "We have romantic getaways, adventure tours, cultural journeys, and family packages. What suits your travel style?",
        "Complete packages with flights, hotels, and activities. Tell me your dream destination!"
    ]
};

// Export data for use in other scripts
window.touristSpots = touristSpots;
window.tourGuides = tourGuides;
window.tourPackages = tourPackages;
window.hotels = hotels;
window.chatbotResponses = chatbotResponses;