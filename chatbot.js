// Chatbot functionality for the tourism platform

let chatbotOpen = false;
let conversationHistory = [];

// Chatbot responses and AI-like conversation flow
const chatbotData = {
    greetings: [
        "Hello! I'm your travel assistant. How can I help you plan your perfect trip?",
        "Hi there! Ready to explore the world? What destination interests you?",
        "Welcome! I'm here to help you discover amazing places and plan your journey."
    ],
    
    keywords: {
        // Destination keywords
        'paris': {
            responses: [
                "Paris is magical! 🗼 I can help you with the Eiffel Tower, Louvre Museum, or romantic Seine River cruises. What interests you most?",
                "The City of Light awaits! Would you like information about attractions, restaurants, or accommodation in Paris?",
                "Paris is perfect for romance and culture! Check out our Romantic Paris Getaway package for 5 days starting at $1,299."
            ],
            suggestions: ["Eiffel Tower details", "Paris tour packages", "Hotels in Paris", "Best restaurants in Paris"]
        },
        
        'tokyo': {
            responses: [
                "Tokyo is incredible! 🏯 From traditional temples to modern skyscrapers, there's so much to explore. What aspects interest you?",
                "Japan's capital has something for everyone! Would you like to know about cultural sites, food experiences, or shopping?",
                "Our Tokyo Discovery Adventure covers 7 days of amazing experiences for $1,899. Want to know more?"
            ],
            suggestions: ["Tokyo attractions", "Japanese culture tours", "Tokyo hotels", "Food experiences in Tokyo"]
        },
        
        'bali': {
            responses: [
                "Bali is paradise! 🌺 Beautiful beaches, spiritual temples, and lush rice terraces await you. What draws you to Bali?",
                "The Island of the Gods offers incredible natural beauty and rich culture. Interested in beaches, temples, or nature?",
                "Our Bali Spiritual Journey includes yoga, temple tours, and rice terrace hikes for $899. Sounds appealing?"
            ],
            suggestions: ["Bali beaches", "Temple tours", "Rice terraces", "Yoga retreats in Bali"]
        },
        
        'new york': {
            responses: [
                "The Big Apple is amazing! 🏙 From Broadway shows to iconic landmarks, NYC has it all. What would you like to explore?",
                "New York City offers world-class museums, theaters, and food! What's on your must-see list?",
                "Our NYC Explorer package includes Broadway shows, Statue of Liberty, and food tours for $799. Interested?"
            ],
            suggestions: ["NYC attractions", "Broadway shows", "NYC hotels", "Food tours in NYC"]
        },
        
        'rome': {
            responses: [
                "Rome is eternal! 🏛 Ancient history, incredible architecture, and amazing food. What aspects of Rome interest you?",
                "The Eternal City offers 2,000 years of history! Colosseum, Vatican, or Roman cuisine?",
                "Rome combines ancient wonders with modern charm. Would you like attraction details or travel tips?"
            ],
            suggestions: ["Colosseum tours", "Vatican visits", "Roman cuisine", "Rome walking tours"]
        },
        
        // Service keywords
        'hotel': {
            responses: [
                "I can help you find perfect accommodation! 🏨 Which city are you planning to visit?",
                "We have partnerships with great hotels worldwide. What's your budget range and preferred location?",
                "From luxury resorts to boutique hotels, we have options for every traveler. Where are you heading?"
            ],
            suggestions: ["Luxury hotels", "Budget accommodation", "Hotels with pools", "City center hotels"]
        },
        
        'guide': {
            responses: [
                "Our local guides are fantastic! 👨‍🏫 They know all the hidden gems and local secrets. Which destination interests you?",
                "Professional guides can make your trip unforgettable with insider knowledge. Cultural, adventure, or food tours?",
                "Local experts who speak multiple languages and offer personalized experiences. What type of tour are you looking for?"
            ],
            suggestions: ["Cultural tours", "Food tours", "Adventure tours", "Photography tours"]
        },
        
        'package': {
            responses: [
                "Our tour packages include everything you need! ✈ Flights, hotels, activities, and more. What's your dream destination?",
                "Complete packages take the stress out of planning! Romantic getaways, family trips, or solo adventures?",
                "All-inclusive deals with expert guides and curated experiences. Which type of trip are you planning?"
            ],
            suggestions: ["Romantic packages", "Family packages", "Adventure packages", "Cultural tours"]
        },
        
        'booking': {
            responses: [
                "I can help with bookings! 📅 What would you like to book - attractions, hotels, tours, or guides?",
                "Ready to make it official? I can guide you through booking processes for any of our services.",
                "Booking is easy! Let me know what you'd like to reserve and I'll walk you through it."
            ],
            suggestions: ["Book attractions", "Reserve hotels", "Book tours", "Hire guides"]
        },
        
        // Budget keywords
        'budget': {
            responses: [
                "I can help you travel smart! 💰 What's your budget range and which destination interests you?",
                "Great travel experiences don't have to break the bank! Tell me your budget and preferences.",
                "Budget-friendly options available! Are you looking for destinations, accommodation, or activities?"
            ],
            suggestions: ["Budget destinations", "Affordable hotels", "Free attractions", "Budget tour packages"]
        },
        
        // Activity keywords
        'beach': {
            responses: [
                "Beach lovers paradise! 🏖 Santorini, Bali, and many more coastal gems await. What type of beach experience do you want?",
                "Crystal clear waters and pristine sands! Are you interested in water sports, relaxation, or beach parties?",
                "Beach destinations are perfect for relaxation and adventure! Which activities interest you most?"
            ],
            suggestions: ["Beach resorts", "Water sports", "Beach clubs", "Romantic beaches"]
        },
        
        'culture': {
            responses: [
                "Cultural experiences are enriching! 🏛 Museums, temples, local traditions - what aspects of culture fascinate you?",
                "Immerse yourself in local traditions! Historical sites, art museums, or cultural festivals?",
                "Cultural tours offer deep insights into local life. Which destination's culture interests you most?"
            ],
            suggestions: ["Historical tours", "Art museums", "Cultural festivals", "Local traditions"]
        },
        
        'food': {
            responses: [
                "Food tourism is delicious! 🍜 Street food tours, cooking classes, or fine dining experiences?",
                "Culinary adventures await! Each destination offers unique flavors and dining experiences.",
                "Food tours are a great way to explore culture! Which cuisine interests you most?"
            ],
            suggestions: ["Cooking classes", "Street food tours", "Wine tasting", "Local cuisine"]
        }
    },
    
    fallback: [
        "That's interesting! Could you tell me more about what you're looking for? I can help with destinations, hotels, guides, or tour packages.",
        "I'd love to help! Are you interested in specific destinations, activities, or travel services?",
        "Let me assist you with that! What aspect of travel planning can I help you with today?",
        "I'm here to help with all your travel needs! Could you be more specific about what you're looking for?"
    ],
    
    suggestions: [
        "Popular destinations",
        "Tour packages",
        "Local guides", 
        "Hotel recommendations",
        "Budget travel tips",
        "Cultural experiences",
        "Adventure activities",
        "Food tours"
    ]
};

