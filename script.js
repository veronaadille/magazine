const articles = [
    {
        id: 0,
        title: "Small Habits That Make a Big Difference",
        category: "Lifestyle",
        description: "Discover simple daily habits that can improve your health, productivity, and happiness.",
        content: "Building lasting change rarely requires a dramatic overhaul. Starting with a few minutes of morning movement, keeping a consistent sleep schedule, and setting clear daily priorities compound over time to improve focus, energy, and overall well-being.",
        image: "images/lifestyle.png",
        date: "November 5, 2026"
    },
    {
        id: 1,
        title: "Designing a Calm Workspace at Home",
        category: "Lifestyle",
        description: "How natural light, greenery, and clutter-free surfaces help you stay focused.",
        content: "A thoughtful desk setup sets the tone for your workday. Pairing warm lighting and indoor plants with an organized layout reduces visual distractions and makes routine tasks feel noticeably lighter.",
        image: "images/calm-workspace.jpg",
        date: "November 7, 2026"
    },
    {
        id: 2,
        title: "Simple Breakfast Bowls for Busy Mornings",
        category: "Lifestyle",
        description: "Balanced, nutrient-packed morning meals you can prep in under ten minutes.",
        content: "Starting the day with whole foods, healthy fats, and protein keeps energy steady well past noon. Combining fresh vegetables, eggs, and avocado creates a satisfying breakfast without a complicated recipe.",
        image: "images/high protein.jpg",
        date: "November 9, 2026"
    },
    {
        id: 3,
        title: "The Future of Artificial Intelligence",
        category: "Technology",
        description: "Explore how AI is changing education, work, communication, and everyday life.",
        content: "Artificial intelligence is moving from experimental tools to everyday assistants. Used thoughtfully, it helps automate routine tasks, personalize learning, and spark creative problem-solving while keeping human judgment at the center.",
        image: "images/artificial intelligence.jpg",
        date: "November 11, 2026"
    },
    {
        id: 4,
        title: "Connected Homes and Everyday Automation",
        category: "Technology",
        description: "How smart sensors and automated routines simplify daily living.",
        content: "Modern connected devices are shifting from flashy gadgets to quiet background helpers. Automated lighting, climate control, and security sensors save time while adapting to your daily schedule.",
        image: "images/modern-technology.jpg",
        date: "November 13, 2026"
    },
    {
        id: 5,
        title: "The Rise of Clean Mobility and EV Networks",
        category: "Technology",
        description: "How faster charging stations and smarter batteries are reshaping city travel.",
        content: "Expanding charging infrastructure and higher-efficiency batteries are making electric vehicles practical for everyday commutes and longer road trips alike, cutting emissions while lowering running costs.",
        image: "images/electric vehicle charging stations.jpg",
        date: "November 15, 2026"
    },
    {
        id: 6,
        title: "Fashion Trends to Watch This Year",
        category: "Fashion",
        description: "A look at modern styles, timeless pieces, and new fashion trends.",
        content: "This year's fashion balances expressive silhouettes with versatile wardrobe staples. Thoughtful fabrics, relaxed tailoring, and personal accessories make it easier to build outfits that feel both current and enduring.",
        image: "images/fashion.jpg",
        date: "November 17, 2026"
    },
    {
        id: 7,
        title: "Sharp Tailoring Meets Modern Street Style",
        category: "Fashion",
        description: "Structured blazers and relaxed trousers are redefining everyday polish.",
        content: "Mixing crisp tailoring with effortless everyday basics creates outfits that transition smoothly from daytime errands to evening plans. Clean lines and bold sunglasses give classic pieces a fresh edge.",
        image: "images/tailoring modern style.jpg",
        date: "November 19, 2026"
    },
    {
        id: 8,
        title: "The Timeless Appeal of Minimalist Outerwear",
        category: "Fashion",
        description: "Why neutral trench coats remain a go-to layer across changing seasons.",
        content: "A well-cut trench coat in warm earth tones instantly pulls an outfit together. Lightweight enough for breezy afternoons yet structured enough for formal wear, it remains one of fashion's most reliable staples.",
        image: "images/minimalist outerwear.jpg",
        date: "November 21, 2026"
    },
    {
        id: 9,
        title: "Learning Beyond the Classroom",
        category: "Education",
        description: "Why digital learning and practical experiences are important for students.",
        content: "Hands-on projects, mentorship, and interactive digital resources help students connect theory to real-world challenges. Combining classroom foundations with practical experience builds adaptability and curiosity.",
        image: "images/education.jpg",
        date: "November 23, 2026"
    },
    {
        id: 10,
        title: "Smart Study Habits for Self-Paced Learners",
        category: "Education",
        description: "Practical note-taking and scheduling tips for balancing coursework and goals.",
        content: "Studying independently works best when paired with structured notes and short, focused review blocks. Breaking complex topics into small milestones keeps steady progress without burnout.",
        image: "images/self-paced learners.jpg",
        date: "November 25, 2026"
    },
    {
        id: 11,
        title: "Hands-On Discovery in Modern Science Labs",
        category: "Education",
        description: "How laboratory experiments spark deeper curiosity in STEM classrooms.",
        content: "Observing real samples under a microscope and testing hypotheses firsthand turns abstract textbook concepts into memorable discoveries, helping students build critical thinking and analytical confidence.",
        image: "images/modern lab class.jpg",
        date: "November 27, 2026"
    },
    {
        id: 12,
        title: "The Power of Teamwork in Sports",
        category: "Sports",
        description: "How teamwork, discipline, and determination lead athletes to success.",
        content: "Great teams rely on trust, clear communication, and shared accountability. When individual strengths support a common goal, squads can overcome tough momentum shifts and perform at their best.",
        image: "images/sports.jpg",
        date: "November 29, 2026"
    },
    {
        id: 13,
        title: "Building Stamina and Pace on the Track",
        category: "Sports",
        description: "Why consistent pacing and recovery matter just as much as speed.",
        content: "Whether training for a local run or building general endurance, steady pacing and smart recovery sessions prevent injury and help runners maintain strong form through every lap.",
        image: "images/building stamina and pace on the track.jpg",
        date: "December 2, 2026"
    },
    {
        id: 14,
        title: "Precision and Endurance in Competitive Swimming",
        category: "Sports",
        description: "How breath control and stroke efficiency shave crucial fractions off race times.",
        content: "In the pool, every movement counts. Competitive swimmers focus on streamlined body position, rhythmic breathing, and disciplined interval training to balance explosive speed with full-race endurance.",
        image: "images/Michael-Phelps-American-Milorad-Cavic-final-Serbia-2008.jpg",
        date: "December 4, 2026"
    },
    {
        id: 15,
        title: "Movies Everyone Is Talking About",
        category: "Entertainment",
        description: "Discover popular movies, entertainment news, and stories worth watching.",
        content: "From character-driven dramas to bold visual storytelling, standout films this season are sparking conversations across audiences. Whether you watch in theaters or at home, compelling stories remain the heart of cinema.",
        image: "images/entertainment.jpg",
        date: "December 6, 2026"
    },
    {
        id: 16,
        title: "Behind the Scenes of Live Stage Production",
        category: "Entertainment",
        description: "How lighting design, sound, and crowd energy bring live shows to life.",
        content: "Live concerts and stage performances rely on careful timing between lighting cues, acoustics, and performers. Coordinated visuals transform an arena into a shared, unforgettable experience.",
        image: "images/stage lighting performance.jpg",
        date: "December 8, 2026"
    },
    {
        id: 17,
        title: "Inside Modern Filmmaking and On-Set Craft",
        category: "Entertainment",
        description: "A closer look at the camera work and crew collaboration behind big-screen stories.",
        content: "Every memorable scene is the result of close teamwork between directors, cinematographers, and camera operators. Framing, natural light, and lens choice shape how audiences feel each moment.",
        image: "images/inside modern filming.jpeg",
        date: "December 10, 2026"
    }
];

