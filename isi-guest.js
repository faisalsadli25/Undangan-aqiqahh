const params = new URLSearchParams(window.location.search);

const guest = params.get("tamu");

const guestName = document.getElementById("guestName");

if (guest) {
    guestName.textContent = guest ;
}