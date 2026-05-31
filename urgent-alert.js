window.onload = function () {
    // JSON data (local, not fetched)
    const cases = [
      {
        "message": "URGENT: Your help is needed for the Tsunami Relief Fund",
        "link": "donations.html?cause=Tsunami%20Relief"
      },
      {
        "message": "CRISIS: Support families affected by the Earthquake",
        "link": "donations.html?cause=Earthquake%20Relief"
      },
      {
        "message": "EMERGENCY: Provide clean water to flood victims",
        "link": "donations.html?cause=Flood%20Relief"
      },
      {
        "message": "ACTION NEEDED: Help children displaced by wildfires",
        "link": "donations.html?cause=Wildfire%20Relief"
      }
    ];

    let currentIndex = 0;
    const messageEl = document.getElementById("alert-message");
    const linkEl = document.getElementById("alert-link");

    if (!messageEl || !linkEl) return; // stop if elements don’t exist

    // Function to show a case with fade in/out
    function showCase(index) {
      // Fade out
      messageEl.style.opacity = 0;

      setTimeout(() => {
        // Change text
        messageEl.textContent = cases[index].message;
        linkEl.href = cases[index].link;

        // Fade in
        messageEl.style.opacity = 1;
      }, 500); // wait for fade out before changing
    }

    // Initial style for fade effect
    messageEl.style.transition = "opacity 0.5s";

    // Show first case
    showCase(currentIndex);

    // Rotate every 6s
    setInterval(() => {
      currentIndex = (currentIndex + 1) % cases.length;
      showCase(currentIndex);
    }, 6000);
  };