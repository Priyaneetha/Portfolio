// ==========================================================================
// PROJECT DATA FOR DYNAMIC MODAL CONTENT
// ==========================================================================
const projectsData = {
    "1": {
        title: "ServEase: Service Marketplace Platform",
        category: "Full-Stack",
        iconClass: "fa-solid fa-handshake",
        visualClass: "p-visual-1",
        description: "ServEase is a full-stack service marketplace platform enabling users to discover and book local professionals through category and location-based search. It bridges the gap between service providers and clients with a clean, functional interface.",
        features: [
            "Developed a full-stack service marketplace platform enabling users to discover and book local professionals through category and location-based search.",
            "Designed and integrated user authentication, appointment management, provider profiles, and admin verification modules to improve service accessibility and transparency."
        ],
        techStack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
        liveLink: "#",
        githubLink: "https://github.com/Priyaneetha"
    },
    "2": {
        title: "TBNotes: Educational Web Platform",
        category: "Full-Stack / Education",
        iconClass: "fa-solid fa-graduation-cap",
        visualClass: "p-visual-2",
        description: "TBNotes (TEQBYTE) is a full-stack educational web application designed to provide structured study materials specifically for KTU Computer Science students, supporting note sharing and indexing.",
        features: [
            "Created TB Notes, a full stack educational web application that provides structured study materials for KTU Computer Science students.",
            "Utilized PHP, SQL, HTML, CSS, and JavaScript to develop note categorization, content management, and responsive navigation features."
        ],
        techStack: ["PHP", "SQL", "HTML", "CSS", "JavaScript"],
        liveLink: "#",
        githubLink: "https://github.com/Priyaneetha"
    },
    "3": {
        title: "Hi-Tech Gold & Diamonds Web Platform",
        category: "Frontend / Client Showcase",
        iconClass: "fa-solid fa-gem",
        visualClass: "p-visual-3",
        description: "Hi-Tech Gold & Diamonds is a premium showcase platform designed for a major jewelry showroom in Kuttiadi, Kerala. It provides an elegant, interactive presentation of BIS 916 Hallmark purity gold and artisan diamond collections.",
        features: [
            "Developed a responsive collections catalog with dynamic search, sorting, and category-based filtering for multiple ornament lines.",
            "Integrated an interactive daily gold rate tracker widget and WhatsApp messaging API to streamline custom booking and consult inquiries.",
            "Deployed the web platform on Render, optimizing performance, visual flow, and high-resolution item assets loading."
        ],
        techStack: ["HTML", "CSS", "JavaScript", "API Integration"],
        liveLink: "https://hitech-gold-diamond.onrender.com/",
        githubLink: "https://github.com/Priyaneetha"
    }
};

// ==========================================================================
// CORE APP INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initMobileNav();
    initTypewriter();
    initTheme();
    initPortfolioFilter();
    initModal();
    initContactForm();
    initActiveScrollLinks();
});

// ==========================================================================
// NAVIGATION STICKY EFFECT
// ==========================================================================
function initHeaderScroll() {
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// ==========================================================================
// MOBILE MENU NAVIGATION
// ==========================================================================
function initMobileNav() {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            const icon = menuToggle.querySelector("i");
            if (navMenu.classList.contains("active")) {
                icon.className = "fa-solid fa-xmark";
            } else {
                icon.className = "fa-solid fa-bars";
            }
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                const icon = menuToggle.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars";
            });
        });
    }
}

// ==========================================================================
// HERO SECTION TYPEWRITER EFFECT
// ==========================================================================
function initTypewriter() {
    const textElement = document.getElementById("typewriter-text");
    if (!textElement) return;

    const words = JSON.parse(textElement.getAttribute("data-words") || "[]");
    let wordIdx = 0;
    let txtIdx = 0;
    let isDeleting = false;
    let currentWord = "";
    let delay = 150;

    function type() {
        currentWord = words[wordIdx];
        
        if (isDeleting) {
            txtIdx--;
            delay = 50; // Deleting is faster
        } else {
            txtIdx++;
            delay = 100; // Normal typing speed
        }

        textElement.textContent = currentWord.substring(0, txtIdx);

        if (!isDeleting && txtIdx === currentWord.length) {
            delay = 2000; // Pause at the end of the word
            isDeleting = true;
        } else if (isDeleting && txtIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            delay = 500; // Pause before typing next word
        }

        setTimeout(type, delay);
    }

    // Start effect after a small delay
    setTimeout(type, 800);
}

// ==========================================================================
// LIGHT & DARK THEME TOGGLE
// ==========================================================================
function initTheme() {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;

    const icon = themeToggle.querySelector("i");

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem("portfolio-theme");
    let isDark = true;

    if (savedTheme) {
        isDark = savedTheme === "dark";
    } else {
        isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    // Apply theme
    applyTheme(isDark);

    themeToggle.addEventListener("click", () => {
        const currentThemeIsDark = document.body.classList.contains("dark-theme");
        applyTheme(!currentThemeIsDark);
    });

    function applyTheme(dark) {
        if (dark) {
            document.body.className = "dark-theme";
            if (icon) icon.className = "fa-solid fa-sun";
            localStorage.setItem("portfolio-theme", "dark");
        } else {
            document.body.className = "light-theme";
            if (icon) icon.className = "fa-solid fa-moon";
            localStorage.setItem("portfolio-theme", "light");
        }
    }
}

// ==========================================================================
// PORTFOLIO FILTER GALLERY
// ==========================================================================
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                
                // Add fade out animation or hide classes
                if (filterValue === "all" || category.includes(filterValue)) {
                    card.style.display = "flex";
                    // Trigger a tiny reflow for animation
                    void card.offsetWidth;
                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.95)";
                    // Wait for transition to complete before setting display none
                    setTimeout(() => {
                        if (!card.style.opacity || card.style.opacity === "0") {
                            card.style.display = "none";
                        }
                    }, 300);
                }
            });
        });
    });
}

