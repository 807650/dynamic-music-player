// Navigation Single Page Application View Controller
let navHome = document.getElementById('navHome');
let navAbout = document.getElementById('navAbout');
let homeView = document.getElementById('homeView');
let aboutView = document.getElementById('aboutView');

if (navHome && navAbout && homeView && aboutView) {
    // When Home is clicked
    navHome.addEventListener('click', () => {
        homeView.style.display = "grid";
        aboutView.style.display = "none";
        navHome.style.color = "#ffffff";
        navAbout.style.color = "#94a3b8";
    });

    // When About is clicked
    navAbout.addEventListener('click', () => {
        homeView.style.display = "none";
        aboutView.style.display = "block";
        navAbout.style.color = "#ffffff";
        navHome.style.color = "#94a3b8";
    });
}