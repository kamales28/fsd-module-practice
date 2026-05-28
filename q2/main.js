const eventName = "Community Meetup";
const eventDate = "28 May 2026";
let availableSeats = 50;
document.write(`Event Name: ${eventName}<br>`);
document.write(`Event Date: ${eventDate}<br>`);
document.write(`Available Seats: ${availableSeats}<br>`);
availableSeats--;
document.write(`Seats after registration: ${availableSeats}`);