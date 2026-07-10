// Dynamic Date Time System
function updateDateTime() {
    const dateTimeElement = document.getElementById('datetime-display');
    if (dateTimeElement) {
        const now = new Date();
        dateTimeElement.textContent = now.toLocaleString();
    }
}
setInterval(updateDateTime, 1000);
window.onload = updateDateTime;

// Dynamic Form Confirmation Popups
function handleFormSubmit(event) {
    event.preventDefault();
    alert("Apnar requestti sofolvabe gronhon kora hoyeche! (Submission Successful)");
    event.target.reset();
}