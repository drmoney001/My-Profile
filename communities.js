// GET PAGE ELEMENTS

const topSearch = document.getElementById("topSearch");
const communitySearch = document.getElementById("communitySearch");

const filterButtons = document.querySelectorAll(".filter-btn");
const communityCards = document.querySelectorAll(".community-card");

const myGrid = document.getElementById("myCommunityGrid");
const featuredGrid = document.getElementById("featuredCommunityGrid");

const myCount = document.getElementById("myCount");
const featuredCount = document.getElementById("featuredCount");

const noResults = document.getElementById("noResults");
const resetFilters = document.getElementById("resetFilters");

let selectedCategory = "all";
let searchText = "";

// SEARCH FUNCTION

function filterCommunities() {
    let visibleMyCommunities = 0;
    let visibleFeaturedCommunities = 0;

    communityCards.forEach(card => {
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

        if (shouldShow && myGrid.contains(card)) {
            visibleMyCommunities++;
        }

        if (shouldShow && featuredGrid.contains(card)) {
            visibleFeaturedCommunities++;
        }
    });

    myCount.textContent = `${visibleMyCommunities} communities`;
    featuredCount.textContent = `${visibleFeaturedCommunities} communities`;

    const totalVisible = visibleMyCommunities + visibleFeaturedCommunities;

    noResults.classList.toggle("show", totalVisible === 0);
}

// KEEP BOTH SEARCH BOXES CONNECTED

topSearch.addEventListener("input", function () {
    searchText = this.value.toLowerCase().trim();
    communitySearch.value = this.value;

    filterCommunities();
});

communitySearch.addEventListener("input", function () {
    searchText = this.value.toLowerCase().trim();
    topSearch.value = this.value;

    filterCommunities();
});

// CATEGORY FILTER BUTTONS

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        filterCommunities();
    });
});

// RESET SEARCH AND FILTERS

resetFilters.addEventListener("click", function () {

    searchText = "";
    selectedCategory = "all";

    topSearch.value = "";
    communitySearch.value = "";

    filterButtons.forEach(button => {
        button.classList.remove("active");

        if (button.dataset.category === "all") {
            button.classList.add("active");
        }
    });

    filterCommunities();
});

// MY COMMUNITIES DROPDOWN

const dropdown = document.querySelector(".dropdown");
const menuButton = document.getElementById("communityMenuBtn");

menuButton.addEventListener("click", function (event) {
    event.stopPropagation();
    dropdown.classList.toggle("open");
});

// CLOSE DROPDOWN WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {
    if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
    }
});

// CREATE COMMUNITY

const createCommunity = document.getElementById("createCommunity");
const createCommunityBottom = document.getElementById("createCommunityBottom");

function openCreateCommunity() {
    alert("Create Community\n\nThis feature will allow users to create their own communities on E-Space.");
    dropdown.classList.remove("open");
}

createCommunity.addEventListener("click", function (event) {
    event.preventDefault();
    openCreateCommunity();
});

createCommunityBottom.addEventListener("click", openCreateCommunity);

// MANAGE COMMUNITIES

document.getElementById("manageCommunity").addEventListener("click", function (event) {
    event.preventDefault();

    alert("Manage My Communities\n\nThis section will allow you to manage the communities you have created or joined.");

    dropdown.classList.remove("open");
});

// INITIAL DISPLAY

filterCommunities();