
  document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.booking-form');

    form.addEventListener('submit', function (e) {
      e.preventDefault(); // Prevent real form submission

      // Get form values
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const date = document.getElementById('date').value;
      const time = document.getElementById('time').value;
      const people = document.getElementById('people').value;

      // Simple validation
      if (!name || !phone || !date || !time || !people) {
        alert("Please fill in all fields.");
        return;
      }

      // You can send data to a server here using fetch() or similar if needed.

      // Confirmation message
      alert(`Thank you, ${name}! Your table for ${people} at ${time} on ${date} has been booked.`);

      // Reset form
      form.reset();
    });
  });
