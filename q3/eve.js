const events = [
    {
        name: "Music Festival",
        date: "2026-06-10",
        seats: 10
    },
    {
        name: "Sports Event",
        date: "2025-01-15",
        seats: 20
    },
    {
        name: "Coding Workshop",
        date: "2026-07-01",
        seats: 0
    }
];

const today = new Date();

events.forEach(event => {

    let eventDate = new Date(event.date);

    // if-else condition
    if (eventDate > today && event.seats > 0) {

        document.write(`Event: ${event.name}<br>`);
        document.write(`Date: ${event.date}<br>`);
        document.write(`Available Seats: ${event.seats}<br><br>`);

    } else {

        document.write(`${event.name} is hidden (Past or Full Event)<br><br>`);
    }
});

try {

    let selectedEvent = events[0];

    if (selectedEvent.seats <= 0) {
        throw new Error("No seats available");
    }

    selectedEvent.seats--;

    document.write(
        `Registration Successful for ${selectedEvent.name}<br>`
    );

    document.write(
        `Remaining Seats: ${selectedEvent.seats}`
    );

} catch (error) {

    document.write(`Error: ${error.message}`);
}