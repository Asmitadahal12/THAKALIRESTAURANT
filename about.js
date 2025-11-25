// Display a time-based greeting
const greeting = document.getElementById('greeting');
const hour = new Date().getHours();

let message;
if (hour < 12) {
  message = "Good morning! Discover our story over a cup of chiya.";
} else if (hour < 18) {
  message = "Good afternoon! Learn more about the flavors we serve.";
} else {
  message = "Good evening! Get to know Thakali Delights.";
}

greeting.textContent = message;
