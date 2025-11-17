function updateDateTime() {
  const now = new Date();

  // Format date (e.g. Monday, 3 November 2025)
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = now.toLocaleDateString('en-US', dateOptions);

  // Format time (e.g. 10:32:05 AM)
  const formattedTime = now.toLocaleTimeString('en-US', { hour12: true });

  // Update HTML elements
  document.getElementById('date').textContent = formattedDate;
  document.getElementById('time').textContent = formattedTime;
}

// Update every second
setInterval(updateDateTime, 1000);

// Initial call
updateDateTime();

const saleDate = new Date("2025-11-10T09:00:00"); // Set your sale start date/time here

  function updateCountdown() {
    const now = new Date();
    const diff = saleDate - now;

    if (diff <= 0) {
      document.getElementById("countdown").innerHTML = "<strong>🎉 The Sale is Live!</strong>";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, '0');
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
  updateCountdown(); // Initial call

document.getElementById("addToCartBtn").addEventListener("click", function() {
  window.location.href = "product.html";
});





