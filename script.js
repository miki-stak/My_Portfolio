
// MOBILE NAVIGATION

const menuButton = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("is-open");

        const menuIsOpen = navigation.classList.contains("is-open");

        menuButton.setAttribute("aria-expanded", String(menuIsOpen));

        if (menuIsOpen) {
            menuButton.textContent = "×";
            menuButton.setAttribute("aria-label", "Close navigation menu");
        } else {
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-label", "Open navigation menu");
        }

    });

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("is-open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-label", "Open navigation menu");

        });

    });

}


const themeButton = document.querySelector("[data-theme-toggle]");

function changeTheme(theme) {

    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }

    if (themeButton) {

        themeButton.textContent = theme === "dark" ? "☀" : "☾";

        themeButton.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
        );

        themeButton.setAttribute("aria-pressed", String(theme === "dark"));
    }
}


let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("theme") || "light";
} catch (error) {
    savedTheme = "light";
}

if (savedTheme !== "dark") {
    savedTheme = "light";
}

changeTheme(savedTheme);


if (themeButton) {

    themeButton.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        changeTheme(newTheme);

        try {
            localStorage.setItem("theme", newTheme);
        } catch (error) {
            
        }

    });

}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(function (filterButton) {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach(function (card) {

            const categories = card.dataset.category.split(" ");

            if (
                selectedCategory === "all" ||
                categories.includes(selectedCategory)
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});
