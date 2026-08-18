const params = new URLSearchParams(window.location.search);

const guest = params.get("tamu");

const guestName = document.getElementById("guestName");

if (guestName && guest) {
    guestName.textContent = guest;
}


const bukaUndangan = document.getElementById("bukaUndangan");

if (bukaUndangan) {

    bukaUndangan.addEventListener("click", function(event) {

        event.preventDefault();

        const transition = document.querySelector(".page-transition");

        if (transition) {
            transition.classList.add("active");
        }

        setTimeout(function() {

            window.location =
                "isi.html?tamu=" + encodeURIComponent(guest);

        }, 600);

    });

}


window.addEventListener("pageshow", function() {

    const transition = document.querySelector(".page-transition");

    if (transition) {
        transition.classList.remove("active");
    }

});