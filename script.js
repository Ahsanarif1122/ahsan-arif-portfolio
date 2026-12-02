// 1. Typing Effect in Hero Section
const roles = [
    "Computer Science Student",
    "Frontend Web Developer",
    "C++ & Algorithms Programmer",
    "IoT & Arduino Innovator",
    "B2B Data & CRM Specialist"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typing-text");

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 50 : 95;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}
document.addEventListener("DOMContentLoaded", typeEffect);

// 2. Mobile Menu Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// 3. Project Details Data (Click on any project card to open)
const projectsData = [
    {
        title: "AI-Based Smart Blind Stick",
        date: "Mar 2026 – Present",
        image: "images/project1.jpg",
        fallback: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
        tags: ["Arduino IDE", "Ultrasonic Sensors", "IoT Hardware", "C++ Embedded"],
        description: "An assistive IoT hardware solution engineered to empower visually impaired individuals with independent mobility. Equipped with real-time obstacle mapping and multi-range acoustic/haptic buzz alerts.",
        bullets: [
            "Real-time distance calculation using multi-angle ultrasonic sensors.",
            "Instant vibration & buzzer frequency modulation based on obstacle proximity.",
            "Low-power microcontroller architecture designed for all-day battery reliability."
        ]
    },
    {
        title: "University Portal System",
        date: "Jul 2026",
        image: "images/project2.jpg",
        fallback: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
        tags: ["HTML5", "CSS3", "JavaScript (ES6)", "UI/UX Architecture"],
        description: "A comprehensive academic web portal built to streamline higher-education administration, course registrations, timetable orchestration, and automated GPA calculations.",
        bullets: [
            "Role-based user interfaces tailored for students, faculty, and administrators.",
            "Dynamic GPA calculator and real-time course schedule conflict detection.",
            "Fully mobile-responsive dark/light adaptive layout."
        ]
    },
    {
        title: "Smart Library Management System",
        date: "Mar 2025 – May 2025",
        image: "images/project3.jpg",
        fallback: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
        tags: ["C++", "Object-Oriented Programming", "Linked Lists", "Queues"],
        description: "A high-speed console and file-backed library engine leveraging custom data structures to optimize book indexing, borrower queues, and overdue fine tracking.",
        bullets: [
            "Implemented dynamic Doubly Linked Lists and FIFO Queues for instant search and waitlist handling.",
            "Automated fine computation engine based on issue/return timestamps.",
            "Zero memory-leak object-oriented architecture."
        ]
    },
    {
        title: "B2B Healthcare CRM Intelligence Engine",
        date: "2024 – 2026",
        image: "images/project4.jpg",
        fallback: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
        tags: ["MS Excel Models", "Google Sheets", "LinkedIn Sales Navigator", "CRM Analytics"],
        description: "End-to-end B2B lead generation and CRM scrubbing pipeline built for healthcare enterprises across the UAE and international markets.",
        bullets: [
            "Validated and enriched thousands of executive healthcare decision-maker records.",
            "Automated duplicate scrubbing and conversion tracking formulas in Excel & Google Sheets.",
            "Delivered actionable competitor intelligence reports for marketing funnels."
        ]
    }
];

function openProjectModal(index) {
    const project = projectsData[index];
    const modal = document.getElementById("projectModal");
    const imgEl = document.getElementById("modalImg");

    imgEl.src = project.image;
    imgEl.onerror = function() { this.src = project.fallback; };

    document.getElementById("modalDate").textContent = project.date;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDesc").textContent = project.description;

    const tagsContainer = document.getElementById("modalTags");
    tagsContainer.innerHTML = project.tags.map(t => `<span>${t}</span>`).join("");

    const bulletsContainer = document.getElementById("modalBullets");
    bulletsContainer.innerHTML = project.bullets.map(b => `<li>${b}</li>`).join("");

    const waMessage = encodeURIComponent(`Hello Muhammad Ahsan Arif! I viewed your "${project.title}" project on your portfolio and would like to know more.`);
    document.getElementById("modalWhatsappBtn").href = `https://wa.me/923251073118?text=${waMessage}`;

    modal.classList.add("active");
}

function closeProjectModal() {
    document.getElementById("projectModal").classList.remove("active");
}

function closeModalOnOutside(event) {
    if (event.target.id === "projectModal") {
        closeProjectModal();
    }
}

// 4. Send Contact Form Directly to WhatsApp (+923251073118)
document.getElementById("whatsappForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("senderName").value;
    const email = document.getElementById("senderEmail").value;
    const service = document.getElementById("serviceType").value;
    const msg = document.getElementById("senderMessage").value;

    const fullText = `*New Portfolio Inquiry*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Service:* ${service}%0A*Message:* ${msg}`;
    window.open(`https://wa.me/923251073118?text=${fullText}`, "_blank");
});