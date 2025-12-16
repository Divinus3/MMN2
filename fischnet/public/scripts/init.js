//Global Variables

//cached logged in user
let user;
let isLoggedIn = false;
//content offset for loading new content, initial state 4, since 3 content elements are loaded on page load.
let offset = 4;

//current content, used for loading / assigning related elements 
let currentContentID = 0;

//load 3 extra content elements on start, if the browser window is too small to be scrolled
window.onload = function() {
    if(window.innerHeight >= document.body.offsetHeight){
        loadNewContent().then()
    }
};

//load more content on scroll
window.onscroll = function () {
    if ((window.innerHeight + Math.round(window.scrollY)) === document.body.offsetHeight) {
        loadNewContent().then()
    }
};

//fetch comments for first 3 elements, which are preloaded
window.addEventListener('load', function() {
    let img0 = document.getElementById("modalComments1")
    let img1 = document.getElementById("modalComments2")
    let img2 = document.getElementById("modalComments3")

    fetchComments("1").then(value => {img0.appendChild(value)})
    fetchComments("2").then(value => {img1.appendChild(value)})
    fetchComments("3").then(value => {img2.appendChild(value)})
})