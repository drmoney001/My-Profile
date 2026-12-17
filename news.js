// ===================================
// E-SPACE NEWS & UPDATES
// ===================================

// SEARCH ELEMENTS

const topSearch = document.getElementById("topSearch");
const newsSearch = document.getElementById("newsSearch");

const filterButtons = document.querySelectorAll(".filter-btn");
const newsCards = document.querySelectorAll(".news-card");

const noResults = document.getElementById("noResults");
const resetFilters = document.getElementById("resetFilters");

let selectedCategory = "all";
let searchText = "";

// ===================================
// ARTICLE INFORMATION
// ===================================

const articles = [
    {
        category: "Government",
        title: "Enugu's Development and the Future of Our Communities",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        date: "Sample prototype article",
        body: `
            <p>Enugu continues to be a place where communities, businesses and residents can work together to build a better future.</p>
            <p>Infrastructure, accessible public services and community participation are important parts of sustainable development. When residents are informed and involved, they can contribute ideas and help identify the needs of their neighbourhoods.</p>
            <p>This sample article demonstrates how E-Space can publish longer government and development updates for residents to read.</p>
            <p><strong>Note:</strong> This is demonstration content, not an official government announcement.</p>
        `
    },
    {
        category: "Education",
        title: "Creating More Opportunities for Students in Enugu",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85",
        date: "Sample prototype article",
        body: `
            <p>Education gives young people the opportunity to develop their talents, build confidence and prepare for the future.</p>
            <p>Students benefit from access to learning resources, mentorship, career guidance and opportunities to connect with others who share their interests.</p>
            <p>E-Space can serve as a place where students discover educational information, share opportunities and stay connected to their communities.</p>
            <p><strong>Note:</strong> This is demonstration content, not an official education announcement.</p>
        `
    },
    {
        category: "Business",
        title: "Supporting Small Businesses Across Enugu State",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85",
        date: "Sample prototype article",
        body: `
            <p>Small businesses play an important role in creating jobs, providing services and supporting local economic activity.</p>
            <p>When residents discover and support businesses in their communities, they help local entrepreneurs reach more customers and grow their ideas.</p>
            <p>E-Space Local Business Spotlight is designed to help residents discover shops and services within Enugu State.</p>
            <p><strong>Note:</strong> This is demonstration content, not an official business announcement.</p>
        `
    },
    {
        category: "Community",
        title: "Building Cleaner and Healthier Neighbourhoods",
        image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1000&q=85",
        date: "Sample prototype article",
        body: `
            <p>A clean environment is an important part of a healthy and welcoming community.</p>
            <p>Residents can contribute by disposing of waste properly, keeping drainage areas clear and participating in neighbourhood clean-up activities.</p>
            <p>Community groups can also use E-Space to share environmental awareness messages and encourage residents to take part in local initiatives.</p>
            <p><strong>Note:</strong> This is demonstration content.</p>
        `
    },
    {
        category: "Health",
        title: "Why Health Awareness Matters in Every Community",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
        date: "Sample prototype article",
        body: `
            <p>Health awareness helps people make informed decisions about their wellbeing and understand when to seek professional medical attention.</p>
            <p>Communities can encourage healthy habits by sharing reliable information, supporting health education and promoting access to appropriate healthcare services.</p>
            <p>E-Space can help make important public health information easier for residents to discover.</p>
            <p><strong>Note:</strong> This is demonstration content, not medical advice or an official health announcement.</p>
        `
    },
    {
        category: "Security",
        title: "Community Awareness and Neighbourhood Safety",
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85",
        date: "Sample prototype article",
        body: `
            <p>Safe neighbourhoods are supported by awareness, communication and cooperation among residents.</p>
            <p>Residents can help by reporting suspicious activity through appropriate official channels, keeping emergency contacts accessible and sharing verified safety information.</p>
            <p>Community platforms can help circulate useful notices while encouraging responsible communication.</p>
            <p><strong>Note:</strong> This is demonstration content, not an official security advisory.</p>
        `
    },
    {
        category: "Sports",
        title: "Encouraging Young Talent Through Sports",
        image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1000&q=85",
        date: "Sample prototype article",
        body: `
            <p>Sports can bring people together, encourage teamwork and give young people opportunities to develop their abilities.</p>
            <p>Local competitions, sporting clubs and community activities can help young athletes gain experience and build confidence.</p>
            <p>E-Space can provide a platform for sharing sports updates, discovering events and connecting sports enthusiasts across Enugu.</p>
            <p><strong>Note:</strong> This is demonstration content.</p>
        `
    },
    {
        category: "Business",
        title: "Why Buying Local Can Strengthen Enugu's Economy",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85",
        date: "Sample prototype article",
        body: `
            <p>Choosing local products and services can help small businesses build customer relationships and grow.</p>
            <p>Local entrepreneurs provide goods and services that residents use every day. Supporting them can help strengthen business activity within neighbourhoods.</p>
            <p>Through E-Space, residents can discover local shops, explore products and learn more about businesses operating around them.</p>
            <p><strong>Note:</strong> This is demonstration content.</p>
        `
    }
];

// ===================================
// SEARCH AND CATEGORY FILTERS
// ===================================