// DISPLAY + SEARCH + FILTER (HOME PAGE ONLY)
const articleGrid = document.getElementById("articleGrid");
const filterButtons = document.querySelectorAll(".filter");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

let selectedCategory = "All";

function displayArticles() {
    if (!articleGrid) return;

    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";

    const filteredArticles = articles.filter(article => {
        const matchesCategory =
            selectedCategory === "All" ||
            article.category === selectedCategory;

        const matchesSearch =
            !searchText ||
            article.title.toLowerCase().includes(searchText) ||
            article.category.toLowerCase().includes(searchText) ||
            article.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    articleGrid.innerHTML = "";

    if (filteredArticles.length === 0) {
        articleGrid.innerHTML = `
            <p class="no-results">
                No articles found. Try another search.
            </p>
        `;
        return;
    }

    filteredArticles.forEach(article => {
        const card = document.createElement("article");
        card.className = "article-card";
        card.style.cursor = "pointer";

        card.innerHTML = `
            <img src="${article.image}" alt="${article.title}">

            <div class="article-info">
                <span class="category">${article.category}</span>

                <h3>${article.title}</h3>

                <p>${article.description}</p>

                <div class="article-meta">
                    ${article.date} · 5 min read
                </div>
            </div>
        `;

        card.addEventListener("click", () => {
            window.location.href = `article.html?id=${article.id}`;
        });

        articleGrid.appendChild(card);
    });
}

if (articleGrid) {
    displayArticles();

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            selectedCategory = button.dataset.category;
            displayArticles();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", displayArticles);
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", displayArticles);
    }
}

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("show");
        menuBtn.textContent = navMenu.classList.contains("show") ? "✕" : "☰";
    });

    document.querySelectorAll(".nav a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show");
            menuBtn.textContent = "☰";
        });
    });
}

// DARK MODE TOGGLE
const themeBtn = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("magazineTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeBtn) themeBtn.textContent = "☀️";
}

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        themeBtn.textContent = isDark ? "☀️" : "🌙";
        localStorage.setItem("magazineTheme", isDark ? "dark" : "light");
    });
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const firstNameInput = document.getElementById("firstName");
const messageEl = document.getElementById("message");

if (contactForm && messageEl) {
    contactForm.addEventListener("submit", e => {
        e.preventDefault();
        const name = firstNameInput && firstNameInput.value.trim()
            ? firstNameInput.value.trim()
            : "there";
        messageEl.textContent = `Thanks, ${name}! Your message has been sent.`;
        contactForm.reset();
    });
}