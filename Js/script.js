const wrapper1 = document.querySelector(".wrapper1");
const carousel1 = document.querySelector(".carousel1");
const arrowBtns = document.querySelectorAll(".wrapper1 i");
const firstCardWidth = carousel1.querySelector(".card1").offsetWidth;
const carouselChildrens = [...carousel1.children];

let isDragging = false, startX, startScrollLeft, timeOutId;

// Get the number of cards that can fit in the carousel at once
let cardPerView = Math.round(carousel1.offsetWidth / firstCardWidth);

// Insert copies of th last few cards th beginning of carousel for infinite scrolling
carouselChildrens.slice(-cardPerView).reverse().forEach(card1 => {
    carousel1.insertAdjacentHTML("afterbegin", card1.outerHTML);
});

// Insert copies of th first few cards to end of carousel for infinite scrolling
carouselChildrens.slice(0, cardPerView).reverse().forEach(card1 => {
    carousel1.insertAdjacentHTML("beforeend", card1.outerHTML);
});

// Add event listeners for the arrow buttons to scroll the carousel left and rignt
arrowBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        carousel1.scrollLeft += btn.id === "left" ? -firstCardWidth : firstCardWidth;
    });
});

const dragStart = (e) => {
    isDragging = true;
    carousel1.classList.add("dragging");
    //Records the initial cursor and scroll position of the carousel
    startX = e.pageX;
    startScrollLeft = carousel1.scrollLeft;
}

const dragging = (e) => {
    if(!isDragging) return; // if isDragging is false return from here
    // Updates the scroll posotoin of the carousel based on the cursor movement
    carousel1.scrollLeft = startScrollLeft - (e.pageX - startX);
}

const dragStop = () => {
    isDragging = false;
    carousel1.classList.remove("dragging");
}

const autoPlay = () => {
    if(window.innerWidth < 800) return; // Return if window is smaller than 800
    // Autoplay the carousel after every 2500ms
    timeOutId = setTimeout(() => carousel1.scrollLeft += firstCardWidth, 2500);
}
autoPlay();

const infiniteScroll = () => {
    // If the carousel is at the beginning, scroll to the end
    if(carousel1.scrollLeft === 0){
        carousel1.classList.add("no-transition");
        carousel1.scrollLeft = carousel1.scrollWidth - (2 * carousel1.offsetWidth);
        carousel1.classList.remove("no-transition");
    }
    // if the carousel is at the end, scroll to the beginning
    else if(Math.ceil(carousel1.scrollLeft) === carousel1.scrollWidth - carousel1.offsetWidth){
        carousel1.classList.add("no-transition");
        carousel1.scrollLeft = carousel1.offsetWidth;
        carousel1.classList.remove("no-transition");
    }

    // Clear existing timeout & start autoplay if mouse is not hovering over carousel
    clearTimeout(timeOutId);
    if(!wrapper1.matched(":hover")) autoPlay();
}

carousel1.addEventListener("mousedown", dragStart);
carousel1.addEventListener("mousemove", dragging);
document.addEventListener("mouseup", dragStop);
carousel1.addEventListener("scroll", infiniteScroll);
wrapper1.addEventListener("mouseenter", () => clearTimeout(timeOutId));
wrapper1.addEventListener("mouseleave", autoPlay);