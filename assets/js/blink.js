function toggleBlink() {
  const blinkElement = document.getElementById('blink');
  blinkElement.classList.toggle('blink');
}

// Call toggleBlink every 1.5 seconds (adjust as needed)
setInterval(toggleBlink, 900);
