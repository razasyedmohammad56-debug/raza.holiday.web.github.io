// 1. Booking Counter Logic
let bookingCount = 0;
function addToBookings() {
    bookingCount++;
    document.getElementById('count').innerText = bookingCount;
    alert("Trip added to your bookings!");
}

// 2. Search Filter Logic (Updated to work with Region Filtering)
function filterPackages() {
    let input = document.getElementById('myInput').value.toLowerCase();
    let cards = document.getElementsByClassName('package-card');

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].querySelector('.package-name').innerText;
        if (title.toLowerCase().includes(input)) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// 3. NEW: Region/Category Filtering Logic
function filterByRegion(region, btn) {
    let cards = document.getElementsByClassName('package-card');
    let buttons = document.getElementsByClassName('tab-btn');

    // Update active button styling
    for (let b of buttons) {
        b.classList.remove('active');
    }
    btn.classList.add('active');

    // Show/Hide cards based on the data-region attribute in your HTML
    for (let i = 0; i < cards.length; i++) {
        let cardRegion = cards[i].getAttribute('data-region');
        if (region === 'all' || cardRegion === region) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// 4. Price Calculator Logic
function calculateTotal(price, id) {
    let travelers = document.getElementById('people-' + id).value;
    let total = price * travelers;
    document.getElementById('total-' + id).innerText = total;
}

// 5. Contact Form Submission Logic
function handleContact(event) {
    event.preventDefault(); // Stops page refresh
    
    let nameValue = document.getElementById('name').value;
    
    // Hide form and show feedback
    document.getElementById('contactForm').classList.add('hidden');
    document.getElementById('userName').innerText = nameValue;
    document.getElementById('formFeedback').classList.remove('hidden');
    
    console.log("Form successfully processed for: " + nameValue);
}

// 6. Navigation Background Change on Scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = "rgba(255, 255, 255, 0.95)";
        nav.style.padding = "10px 8%"; // Thinner nav
    } else {
        nav.style.background = "rgba(255, 255, 255, 0.8)";
        nav.style.padding = "1rem 8%";
    }
});

// 7. Scroll Reveal Logic (Cleaned up duplicates)
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150; 

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Global Event Listeners
window.addEventListener("scroll", reveal);

// This will run reveal once on load in case elements are already in view
window.onload = reveal;
function filterRegion() {
    let filter = document.getElementById("regionFilter").value;
    let cards = document.getElementsByClassName("package-card");

    for (let i = 0; i < cards.length; i++) {
        let region = cards[i].getAttribute("data-region");
        if (filter === "all" || region === filter) {
            cards[i].style.display = "flex";
        } else {
            cards[i].style.display = "none";
        }
    }
}