function filterNews() {
    let visibleTop = 0;
    let visibleLatest = 0;

    newsCards.forEach(card => {
        const category = card.dataset.category;
        const searchData = card.dataset.search.toLowerCase();
        const title = card.querySelector("h3").textContent.toLowerCase();

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const matchesSearch =
            searchText === "" ||
            searchData.includes(searchText) ||
            title.includes(searchText);

        const shouldShow = matchesCategory && matchesSearch;

        card.classList.toggle("hidden", !shouldShow);

        if (shouldShow && card.classList.contains("top-story")) {
            visibleTop++;
        }

        if (shouldShow && card.classList.contains("latest-news-card")) {
            visibleLatest++;
        }
    });

    document.getElementById("topCount").textContent =
        `${visibleTop} stories`;

    document.getElementById("latestCount").textContent =
        `${visibleLatest} updates`;

    const totalVisible = visibleTop + visibleLatest;

    noResults.classList.toggle("show", totalVisible === 0);
}

// ===================================
// CONNECT BOTH SEARCH BOXES
// ===================================

topSearch.addEventListener("input", function () {
    searchText = this.value.toLowerCase().trim();
    newsSearch.value = this.value;
    filterNews();
});

newsSearch.addEventListener("input", function () {
    searchText = this.value.toLowerCase().trim();
    topSearch.value = this.value;
    filterNews();
});

// ===================================
// CATEGORY FILTER BUTTONS
// ===================================

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        filterNews();
    });
});

// ===================================
// RESET FILTERS
// ===================================

resetFilters.addEventListener("click", function () {
    searchText = "";
    selectedCategory = "all";

    topSearch.value = "";
    newsSearch.value = "";

    filterButtons.forEach(button => {
        button.classList.remove("active");

        if (button.dataset.category === "all") {
            button.classList.add("active");
        }
    });

    filterNews();
});

// ===================================
// OPEN FULL ARTICLE
// ===================================

const articleOverlay = document.getElementById("articleOverlay");
const articleImage = document.getElementById("articleImage");
const articleCategory = document.getElementById("articleCategory");
const articleTitle = document.getElementById("articleTitle");
const articleDate = document.getElementById("articleDate");
const articleBody = document.getElementById("articleBody");
const saveArticleButton = document.getElementById("saveArticle");

let currentArticle = null;

document.querySelectorAll("[data-article]").forEach(button => {
    button.addEventListener("click", function () {
        const articleIndex = Number(this.dataset.article);
        openArticle(articleIndex);
    });
});

function openArticle(index) {
    const article = articles[index];

    if (!article) return;

    currentArticle = index;

    articleImage.src = article.image;
    articleImage.alt = article.title;
    articleCategory.textContent = article.category;
    articleTitle.textContent = article.title;
    articleDate.textContent = article.date;
    articleBody.innerHTML = article.body;

    updateSaveButton();

    articleOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

// CLOSE ARTICLE

function closeArticle() {
    articleOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("closeArticle").addEventListener("click", closeArticle);

articleOverlay.addEventListener("click", function (event) {
    if (event.target === articleOverlay) {
        closeArticle();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeArticle();
        dropdown.classList.remove("open");
    }
});

// ===================================
// SAVE ARTICLES
// ===================================

function getSavedArticles() {
    return JSON.parse(localStorage.getItem("espaceSavedNews") || "[]");
}

function updateSaveButton() {
    const saved = getSavedArticles();
    const isSaved = saved.includes(currentArticle);

    saveArticleButton.textContent = isSaved
        ? "✓ Article Saved"
        : "♡ Save Article";

    saveArticleButton.classList.toggle("saved", isSaved);
}

saveArticleButton.addEventListener("click", function () {
    if (currentArticle === null) return;

    let saved = getSavedArticles();

    if (saved.includes(currentArticle)) {
        saved = saved.filter(index => index !== currentArticle);
    } else {
        saved.push(currentArticle);
    }

    localStorage.setItem("espaceSavedNews", JSON.stringify(saved));

    updateSaveButton();
});

// ===================================
// NEWS CENTRE DROPDOWN
// ===================================

const dropdown = document.querySelector(".dropdown");
const menuButton = document.getElementById("newsMenuBtn");

menuButton.addEventListener("click", function (event) {
    event.stopPropagation();
    dropdown.classList.toggle("open");
});

document.addEventListener("click", function (event) {
    if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
    }
});

// ===================================
// SUBMIT NEWS
// ===================================

document.getElementById("submitNews").addEventListener("click", function (event) {
    event.preventDefault();

    alert(
        "Submit News\n\n" +
        "This section will allow authorised users to submit news, " +
        "announcements and community updates for review."
    );

    dropdown.classList.remove("open");
});

// ===================================
// VIEW SAVED ARTICLES
// ===================================

document.getElementById("savedNews").addEventListener("click", function (event) {
    event.preventDefault();

    const saved = getSavedArticles();

    dropdown.classList.remove("open");

    if (saved.length === 0) {
        alert("You have not saved any articles yet.");
        return;
    }

    const savedTitles = saved
        .map(index => articles[index]?.title)
        .filter(Boolean);

    alert("YOUR SAVED ARTICLES\n\n" + savedTitles.join("\n\n"));
});

// ===================================
// INITIAL DISPLAY
// ===================================

filterNews();