// Main JavaScript functionality for the tourism platform

// Global variables
let currentFilter = 'all';
let currentCity = 'all';
let isLoggedIn = false;

// DOM elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const spotsGrid = document.getElementById('spotsGrid');
const guidesGrid = document.getElementById('guidesGrid');
const packagesGrid = document.getElementById('packagesGrid');
const hotelsGrid = document.getElementById('hotelsGrid');
const loginModal = document.getElementById('loginModal');
const detailModal = document.getElementById('detailModal');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadContent();
});

// Initialize application
function initializeApp() {
    // Set up navigation
    updateNavigation();
    
    // Load initial content
    renderTouristSpots();
    renderTourGuides();
    renderTourPackages();
    renderHotels();
    
    // Initialize smooth scrolling
    setupSmoothScrolling();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation toggle
    if (navToggle) {
        navToggle.addEventListener('click', toggleNavMenu);
    }
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    // Search functionality
    const locationSearch = document.getElementById('locationSearch');
    if (locationSearch) {
        locationSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchDestinations();
            }
        });
    }
    
    // Chat input
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModals();
        }
    });
}

// Navigation functions
function toggleNavMenu() {
    navMenu.classList.toggle('active');
}

function updateNavigation() {
    // Update navigation based on login status
    const loginBtn = document.querySelector('.btn-primary');
    if (loginBtn && isLoggedIn) {
        loginBtn.textContent = 'Dashboard';
        loginBtn.onclick = () => window.location.href = 'dashboard.html';
    }
}

// Content rendering functions
function renderTouristSpots(spots = window.touristSpots) {
    if (!spotsGrid || !spots) return;
    
    spotsGrid.innerHTML = '';
    
    // Filter spots based on current filters
    const filteredSpots = spots.filter(spot => {
        const categoryMatch = currentFilter === 'all' || spot.category === currentFilter;
        const cityMatch = currentCity === 'all' || spot.city === currentCity;
        return categoryMatch && cityMatch;
    });
    
    filteredSpots.forEach(spot => {
        const spotCard = createSpotCard(spot);
        spotsGrid.appendChild(spotCard);
    });
    
    // Add animation
    setTimeout(() => {
        document.querySelectorAll('.spot-card').forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in-up');
            }, index * 100);
        });
    }, 100);
}

