// ==================================
// E-SPACE BUSINESS PAGE
// ==================================


// 1. GET HTML ELEMENTS

const shopCards = document.querySelectorAll(".shop-card");

const filterButtons = document.querySelectorAll(".filter");

const headerSearch = document.getElementById("headerSearch");

const shopSearch = document.getElementById("shopSearch");

const noShops = document.getElementById("noShops");

const resetSearch = document.getElementById("resetSearch");


// ==================================
// 2. SEARCH AND CATEGORY FILTERS
// ==================================

let selectedCategory = "all";


function filterShops() {

    const searchText = shopSearch.value.toLowerCase().trim();

    let visibleCount = 0;

    shopCards.forEach(card => {

        const category = card.dataset.category;

        const searchData = card.dataset.search.toLowerCase();

        const shopName = card.querySelector("h3").textContent.toLowerCase();

        const description = card.querySelector(".shop-info > p").textContent.toLowerCase();


        const matchesCategory =
            selectedCategory === "all" || category === selectedCategory;


        const matchesSearch =
            searchData.includes(searchText) ||
            shopName.includes(searchText) ||
            description.includes(searchText);


        if (matchesCategory && matchesSearch) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    noShops.style.display = visibleCount === 0 ? "block" : "none";

}


// HEADER SEARCH

headerSearch.addEventListener("input", function() {

    shopSearch.value = this.value;

    filterShops();

});


// SECOND SEARCH

shopSearch.addEventListener("input", function() {

    headerSearch.value = this.value;

    filterShops();

});


// CATEGORY BUTTONS

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(item => {

            item.classList.remove("active");

        });

        this.classList.add("active");

        selectedCategory = this.dataset.filter;

        filterShops();

    });

});


// RESET SEARCH

function resetBusinessSearch() {

    headerSearch.value = "";

    shopSearch.value = "";

    selectedCategory = "all";


    filterButtons.forEach(button => {

        button.classList.remove("active");

        if (button.dataset.filter === "all") {

            button.classList.add("active");

        }

    });


    filterShops();

}


resetSearch.addEventListener("click", resetBusinessSearch);


// ==================================
// 3. MY SHOP DROPDOWN
// ==================================

const shopMenuButton = document.getElementById("shopMenuButton");

const shopDropdown = document.getElementById("shopDropdown");

const openShopOption = document.getElementById("openShopOption");

const closeShopOption = document.getElementById("closeShopOption");


// OPEN AND CLOSE DROPDOWN

shopMenuButton.addEventListener("click", function(event) {

    event.stopPropagation();

    const isOpen = shopDropdown.classList.toggle("show");

    shopMenuButton.classList.toggle("active", isOpen);

    shopMenuButton.setAttribute("aria-expanded", isOpen);

});


// CLOSE DROPDOWN WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    if (!event.target.closest(".my-shop-dropdown")) {

        shopDropdown.classList.remove("show");

        shopMenuButton.classList.remove("active");

        shopMenuButton.setAttribute("aria-expanded", "false");

    }

});


// OPEN A SHOP

openShopOption.addEventListener("click", function() {

    window.location.href = "open-shop.html";

});


// CLOSE MY SHOP

closeShopOption.addEventListener("click", function() {

    alert("Your shop has been closed in this demonstration.");

    shopDropdown.classList.remove("show");

    shopMenuButton.classList.remove("active");

    shopMenuButton.setAttribute("aria-expanded", "false");

});