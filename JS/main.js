const hamburger = document.querySelector('.hamburger')
const navs = document.querySelector('.navs')

hamburger.addEventListener("click", () => {
    navs.classList.toggle("active");
});


