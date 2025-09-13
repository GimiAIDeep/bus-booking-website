// Sample bus data
const buses = [
    {
        id: 1,
        operator: "Sharma Travels",
        type: "AC Sleeper",
        departure: "22:30",
        arrival: "06:00",
        from: "New Delhi",
        to: "Chandigarh",
        duration: "7h 30m",
        seats: 32,
        price: 799,
        rating: 4.5,
        busClass: "ac sleeper"
    },
    {
        id: 2,
        operator: "Hans Travels",
        type: "Non-AC Seater",
        departure: "23:15",
        arrival: "04:45",
        from: "New Delhi",
        to: "Chandigarh",
        duration: "5h 30m",
        seats: 42,
        price: 499,
        rating: 3.8,
        busClass: "non-ac seater"
    },
    {
        id: 3,
        operator: "SRS Travels",
        type: "AC Seater",
        departure: "21:00",
        arrival: "03:30",
        from: "New Delhi",
        to: "Chandigarh",
        duration: "6h 30m",
        seats: 36,
        price: 699,
        rating: 4.2,
        busClass: "ac seater"
    },
    {
        id: 4,
        operator: "GoBus",
        type: "AC Sleeper",
        departure: "23:45",
        arrival: "07:15",
        from: "New Delhi",
        to: "Chandigarh",
        duration: "7h 30m",
        seats: 28,
        price: 899,
        rating: 4.7,
        busClass: "ac sleeper"
    },
    {
        id: 5,
        operator: "City Travels",
        type: "Non-AC Sleeper",
        departure: "22:00",
        arrival: "05:00",
        from: "New Delhi",
        to: "Chandigarh",
        duration: "7h 00m",
        seats: 35,
        price: 599,
        rating: 3.5,
        busClass: "non-ac sleeper"
    },
    {
        id: 6,
        operator: "Express Travels",
        type: "AC Seater",
        departure: "20:30",
        arrival: "02:30",
        from: "New Delhi",
        to: "Chandigarh",
        duration: "6h 00m",
        seats: 40,
        price: 649,
        rating: 4.0,
        busClass: "ac seater"
    }
];

// Sample cities for autocomplete
const cities = [
    "New Delhi", "Chandigarh", "Mumbai", "Bangalore", "Chennai", 
    "Kolkata", "Hyderabad", "Pune", "Jaipur", "Ahmedabad",
    "Lucknow", "Bhopal", "Indore", "Nagpur", "Surat"
];

// DOM Elements
const fromInput = document.getElementById('from-city');
const toInput = document.getElementById('to-city');
const fromSuggestions = document.getElementById('from-suggestions');
const toSuggestions = document.getElementById('to-suggestions');
const dateInput = document.getElementById('date');
const calendar = document.getElementById('calendar');
const currentMonthElement = document.getElementById('current-month');
const calendarDays = document.getElementById('calendar-days');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');
const searchBtn = document.getElementById('search-buses');
const swapBtn = document.getElementById('swap-cities');
const busCardsContainer = document.getElementById('bus-cards');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sort-by');
const loginBtn = document.querySelector('.login-btn');
const loginModal = document.getElementById('login-modal');
const closeModal = document.querySelector('.close');

// Current date for calendar
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Selected date
let selectedDate = null;

// Function to generate bus cards
function generateBusCards(busesToShow = buses) {
    busCardsContainer.innerHTML = '';
    
    if (busesToShow.length === 0) {
        busCardsContainer.innerHTML = `
            <div class="no-buses">
                <h3>No buses found</h3>
                <p>Try changing your search filters or dates</p>
            </div>
        `;
        return;
    }
    
    busesToShow.forEach(bus => {
        const busCard = document.createElement('div');
        busCard.className = 'bus-card';
        
        // Generate star rating
        const ratingStars = generateStarRating(bus.rating);
        
        busCard.innerHTML = `
            <div class="bus-card-header">
                <div class="bus-operator">${bus.operator}</div>
                <div class="bus-type">${bus.type}</div>
            </div>
            <div class="bus-timing">
                <div>
                    <div class="time">${bus.departure}</div>
                    <div class="place">${bus.from}</div>
                </div>
                <div>
                    <div class="duration">${bus.duration}</div>
                </div>
                <div>
                    <div class="time">${bus.arrival}</div>
                    <div class="place">${bus.to}</div>
                </div>
            </div>
            <div class="rating">
                ${ratingStars}
                <span>${bus.rating}/5</span>
            </div>
            <div class="bus-seats">
                <div>
                    <div class="seat-price">₹${bus.price}</div>
                    <div class="seat-available">${bus.seats} seats available</div>
                </div>
                <button class="view-seats-btn">View Seats</button>
            </div>
        `;
        
        busCardsContainer.appendChild(busCard);
    });
}

// Generate star rating HTML
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Function to show city suggestions
function showSuggestions(input, suggestionsContainer) {
    const value = input.value.toLowerCase();
    
    if (value.length < 2) {
        suggestionsContainer.style.display = 'none';
        return;
    }
    
    const filteredCities = cities.filter(city => 
        city.toLowerCase().includes(value)
    );
    
    if (filteredCities.length === 0) {
        suggestionsContainer.innerHTML = '<div class="suggestion-item">No cities found</div>';
    } else {
        suggestionsContainer.innerHTML = filteredCities.map(city => 
            `<div class="suggestion-item">${city}</div>`
        ).join('');
    }
    
    suggestionsContainer.style.display = 'block';
    
    // Add click event to suggestions
    const suggestionItems = suggestionsContainer.querySelectorAll('.suggestion-item');
    suggestionItems.forEach(item => {
        item.addEventListener('click', () => {
            input.value = item.textContent;
            suggestionsContainer.style.display = 'none';
        });
    });
}

