// Grab the navbar element
const navbar = document.getElementById("navbar");

// Get the offset position of the navbar
const stickyOffset = navbar.offsetTop;

// Add the sticky class to the navbar when you reach its scroll position. 
// Remove "sticky" when you leave the scroll position
window.onscroll = function() {
    if (window.pageYOffset >= stickyOffset) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }
};