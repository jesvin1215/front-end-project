const bookingForm = document.getElementById('bookingForm');
const confirmationMessage = document.getElementById('confirmationMessage');
const dateInput = document.getElementById('date');
const timeSelect = document.getElementById('time');
const maxGuestsPerSlot = 10;

let bookings = {
  "2025-09-01": { "18:00": 5, "19:00": 7 },
  "2025-09-02": { "18:00": 3, "20:00": 10 }
};

const availableTimes = ["17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"];

dateInput.addEventListener('change', function() {
    const selectedDate = this.value;
    populateTimeSlots(selectedDate);
});

function populateTimeSlots(date) {
    timeSelect.innerHTML = '<option value="">Select a time</option>';
    const booked = bookings[date] || {};
    availableTimes.forEach(time => {
        const guestsBooked = booked[time] || 0;
        const remaining = maxGuestsPerSlot - guestsBooked;
        if (remaining > 0) {
            const option = document.createElement('option');
            option.value = time;
            option.textContent = `${time} (${remaining} seats available)`;
            timeSelect.appendChild(option);
        }
    });
}

bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = bookingForm.name.value;
    const email = bookingForm.email.value;
    const phone = bookingForm.phone.value;
    const date = bookingForm.date.value;
    const time = bookingForm.time.value;
    const guests = parseInt(bookingForm.guests.value);
    const requests = bookingForm.requests.value;

    if (!date || !time) {
        alert("Please select a valid date and time.");
        return;
    }

    const today = new Date();
    const selectedDate = new Date(date + "T00:00");

    if (selectedDate < today.setHours(0,0,0,0)) {
        alert("You cannot book in the past.");
        return;
    }

    const bookedGuests = (bookings[date] && bookings[date][time]) || 0;
    if (guests + bookedGuests > maxGuestsPerSlot) {
        alert(`Not enough seats available. Maximum ${maxGuestsPerSlot - bookedGuests} left.`);
        return;
    }

    if (!bookings[date]) bookings[date] = {};
    bookings[date][time] = bookedGuests + guests;

    confirmationMessage.textContent = `Thank you, ${name}! Your table for ${guests} is booked on ${date} at ${time}.`;
    confirmationMessage.classList.remove('hidden');

    bookingForm.reset();
    timeSelect.innerHTML = '<option value="">Select a time</option>';
});
