const targetDate = new Date("August 29, 2026 10:00:00").getTime();

function countdown(){
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const second = Math.floor(
        (distance % (1000 * 60)) / 
        1000
    );

document.getElementById("days").textContent = days;
document.getElementById("hours").textContent = hours;
document.getElementById ("minutes").textContent = minutes;
document.getElementById ("second").textContent = second;
};

countdown()

setInterval(countdown,1000);

const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    })

})

sections.forEach((section) => {
    section.classList.add('fade-up');
    observer.observe(section);
});