// Initialize chatbot
function initializeChatbot() {
    addBotMessage(getRandomResponse(chatbotData.greetings));
}

// Toggle chatbot visibility
function toggleChatbot() {
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotFab = document.querySelector('.chatbot-fab');
    
    if (chatbotContainer && chatbotFab) {
        chatbotOpen = !chatbotOpen;
        
        if (chatbotOpen) {
            chatbotContainer.classList.add('open');
            chatbotFab.style.display = 'none';
            
            // Initialize chatbot if first time opening
            if (conversationHistory.length === 0) {
                initializeChatbot();
            }
        } else {
            chatbotContainer.classList.remove('open');
            chatbotFab.style.display = 'flex';
        }
    }
}

// Send message from user
function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addUserMessage(message);
    
    // Clear input
    chatInput.value = '';
    
    // Process message and respond
    setTimeout(() => {
        const response = processUserMessage(message);
        addBotMessage(response.message, response.suggestions);
    }, 500);
}

// Add user message to chat
function addUserMessage(message) {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'user-message';
    messageDiv.innerHTML = `<p>${message}</p>`;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
    
    // Add to conversation history
    conversationHistory.push({ type: 'user', message: message });
}

// Add bot message to chat
function addBotMessage(message, suggestions = []) {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'bot-message';
    
    let html = `<p>${message}</p>`;
    
    // Add suggestions if provided
    if (suggestions && suggestions.length > 0) {
        html += '<div style="margin-top: 1rem;">';
        html += '<p style="font-size: 0.9rem; color: #64748b; margin-bottom: 0.5rem;">Quick suggestions:</p>';
        html += '<div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">';
        suggestions.forEach(suggestion => {
            html += `<button onclick="handleSuggestionClick('${suggestion}')" style="
                background: #eff6ff; 
                color: #2563EB; 
                border: none; 
                padding: 0.25rem 0.5rem; 
                border-radius: 10px; 
                font-size: 0.8rem; 
                cursor: pointer;
                transition: all 0.2s;
            " onmouseover="this.style.background='#2563EB'; this.style.color='white';" 
               onmouseout="this.style.background='#eff6ff'; this.style.color='#2563EB';">
                ${suggestion}
            </button>`;
        });
        html += '</div></div>';
    }
    
    messageDiv.innerHTML = html;
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
    
    // Add to conversation history
    conversationHistory.push({ type: 'bot', message: message, suggestions: suggestions });
}