// ==========================================================================
// MODAL CONTROLLER FOR PROJECT DETAILS
// ==========================================================================
function initModal() {
    const modal = document.getElementById("project-modal");
    const modalBody = document.getElementById("modal-body");
    const modalClose = document.getElementById("modal-close");
    const overlay = modal ? modal.querySelector(".modal-overlay") : null;
    const projectCards = document.querySelectorAll(".project-card");

    if (!modal || !modalBody) return;

    // Open Modal Events
    projectCards.forEach(card => {
        const detailsBtn = card.querySelector(".btn-card-details");
        if (detailsBtn) {
            detailsBtn.addEventListener("click", () => {
                const projectId = card.getAttribute("data-id");
                const projectData = projectsData[projectId];
                
                if (projectData) {
                    populateModal(projectData);
                    openModal();
                }
            });
        }
    });

    // Close Modal Events
    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (overlay) overlay.addEventListener("click", closeModal);
    
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });

    function openModal() {
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    }

    function closeModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = ""; // Re-enable background scroll
    }

    function populateModal(data) {
        let featuresHTML = "";
        data.features.forEach(feat => {
            featuresHTML += `<li><i class="fa-solid fa-circle-check"></i> <span>${feat}</span></li>`;
        });

        let techHTML = "";
        data.techStack.forEach(tech => {
            techHTML += `<span>${tech}</span>`;
        });

        modalBody.innerHTML = `
            <div class="modal-project-header">
                <span class="modal-project-category">${data.category}</span>
                <h2 class="modal-project-title">${data.title}</h2>
            </div>
            
            <div class="modal-project-visual ${data.visualClass}">
                <div class="visual-accent"></div>
                <i class="${data.iconClass}"></i>
                <span>${data.title}</span>
            </div>
            
            <h3 class="modal-section-title">Overview</h3>
            <p class="modal-project-desc">${data.description}</p>
            
            <h3 class="modal-section-title">Key Features</h3>
            <ul class="modal-features-list">
                ${featuresHTML}
            </ul>
            
            <h3 class="modal-section-title">Technologies Used</h3>
            <div class="modal-tech-stack">
                ${techHTML}
            </div>
            
            <div class="modal-actions">
                <a href="${data.liveLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    <span>Live Demo</span>
                </a>
                <a href="${data.githubLink}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                    <i class="fa-brands fa-github"></i>
                    <span>GitHub Repo</span>
                </a>
            </div>
        `;
    }
}

// ==========================================================================
// CONTACT FORM VALIDATION & SIMULATED SUBMIT
// ==========================================================================
function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusMsg = document.getElementById("form-status");

    if (!form || !statusMsg) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let isValid = true;
        const inputs = form.querySelectorAll(".form-control");

        inputs.forEach(input => {
            const formGroup = input.parentElement;
            
            if (!input.value.trim()) {
                formGroup.classList.add("invalid");
                isValid = false;
            } else if (input.type === "email" && !validateEmail(input.value)) {
                formGroup.classList.add("invalid");
                isValid = false;
            } else {
                formGroup.classList.remove("invalid");
            }
        });

        if (isValid) {
            // Simulate API Request
            const submitBtn = form.querySelector(".btn-submit");
            const btnSpan = submitBtn.querySelector("span");
            const btnIcon = submitBtn.querySelector("i");
            
            // Set Loading state
            submitBtn.disabled = true;
            btnSpan.textContent = "Sending...";
            btnIcon.className = "fa-solid fa-circle-notch fa-spin";
            
            setTimeout(() => {
                // Success State
                statusMsg.className = "form-status-msg success";
                statusMsg.textContent = "Thank you! Your message has been sent successfully. I'll get back to you shortly.";
                statusMsg.classList.remove("hidden");
                
                // Reset Form
                form.reset();
                
                // Restore Button State
                submitBtn.disabled = false;
                btnSpan.textContent = "Send Message";
                btnIcon.className = "fa-solid fa-paper-plane";
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    statusMsg.classList.add("hidden");
                }, 5000);
            }, 1500);
        }
    });

    // Remove invalid states on keyup
    form.querySelectorAll(".form-control").forEach(input => {
        input.addEventListener("input", () => {
            const formGroup = input.parentElement;
            if (input.value.trim()) {
                if (input.type === "email") {
                    if (validateEmail(input.value)) {
                        formGroup.classList.remove("invalid");
                    }
                } else {
                    formGroup.classList.remove("invalid");
                }
            }
        });
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
}

// ==========================================================================
// SCROLL-ACTIVE SECTION HIGHLIGHTING IN NAVBAR
// ==========================================================================
function initActiveScrollLinks() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    // Use Intersection Observer for highly efficient scroll listening
    const options = {
        root: null,
        rootMargin: "-20% 0px -60% 0px", // Trigger when section occupies the mid-window
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                
                navLinks.forEach(link => {
                    link.classList.remove("active-link");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active-link");
                    }
                });
            }
        });
    }, options);

    sections.forEach(section => {
        observer.observe(section);
    });
}
