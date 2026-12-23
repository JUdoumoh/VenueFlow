document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("event-name").textContent = eventConfig.eventName;
    document.getElementById("max-attendees").textContent = eventConfig.maxAttendees;
    document.getElementById("registration-status").textContent = eventConfig.registrationStatus;
    document.getElementById("ticket-price").textContent = `$${eventConfig.ticketPrice}`;
});
