const ham = document.getElementById('hamburger');
const panel = document.getElementById('mobile-menu');
const backdrop = document.getElementById('backdrop');

const openMenu = () => {
  ham.setAttribute('aria-expanded', 'true');
  panel.classList.add('open');
  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
};

const closeMenu = () => {
  ham.setAttribute('aria-expanded', 'false');
  panel.classList.remove('open');
  backdrop.classList.remove('show');
  document.body.style.overflow = '';
};

ham.addEventListener('click', () => {
  const expanded = ham.getAttribute('aria-expanded') === 'true';
  expanded ? closeMenu() : openMenu();
});

backdrop.addEventListener('click', closeMenu);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && ham.getAttribute('aria-expanded') === 'true') {
    closeMenu();
  }
});

panel.addEventListener('click', (e) => {
  if (e.target.matches('a')) closeMenu();
});



  const texts = ["I'M Vijay","An Artist", "A Web Developer"]; // Add more if needed
  const speed = 100; // Typing speed
  const pause = 800; // Pause before switching
  let i = 0; // Text index
  let j = 0; // Char index
  let isDeleting = false;

  function typeLoop() {
    const currentText = texts[i];
    const displayText = currentText.substring(0, j);
    document.getElementById("introText").textContent = displayText;

    if (!isDeleting && j < currentText.length) {
      j++;
      setTimeout(typeLoop, speed);
    } else if (!isDeleting && j === currentText.length) {
      setTimeout(() => {
        isDeleting = true;
        typeLoop();
      }, pause);
    } else if (isDeleting && j > 0) {
      j--;
      setTimeout(typeLoop, speed / 2);
    } else if (isDeleting && j === 0) {
      isDeleting = false;
      i = (i + 1) % texts.length;
      setTimeout(typeLoop, 400);
    }
  }

  window.onload = typeLoop;
  
//footer quotess
  const quotes = [
    "Painting with pixels, coding with colors.",
    "When logic meets imagination, art is born.",
    "Lines of code, strokes of art.",
    "Syntax and shades — my dual canvas.",
    "Code is my rhythm, art is my melody.",
    "Debugging by day, sketching by night.",
    "Every pixel tells a story, every line builds a world.",
    "Canvas + Console = My playground.",
    "Merging the soul of an artist with the mind of a coder.",
    "Art breathes, code speaks."
  ];

  let currentQuote = 0;
  const quoteText = document.getElementById("quote-text");

  function showQuote() {
    quoteText.style.opacity = 0; // fade out
    setTimeout(() => {
      quoteText.textContent = quotes[currentQuote];
      quoteText.style.opacity = 1; // fade in
    }, 600); // match CSS transition time

    currentQuote = (currentQuote + 1) % quotes.length;
  }

  // Initial load
  showQuote();
  // Rotate every 5 seconds
  setInterval(showQuote, 5000);


// Active link based on current page
const currentLocation = location.pathname.split("/").pop() || "index.html";
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
  let href = link.getAttribute("href").replace("./", ""); // normalize ./index.html

  if (href === currentLocation) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