// Function to generate calendar
function generateCalendar(month, year) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    currentMonthElement.textContent = `${getMonthName(month)} ${year}`;
    
    calendarDays.innerHTML = '';
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'day disabled';
        calendarDays.appendChild(emptyCell);
    }
    
    // Add cells for each day of the month
    for (let i = 1; i <= daysInMonth; i++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'day';
        dayCell.textContent = i;
        
        // Check if this day is today
        const today = new Date();
        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayCell.classList.add('today');
        }
        
        // Check if this day is selected
        if (selectedDate && i === selectedDate.getDate() && month === selectedDate.getMonth() && year === selectedDate.getFullYear()) {
            dayCell.classList.add('selected');
        }
        
        // Disable past days
        const cellDate = new Date(year, month, i);
        if (cellDate < new Date().setHours(0, 0, 0, 0)) {
            dayCell.classList.add('disabled');
        } else {
            dayCell.addEventListener('click', () => selectDate(cellDate));
        }
        
        calendarDays.appendChild(dayCell);
    }
}

// Get month name
function getMonthName(month) {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months[month];
}

// Select date function
function selectDate(date) {
    selectedDate = date;
    dateInput.value = `${date.getDate()} ${getMonthName(date.getMonth())} ${date.getFullYear()}`;
    calendar.style.display = 'none';
    
    // Regenerate calendar to show selected date
    generateCalendar(currentMonth, currentYear);
}

// Filter buses based on selected filter
function filterBuses(filter) {
    if (filter === 'all') {
        return buses;
    }
    
    return buses.filter(bus => {
        if (filter === 'ac') return bus.busClass.includes('ac');
        if (filter === 'non-ac') return bus.busClass.includes('non-ac');
        if (filter === 'seater') return bus.busClass.includes('seater');
        if (filter === 'sleeper') return bus.busClass.includes('sleeper');
        return true;
    });
}

// Sort buses based on selected option
function sortBuses(busesToSort, sortBy) {
    const sortedBuses = [...busesToSort];
    
    switch(sortBy) {
        case 'departure':
            return sortedBuses.sort((a, b) => {
                const aTime = a.departure.replace(':', '');
                const bTime = b.departure.replace(':', '');
                return aTime - bTime;
            });
        case 'arrival':
            return sortedBuses.sort((a, b) => {
                const aTime = a.arrival.replace(':', '');
                const bTime = b.arrival.replace(':', '');
                return aTime - bTime;
            });
        case 'price-lh':
            return sortedBuses.sort((a, b) => a.price - b.price);
        case 'price-hl':
            return sortedBuses.sort((a, b) => b.price - a.price);
        case 'rating':
            return sortedBuses.sort((a, b) => b.rating - a.rating);
        default:
            return sortedBuses;
    }
}

// Function to initialize the page
function init() {
    // Generate initial bus cards
    generateBusCards();
    
    // Set up city suggestions
    fromInput.addEventListener('input', () => {
        showSuggestions(fromInput, fromSuggestions);
    });
    
    toInput.addEventListener('input', () => {
        showSuggestions(toInput, toSuggestions);
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!fromInput.contains(e.target) && !fromSuggestions.contains(e.target)) {
            fromSuggestions.style.display = 'none';
        }
        if (!toInput.contains(e.target) && !toSuggestions.contains(e.target)) {
            toSuggestions.style.display = 'none';
        }
    });
    
    // Calendar functionality
    dateInput.addEventListener('click', () => {
        calendar.style.display = calendar.style.display === 'block' ? 'none' : 'block';
    });
    
    // Generate initial calendar
    generateCalendar(currentMonth, currentYear);
    
    // Previous month button
    prevMonthBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        generateCalendar(currentMonth, currentYear);
    });
    
    // Next month button
    nextMonthBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        generateCalendar(currentMonth, currentYear);
    });
    
    // Search button
    searchBtn.addEventListener('click', () => {
        const fromCity = fromInput.value;
        const toCity = toInput.value;
        
        if (!fromCity || !toCity || !selectedDate) {
            alert('Please fill in all fields');
            return;
        }
        
        if (fromCity === toCity) {
            alert('From and To cities cannot be the same');
            return;
        }
        
        // In a real app, you would make an API call here
        alert(`Searching buses from ${fromCity} to ${toCity} on ${selectedDate.toDateString()}`);
    });
    
    // Swap cities button
    swapBtn.addEventListener('click', () => {
        const temp = fromInput.value;
        fromInput.value = toInput.value;
        toInput.value = temp;
    });
    
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            const filteredBuses = filterBuses(filter);
            const sortedBuses = sortBuses(filteredBuses, sortSelect.value);
            generateBusCards(sortedBuses);
        });
    });
    
    // Sort select
    sortSelect.addEventListener('change', () => {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        const filteredBuses = filterBuses(activeFilter);
        const sortedBuses = sortBuses(filteredBuses, sortSelect.value);
        generateBusCards(sortedBuses);
    });
    
    // Login modal
    loginBtn.addEventListener('click', () => {
        loginModal.style.display = 'block';
    });
    
    closeModal.addEventListener('click', () => {
        loginModal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
    });
    
    // Set today's date as default
    const today = new Date();
    selectedDate = today;
    dateInput.value = `${today.getDate()} ${getMonthName(today.getMonth())} ${today.getFullYear()}`;
}

// Initialize the page when it loads
document.addEventListener('DOMContentLoaded', init);