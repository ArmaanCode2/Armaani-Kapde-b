// scroll to top functionality
let scrollBtn = document.getElementById("scrollBtn");

window.addEventListener('scroll',()=>{
    if(window.pageYOffset > 100){
        scrollBtn.classList.add('visible');
    }else{
        scrollBtn.classList.remove('visible');
    }
})

scrollBtn.onclick = ()=>{
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

//--------------------------------------------------------------------------------------------------------

// image slider
const slider = document.querySelector('.slider');
const slides = slider.querySelectorAll('.slide');
const nav = slider.querySelector('.arrowNav');
const prevBtn = nav.querySelector('.prev');
const nextBtn = nav.querySelector('.next');
const indicators = slider.querySelectorAll('.indicator');
let currentIndex = 0;
let intervalId;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
}

function nextSlide() {
    currentIndex++;
    if (currentIndex >= slides.length) {
        currentIndex = 0
    }
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }
    showSlide(currentIndex);
}

function startSlider() {
    intervalId = setInterval(nextSlide, 2000); // Change slide every 5 seconds (adjust as needed)
}

function stopSlider() {
    clearInterval(intervalId);
}

nextBtn.addEventListener('click', () => {
nextSlide();
stopSlider();
setTimeout(startSlider,4000);
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    stopSlider();
    setTimeout(startSlider,4000);
});

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentIndex = index;
        showSlide(currentIndex);
        stopSlider();
        setTimeout(startSlider,4000);
    });
});

showSlide(currentIndex);
startSlider();


//--------------------------------------------------------------------------------------------------------

//putting href on all images
const elems = document.querySelectorAll(".recommendCards img").forEach((elem =>{
    elem.onclick = (e) => {
        let pSource = e.target.attributes[0].value;
        let pName = pSource.substring(13);
        let indexOf = pName.lastIndexOf(".jpg");
        let fullName = pName.slice(0, indexOf);
        window.location.href = `/product_page?${fullName}`;
    };
}))