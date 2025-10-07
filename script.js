// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Get DOM elements
  const greetBtn = document.getElementById("greet-btn123");
  const colorBtn = document.getElementById("color-btn");
  const greeting = document.getElementById("greeting");
  const mainTitle = document.getElementById("main-title");
  const body = document.body;

  // Array of different greetings
  const greetings = [
    "Hello there! 👋",
    "Welcome to the web! 🌐",
    "Nice to meet you! 😊",
    "Hope you're having a great day! ☀️",
    "Thanks for visiting! 🎉",
    "Hello World from JavaScript! 🚀",
  ];

  let currentGreetingIndex = 0;
  let isColorChanging = false;

  // Greeting button functionality
  greetBtn.addEventListener("click", function () {
    // Add fade-in animation
    greeting.classList.add("fade-in");

    // Change greeting text
    greeting.textContent = greetings[currentGreetingIndex];

    // Move to next greeting
    currentGreetingIndex = (currentGreetingIndex + 1) % greetings.length;

    // Remove animation class after animation completes
    setTimeout(() => {
      greeting.classList.remove("fade-in");
    }, 500);

    // Add a little bounce to the button
    this.style.transform = "scale(0.95)";
    setTimeout(() => {
      this.style.transform = "";
    }, 150);
  });

  // Color change button functionality
  colorBtn.addEventListener("click", function () {
    if (!isColorChanging) {
      // Start color changing animation
      body.classList.add("color-change");
      isColorChanging = true;

      // Update button text
      this.textContent = "Stop Colors";
      this.classList.add("secondary");

      // Stop after 10 seconds
      setTimeout(() => {
        stopColorChange();
      }, 10000);
    } else {
      stopColorChange();
    }
  });

  // Function to stop color changing
  function stopColorChange() {
    body.classList.remove("color-change");
    isColorChanging = false;
    colorBtn.textContent = "Change Colors";
    colorBtn.classList.remove("secondary");
  }

  // Add hover effect to title
  mainTitle.addEventListener("mouseenter", function () {
    this.style.textShadow =
      "2px 2px 8px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 255, 255, 0.3)";
  });

  mainTitle.addEventListener("mouseleave", function () {
    this.style.textShadow = "2px 2px 4px rgba(0, 0, 0, 0.3)";
  });

  // Add click counter functionality
  let clickCount = 0;
  const originalGreeting = greeting.textContent;

  greetBtn.addEventListener("click", function () {
    clickCount++;

    // Show special message after 5 clicks
    if (clickCount === 5) {
      setTimeout(() => {
        greeting.textContent = "Wow! You're really clicking! 🎯";
        greeting.style.color = "#ff6b6b";
        greeting.style.fontWeight = "bold";
      }, 500);
    }

    // Reset after 10 clicks
    if (clickCount === 10) {
      setTimeout(() => {
        greeting.textContent = originalGreeting;
        greeting.style.color = "";
        greeting.style.fontWeight = "";
        clickCount = 0;
      }, 2000);
    }
  });

  // Add keyboard support
  document.addEventListener("keydown", function (event) {
    // Press 'H' for hello
    if (event.key.toLowerCase() === "h") {
      greetBtn.click();
    }

    // Press 'C' for color change
    if (event.key.toLowerCase() === "c") {
      colorBtn.click();
    }

    // Press 'Escape' to stop color change
    if (event.key === "Escape" && isColorChanging) {
      stopColorChange();
    }
  });

  // Add some console fun
  console.log("🚀 Hello World Project Loaded!");
  console.log('💡 Try pressing "H" for hello or "C" for colors!');
  console.log("🎯 Click the hello button 5 times for a surprise!");

  // Show welcome message after a short delay
  setTimeout(() => {
    console.log("✨ Welcome to the Hello World project!");
  }, 1000);
});