function createSpotCard(spot) {
    const card = document.createElement('div');
    card.className = 'spot-card';
    card.onclick = () => openSpotDetail(spot);
    
    card.innerHTML = `
        <div class="card-image">
            <img src="${spot.image}" alt="${spot.name}" loading="lazy">
            <div class="card-badge">${spot.category.charAt(0).toUpperCase() + spot.category.slice(1)}</div>
        </div>
        <div class="card-content">
            <h3 class="card-title">${spot.name}</h3>
            <p class="card-location">
                <i class="fas fa-map-marker-alt"></i>
                ${spot.location}
            </p>
            <p class="card-description">${spot.description}</p>
            <div class="card-info">
                <div class="card-rating">
                    <i class="fas fa-star"></i>
                    ${spot.rating}
                </div>
                <div class="card-price">${spot.price}</div>
            </div>
            <div class="card-details">
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    ${spot.openingHours}
                </div>
                <div class="detail-item">
                    <i class="fas fa-ticket-alt"></i>
                    ${spot.ticketBooking}
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function renderTourGuides(guides = window.tourGuides) {
    if (!guidesGrid || !guides) return;
    
    guidesGrid.innerHTML = '';
    
    const filteredGuides = guides.filter(guide => {
        return currentCity === 'all' || guide.city === currentCity;
    });
    
    filteredGuides.forEach(guide => {
        const guideCard = createGuideCard(guide);
        guidesGrid.appendChild(guideCard);
    });
}

function createGuideCard(guide) {
    const card = document.createElement('div');
    card.className = 'guide-card';
    card.onclick = () => openGuideDetail(guide);
    
    const statusClass = guide.status === 'available' ? 'status-available' : 'status-busy';
    const statusIcon = guide.status === 'available' ? 'fa-check-circle' : 'fa-clock';
    
    card.innerHTML = `
        <div class="card-image">
            <img src="${guide.image}" alt="${guide.name}" loading="lazy">
        </div>
        <div class="card-content">
            <div class="guide-avatar">
                <img src="${guide.image}" alt="${guide.name}">
            </div>
            <h3 class="card-title">${guide.name}</h3>
            <p class="card-location">
                <i class="fas fa-map-marker-alt"></i>
                ${guide.location}
            </p>
            <div class="guide-specialties">
                ${guide.specialties.map(specialty => 
                    `<span class="specialty-tag">${specialty}</span>`
                ).join('')}
            </div>
            <div class="card-info">
                <div class="card-rating">
                    <i class="fas fa-star"></i>
                    ${guide.rating}
                </div>
                <div class="card-price">${guide.price}</div>
            </div>
            <div class="guide-status ${statusClass}">
                <i class="fas ${statusIcon}"></i>
                ${guide.status}
            </div>
            <p class="card-description">${guide.description}</p>
        </div>
    `;
    
    return card;
}

function renderTourPackages(packages = window.tourPackages) {
    if (!packagesGrid || !packages) return;
    
    packagesGrid.innerHTML = '';
    
    const filteredPackages = packages.filter(pkg => {
        return currentCity === 'all' || pkg.city === currentCity;
    });
    
    filteredPackages.forEach(pkg => {
        const packageCard = createPackageCard(pkg);
        packagesGrid.appendChild(packageCard);
    });
}

function createPackageCard(pkg) {
    const card = document.createElement('div');
    card.className = 'package-card';
    card.onclick = () => openPackageDetail(pkg);
    
    card.innerHTML = `
        <div class="card-image">
            <img src="${pkg.image}" alt="${pkg.name}" loading="lazy">
            <div class="card-badge">${pkg.duration}</div>
        </div>
        <div class="card-content">
            <h3 class="card-title">${pkg.name}</h3>
            <p class="card-location">
                <i class="fas fa-map-marker-alt"></i>
                ${pkg.destination}
            </p>
            <div class="card-info">
                <div class="card-rating">
                    <i class="fas fa-star"></i>
                    ${pkg.rating}
                </div>
                <div class="card-price">
                    ${pkg.price}
                    <small style="text-decoration: line-through; color: #999;">${pkg.originalPrice}</small>
                </div>
            </div>
            <div class="card-details">
                <div class="detail-item">
                    <i class="fas fa-users"></i>
                    ${pkg.groupSize}
                </div>
                <div class="detail-item">
                    <i class="fas fa-building"></i>
                    ${pkg.agency}
                </div>
            </div>
            <div style="margin-top: 1rem;">
                <strong>Includes:</strong>
                <ul style="margin: 0.5rem 0; padding-left: 1rem;">
                    ${pkg.includes.slice(0, 3).map(item => `<li>${item}</li>`).join('')}
                    ${pkg.includes.length > 3 ? '<li>+ more...</li>' : ''}
                </ul>
            </div>
        </div>
    `;
    
    return card;
}

function renderHotels(hotels = window.hotels) {
    if (!hotelsGrid || !hotels) return;
    
    hotelsGrid.innerHTML = '';
    
    const filteredHotels = hotels.filter(hotel => {
        return currentCity === 'all' || hotel.city === currentCity;
    });
    
    filteredHotels.forEach(hotel => {
        const hotelCard = createHotelCard(hotel);
        hotelsGrid.appendChild(hotelCard);
    });
}

function createHotelCard(hotel) {
    const card = document.createElement('div');
    card.className = 'hotel-card';
    card.onclick = () => openHotelDetail(hotel);
    
    const stars = '★'.repeat(hotel.starRating);
    
    card.innerHTML = `
        <div class="card-image">
            <img src="${hotel.image}" alt="${hotel.name}" loading="lazy">
            <div class="card-badge">${stars}</div>
        </div>
        <div class="card-content">
            <h3 class="card-title">${hotel.name}</h3>
            <p class="card-location">
                <i class="fas fa-map-marker-alt"></i>
                ${hotel.location}
            </p>
            <div class="card-info">
                <div class="card-rating">
                    <i class="fas fa-star"></i>
                    ${hotel.rating}
                </div>
                <div class="card-price">${hotel.price}</div>
            </div>
            <p class="card-description">${hotel.description}</p>
            <div style="margin-top: 1rem;">
                <strong>Amenities:</strong>
                <div style="margin-top: 0.5rem;">
                    ${hotel.amenities.slice(0, 4).map(amenity => 
                        `<span class="specialty-tag" style="margin-right: 0.5rem; margin-bottom: 0.5rem; display: inline-block;">${amenity}</span>`
                    ).join('')}
                    ${hotel.amenities.length > 4 ? '<span class="specialty-tag">+ more</span>' : ''}
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Filter and search functions
function handleFilterClick(e) {
    // Remove active class from all buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Update current filter
    currentFilter = e.target.dataset.filter;
    
    // Re-render tourist spots
    renderTouristSpots();
}

function filterByCity() {
    const cityFilter = document.getElementById('cityFilter');
    if (cityFilter) {
        currentCity = cityFilter.value;
        renderTouristSpots();
        renderTourGuides();
        renderTourPackages();
        renderHotels();
    }
}

function searchDestinations() {
    const searchInput = document.getElementById('locationSearch');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (!searchTerm) {
        renderTouristSpots();
        return;
    }
    
    const filteredSpots = window.touristSpots.filter(spot => 
        spot.name.toLowerCase().includes(searchTerm) ||
        spot.location.toLowerCase().includes(searchTerm) ||
        spot.description.toLowerCase().includes(searchTerm)
    );
    
    renderTouristSpots(filteredSpots);
    
    // Scroll to results
    document.getElementById('destinations').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function searchHotels() {
    const searchInput = document.getElementById('hotelLocationSearch');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (!searchTerm) {
        renderHotels();
        return;
    }
    
    const filteredHotels = window.hotels.filter(hotel => 
        hotel.name.toLowerCase().includes(searchTerm) ||
        hotel.location.toLowerCase().includes(searchTerm) ||
        hotel.description.toLowerCase().includes(searchTerm)
    );
    
    renderHotels(filteredHotels);
}

// Modal functions
function openSpotDetail(spot) {
    const detailContent = document.getElementById('detailContent');
    if (!detailContent) return;
    
    detailContent.innerHTML = `
        <div class="detail-hero">
            <img src="${spot.image}" alt="${spot.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 15px;">
            <div style="position: absolute; top: 1rem; right: 1rem; background: rgba(37, 99, 235, 0.9); color: white; padding: 0.5rem 1rem; border-radius: 15px;">
                ${spot.category.charAt(0).toUpperCase() + spot.category.slice(1)}
            </div>
        </div>
        <div style="padding: 2rem 0;">
            <h2 style="margin-bottom: 1rem; color: #1e293b;">${spot.name}</h2>
            <p style="color: #64748b; margin-bottom: 2rem; display: flex; align-items: center;">
                <i class="fas fa-map-marker-alt" style="margin-right: 0.5rem; color: #2563EB;"></i>
                ${spot.location}
            </p>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                    <strong style="color: #1e293b;"><i class="fas fa-clock" style="margin-right: 0.5rem; color: #2563EB;"></i>Opening Hours</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${spot.openingHours}</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                    <strong style="color: #1e293b;"><i class="fas fa-ticket-alt" style="margin-right: 0.5rem; color: #2563EB;"></i>Ticket Price</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${spot.price}</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                    <strong style="color: #1e293b;"><i class="fas fa-star" style="margin-right: 0.5rem; color: #fbbf24;"></i>Rating</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${spot.rating}/5.0</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                    <strong style="color: #1e293b;"><i class="fas fa-user-clock" style="margin-right: 0.5rem; color: #2563EB;"></i>Visit Duration</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${spot.visitingHours}</p>
                </div>
            </div>
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">About This Place</h3>
                <p style="color: #64748b; line-height: 1.6;">${spot.description}</p>
            </div>
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">Features & Amenities</h3>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    ${spot.features.map(feature => 
                        `<span style="background: #eff6ff; color: #2563EB; padding: 0.5rem 1rem; border-radius: 15px; font-size: 0.9rem;">${feature}</span>`
                    ).join('')}
                </div>
            </div>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                <button class="btn-primary" onclick="bookTicket('${spot.id}')">
                    <i class="fas fa-ticket-alt"></i> Book Ticket
                </button>
                <button class="btn-secondary" onclick="getDirections(${spot.coordinates.lat}, ${spot.coordinates.lng})">
                    <i class="fas fa-directions"></i> Get Directions
                </button>
                <button class="btn-secondary" onclick="shareSpot('${spot.name}')">
                    <i class="fas fa-share"></i> Share
                </button>
            </div>
        </div>
    `;
    
    detailModal.style.display = 'block';
}

function openGuideDetail(guide) {
    const detailContent = document.getElementById('detailContent');
    if (!detailContent) return;
    
    const statusClass = guide.status === 'available' ? 'status-available' : 'status-busy';
    const statusIcon = guide.status === 'available' ? 'fa-check-circle' : 'fa-clock';
    
    detailContent.innerHTML = `
        <div style="text-align: center; margin-bottom: 2rem;">
            <img src="${guide.image}" alt="${guide.name}" style="width: 150px; height: 150px; border-radius: 50%; object-fit: cover; border: 4px solid #2563EB; margin-bottom: 1rem;">
            <h2 style="color: #1e293b; margin-bottom: 0.5rem;">${guide.name}</h2>
            <p style="color: #64748b; margin-bottom: 1rem;">
                <i class="fas fa-map-marker-alt" style="margin-right: 0.5rem; color: #2563EB;"></i>
                ${guide.location}
            </p>
            <div class="guide-status ${statusClass}">
                <i class="fas ${statusIcon}"></i>
                ${guide.status}
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
            <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                <strong style="color: #1e293b;"><i class="fas fa-calendar" style="margin-right: 0.5rem; color: #2563EB;"></i>Experience</strong>
                <p style="margin-top: 0.5rem; color: #64748b;">${guide.experience}</p>
            </div>
            <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                <strong style="color: #1e293b;"><i class="fas fa-star" style="margin-right: 0.5rem; color: #fbbf24;"></i>Rating</strong>
                <p style="margin-top: 0.5rem; color: #64748b;">${guide.rating}/5.0</p>
            </div>
            <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                <strong style="color: #1e293b;"><i class="fas fa-dollar-sign" style="margin-right: 0.5rem; color: #059669;"></i>Price</strong>
                <p style="margin-top: 0.5rem; color: #64748b;">${guide.price}</p>
            </div>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #1e293b; margin-bottom: 1rem;">About ${guide.name}</h3>
            <p style="color: #64748b; line-height: 1.6;">${guide.description}</p>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #1e293b; margin-bottom: 1rem;">Languages</h3>
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                ${guide.languages.map(lang => 
                    `<span style="background: #dcfce7; color: #059669; padding: 0.5rem 1rem; border-radius: 15px; font-size: 0.9rem;">${lang}</span>`
                ).join('')}
            </div>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #1e293b; margin-bottom: 1rem;">Specialties</h3>
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                ${guide.specialties.map(specialty => 
                    `<span style="background: #eff6ff; color: #2563EB; padding: 0.5rem 1rem; border-radius: 15px; font-size: 0.9rem;">${specialty}</span>`
                ).join('')}
            </div>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #1e293b; margin-bottom: 1rem;">Availability</h3>
            <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                ${Object.entries(guide.availability).map(([day, hours]) => 
                    `<div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <strong style="color: #1e293b; text-transform: capitalize;">${day}:</strong>
                        <span style="color: #64748b;">${hours}</span>
                    </div>`
                ).join('')}
            </div>
        </div>
        
        <div style="margin-bottom: 2rem;">
            <h3 style="color: #1e293b; margin-bottom: 1rem;">Contact Information</h3>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; color: #64748b;">
                    <i class="fas fa-phone" style="margin-right: 0.5rem; color: #2563EB;"></i>
                    ${guide.contact.phone}
                </div>
                <div style="display: flex; align-items: center; color: #64748b;">
                    <i class="fas fa-envelope" style="margin-right: 0.5rem; color: #2563EB;"></i>
                    ${guide.contact.email}
                </div>
                <div style="display: flex; align-items: center; color: #64748b;">
                    <i class="fab fa-whatsapp" style="margin-right: 0.5rem; color: #25d366;"></i>
                    ${guide.contact.whatsapp}
                </div>
            </div>
        </div>
        
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <button class="btn-primary" onclick="contactGuide('${guide.id}')">
                <i class="fas fa-phone"></i> Contact Guide
            </button>
            <button class="btn-secondary" onclick="bookGuide('${guide.id}')">
                <i class="fas fa-calendar-plus"></i> Book Tour
            </button>
            <button class="btn-secondary" onclick="shareGuide('${guide.name}')">
                <i class="fas fa-share"></i> Share Profile
            </button>
        </div>
    `;
    
    detailModal.style.display = 'block';
}

function openPackageDetail(pkg) {
    const detailContent = document.getElementById('detailContent');
    if (!detailContent) return;
    
    detailContent.innerHTML = `
        <div class="detail-hero">
            <img src="${pkg.image}" alt="${pkg.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 15px;">
            <div style="position: absolute; top: 1rem; right: 1rem; background: rgba(37, 99, 235, 0.9); color: white; padding: 0.5rem 1rem; border-radius: 15px;">
                ${pkg.duration}
            </div>
        </div>
        <div style="padding: 2rem 0;">
            <h2 style="margin-bottom: 1rem; color: #1e293b;">${pkg.name}</h2>
            <p style="color: #64748b; margin-bottom: 2rem; display: flex; align-items: center;">
                <i class="fas fa-map-marker-alt" style="margin-right: 0.5rem; color: #2563EB;"></i>
                ${pkg.destination}
            </p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                    <strong style="color: #1e293b;"><i class="fas fa-dollar-sign" style="margin-right: 0.5rem; color: #059669;"></i>Price</strong>
                    <p style="margin-top: 0.5rem; color: #059669; font-size: 1.2rem; font-weight: 700;">${pkg.price}</p>
                    <p style="text-decoration: line-through; color: #999; font-size: 0.9rem;">${pkg.originalPrice}</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                    <strong style="color: #1e293b;"><i class="fas fa-users" style="margin-right: 0.5rem; color: #2563EB;"></i>Group Size</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${pkg.groupSize}</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                    <strong style="color: #1e293b;"><i class="fas fa-star" style="margin-right: 0.5rem; color: #fbbf24;"></i>Rating</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${pkg.rating}/5.0</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                    <strong style="color: #1e293b;"><i class="fas fa-building" style="margin-right: 0.5rem; color: #2563EB;"></i>Agency</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${pkg.agency}</p>
                </div>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">Package Includes</h3>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                    <ul style="margin: 0; padding-left: 1rem;">
                        ${pkg.includes.map(item => `<li style="margin-bottom: 0.5rem; color: #64748b;">${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">Tour Highlights</h3>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    ${pkg.highlights.map(highlight => 
                        `<span style="background: #eff6ff; color: #2563EB; padding: 0.5rem 1rem; border-radius: 15px; font-size: 0.9rem;">${highlight}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">Agency Contact</h3>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <div style="display: flex; align-items: center; color: #64748b;">
                            <i class="fas fa-phone" style="margin-right: 0.5rem; color: #2563EB;"></i>
                            ${pkg.contact.phone}
                        </div>
                        <div style="display: flex; align-items: center; color: #64748b;">
                            <i class="fas fa-envelope" style="margin-right: 0.5rem; color: #2563EB;"></i>
                            ${pkg.contact.email}
                        </div>
                    </div>
                </div>
            </div>
            
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                <button class="btn-primary" onclick="bookPackage('${pkg.id}')">
                    <i class="fas fa-calendar-check"></i> Book Now
                </button>
                <button class="btn-secondary" onclick="contactAgency('${pkg.agency}')">
                    <i class="fas fa-phone"></i> Contact Agency
                </button>
                <button class="btn-secondary" onclick="sharePackage('${pkg.name}')">
                    <i class="fas fa-share"></i> Share Package
                </button>
            </div>
        </div>
    `;
    
    detailModal.style.display = 'block';
}

function openHotelDetail(hotel) {
    const detailContent = document.getElementById('detailContent');
    if (!detailContent) return;
    
    const stars = '★'.repeat(hotel.starRating);
    
    detailContent.innerHTML = `
        <div class="detail-hero">
            <img src="${hotel.image}" alt="${hotel.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 15px;">
            <div style="position: absolute; top: 1rem; right: 1rem; background: rgba(234, 88, 12, 0.9); color: white; padding: 0.5rem 1rem; border-radius: 15px;">
                ${stars}
            </div>
        </div>
        <div style="padding: 2rem 0;">
            <h2 style="margin-bottom: 1rem; color: #1e293b;">${hotel.name}</h2>
            <p style="color: #64748b; margin-bottom: 2rem; display: flex; align-items: center;">
                <i class="fas fa-map-marker-alt" style="margin-right: 0.5rem; color: #2563EB;"></i>
                ${hotel.location}
            </p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                    <strong style="color: #1e293b;"><i class="fas fa-dollar-sign" style="margin-right: 0.5rem; color: #059669;"></i>Price</strong>
                    <p style="margin-top: 0.5rem; color: #059669; font-size: 1.2rem; font-weight: 700;">${hotel.price}</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                    <strong style="color: #1e293b;"><i class="fas fa-star" style="margin-right: 0.5rem; color: #fbbf24;"></i>Rating</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${hotel.rating}/5.0</p>
                </div>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px; text-align: center;">
                    <strong style="color: #1e293b;"><i class="fas fa-building" style="margin-right: 0.5rem; color: #EA580C;"></i>Star Rating</strong>
                    <p style="margin-top: 0.5rem; color: #64748b;">${hotel.starRating} Star Hotel</p>
                </div>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">About This Hotel</h3>
                <p style="color: #64748b; line-height: 1.6;">${hotel.description}</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">Amenities</h3>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    ${hotel.amenities.map(amenity => 
                        `<span style="background: #dcfce7; color: #059669; padding: 0.5rem 1rem; border-radius: 15px; font-size: 0.9rem;">${amenity}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">Nearby Attractions</h3>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                    <ul style="margin: 0; padding-left: 1rem;">
                        ${hotel.nearbyAttractions.map(attraction => `<li style="margin-bottom: 0.5rem; color: #64748b;">${attraction}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem;">Contact Information</h3>
                <div style="background: #f8fafc; padding: 1rem; border-radius: 10px;">
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <div style="display: flex; align-items: center; color: #64748b;">
                            <i class="fas fa-phone" style="margin-right: 0.5rem; color: #2563EB;"></i>
                            ${hotel.contact.phone}
                        </div>
                        <div style="display: flex; align-items: center; color: #64748b;">
                            <i class="fas fa-envelope" style="margin-right: 0.5rem; color: #2563EB;"></i>
                            ${hotel.contact.email}
                        </div>
                       
                    </div>
                </div>
            </div>
            
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                <button class="btn-primary" onclick="bookHotel('${hotel.id}')">
                    <i class="fas fa-bed"></i> Book Room
                </button>
                <button class="btn-secondary" onclick="contactHotel('${hotel.id}')">
                    <i class="fas fa-phone"></i> Call Hotel
                </button>
                <button class="btn-secondary" onclick="shareHotel('${hotel.name}')">
                    <i class="fas fa-share"></i> Share Hotel
                </button>
            </div>
        </div>
    `;
    
    detailModal.style.display = 'block';
}

// Action functions (placeholders for booking, contact, etc.)
function bookTicket(spotId) {
    alert('Ticket booking functionality will redirect to booking system. Spot ID: ' + spotId);
}

function getDirections(lat, lng) {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
}

function shareSpot(name) {
    if (navigator.share) {
        navigator.share({
            title: name,
            text: `Check out this amazing destination: ${name}`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(`Check out ${name}: ${url}`);
        alert('Link copied to clipboard!');
    }
}

function contactGuide(guideId) {
    const guide = window.tourGuides.find(g => g.id == guideId);
    if (guide) {
        window.open(`tel:${guide.contact.phone}`);
    }
}

function bookGuide(guideId) {
    alert('Guide booking functionality will redirect to booking system. Guide ID: ' + guideId);
}

function shareGuide(name) {
    if (navigator.share) {
        navigator.share({
            title: `${name} - Tour Guide`,
            text: `Connect with expert guide: ${name}`,
            url: window.location.href
        });
    } else {
        const url = window.location.href;
        navigator.clipboard.writeText(`Connect with guide ${name}: ${url}`);
        alert('Link copied to clipboard!');
    }
}

function bookPackage(packageId) {
    alert('Package booking functionality will redirect to booking system. Package ID: ' + packageId);
}

function contactAgency(agencyName) {
    alert(`Contacting ${agencyName}...`);
}

function sharePackage(name) {
    if (navigator.share) {
        navigator.share({
            title: name,
            text: `Check out this amazing tour package: ${name}`,
            url: window.location.href
        });
    } else {
        const url = window.location.href;
        navigator.clipboard.writeText(`Check out ${name}: ${url}`);
        alert('Link copied to clipboard!');
    }
}

function bookHotel(hotelId) {
    alert('Hotel booking functionality will redirect to booking system. Hotel ID: ' + hotelId);
}

function contactHotel(hotelId) {
    const hotel = window.hotels.find(h => h.id == hotelId);
    if (hotel) {
        window.open(`tel:${hotel.contact.phone}`);
    }
}

function shareHotel(name) {
    if (navigator.share) {
        navigator.share({
            title: name,
            text: `Check out this great hotel: ${name}`,
            url: window.location.href
        });
    } else {
        const url = window.location.href;
        navigator.clipboard.writeText(`Check out ${name}: ${url}`);
        alert('Link copied to clipboard!');
    }
}

// Login modal functions
function openLoginModal() {
    loginModal.style.display = 'block';
}

function closeLoginModal() {
    loginModal.style.display = 'none';
}

function closeDetailModal() {
    detailModal.style.display = 'none';
}

function closeModals() {
    if (loginModal) loginModal.style.display = 'none';
    if (detailModal) detailModal.style.display = 'none';
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation (in real app, this would connect to backend)
    if (email && password) {
        isLoggedIn = true;
        closeLoginModal();
        updateNavigation();
        alert('Login successful! Welcome to your dashboard.');
    } else {
        alert('Please enter valid credentials.');
    }
}

function showSignup() {
    alert('Signup functionality will redirect to registration page.');
}

// Smooth scrolling setup
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Load content function
function loadContent() {
    // This function can be expanded to load content from APIs
    console.log('Content loaded successfully');
}