// Process user message and generate response
function processUserMessage(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for keyword matches
    for (const keyword in chatbotData.keywords) {
        if (lowerMessage.includes(keyword)) {
            const keywordData = chatbotData.keywords[keyword];
            return {
                message: getRandomResponse(keywordData.responses),
                suggestions: keywordData.suggestions || []
            };
        }
    }
    
    // Check for common greetings
    const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];
    if (greetings.some(greeting => lowerMessage.includes(greeting))) {
        return {
            message: getRandomResponse(chatbotData.greetings),
            suggestions: chatbotData.suggestions
        };
    }
    
    // Check for questions
    const questionWords = ['what', 'where', 'when', 'how', 'why', 'which', 'who'];
    if (questionWords.some(word => lowerMessage.includes(word))) {
        if (lowerMessage.includes('best') || lowerMessage.includes('recommend')) {
            return {
                message: "I'd be happy to recommend something! Are you looking for destinations, hotels, restaurants, or activities?",
                suggestions: ["Best destinations", "Top hotels", "Recommended tours", "Popular activities"]
            };
        }
        
        if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('expensive')) {
            return {
                message: "Prices vary by destination and season! Our packages range from $799 to $2,299. What's your budget range?",
                suggestions: ["Budget packages", "Luxury options", "Mid-range tours", "Price comparisons"]
            };
        }
        
        if (lowerMessage.includes('time') || lowerMessage.includes('season') || lowerMessage.includes('weather')) {
            return {
                message: "Timing can make a big difference! Each destination has its ideal seasons. Which location interests you?",
                suggestions: ["Best travel times", "Weather info", "Seasonal activities", "Peak seasons"]
            };
        }
    }
    
    // Check for booking intentions
    const bookingWords = ['book', 'reserve', 'buy', 'purchase', 'get', 'want'];
    if (bookingWords.some(word => lowerMessage.includes(word))) {
        return {
            message: "Great! I can help you with bookings. What would you like to book - tours, hotels, attractions, or guide services?",
            suggestions: ["Book tours", "Reserve hotels", "Buy tickets", "Hire guides"]
        };
    }
    
    // Fallback response
    return {
        message: getRandomResponse(chatbotData.fallback),
        suggestions: chatbotData.suggestions
    };
}

// Handle suggestion clicks
function handleSuggestionClick(suggestion) {
    // Add user message
    addUserMessage(suggestion);
    
    // Process the suggestion as a user message
    setTimeout(() => {
        const response = processSuggestion(suggestion);
        addBotMessage(response.message, response.suggestions);
    }, 500);
}

// Process suggestion clicks
function processSuggestion(suggestion) {
    const lowerSuggestion = suggestion.toLowerCase();
    
    // Specific suggestion responses
    const suggestionResponses = {
        'popular destinations': {
            message: "Our most popular destinations include Paris (romantic), Tokyo (culture), Bali (nature), New York (urban), and Rome (history). Which one catches your eye?",
            suggestions: ["Paris details", "Tokyo info", "Bali experiences", "NYC attractions", "Rome tours"]
        },
        'tour packages': {
            message: "We have amazing packages! Romantic Paris Getaway ($1,299), Tokyo Discovery ($1,899), Bali Spiritual Journey ($899), and NYC Explorer ($799). Which interests you?",
            suggestions: ["Paris package", "Tokyo package", "Bali package", "NYC package"]
        },
        'local guides': {
            message: "Our guides are local experts! Marie in Paris (Art & Culture), Hiroshi in Tokyo (Traditional Culture), Kadek in Bali (Spiritual Tours), and Michael in NYC (Architecture). Want details?",
            suggestions: ["Guide in Paris", "Guide in Tokyo", "Guide in Bali", "Guide in NYC"]
        },
        'hotel recommendations': {
            message: "Great hotels await! Le Grand Hotel Paris (5⭐ $299), Tokyo Imperial Hotel (4⭐ $189), Bali Paradise Resort (4⭐ $129), Manhattan Plaza Hotel (4⭐ $259). Which city?",
            suggestions: ["Hotels in Paris", "Hotels in Tokyo", "Hotels in Bali", "Hotels in NYC"]
        },
        'budget travel tips': {
            message: "Smart travel tips! 💡 Book in advance, travel off-season, use local transport, eat where locals eat, and consider package deals. Which destination are you budgeting for?",
            suggestions: ["Budget destinations", "Off-season deals", "Package discounts", "Money-saving tips"]
        }
    };
    
    if (suggestionResponses[lowerSuggestion]) {
        return suggestionResponses[lowerSuggestion];
    }
    
    // Default suggestion processing
    return processUserMessage(suggestion);
}

// Utility functions
function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

function scrollToBottom() {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (messagesContainer) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set up chatbot event listeners
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    console.log('Chatbot initialized successfully');
});