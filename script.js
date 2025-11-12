// ------------------------------
// 🌙 Portfolio Script — Srikanth Chowdary
// ------------------------------

// Typing Effect for Hero Section
document.addEventListener("DOMContentLoaded", () => {
    const typingText = document.getElementById("typing");
    const fullText = typingText.textContent;
    typingText.textContent = "";
    let index = 0;
  
    function type() {
      if (index < fullText.length) {
        typingText.textContent += fullText.charAt(index);
        index++;
        setTimeout(type, 50); // typing speed (ms)
      }
    }
  
    type();
  });
  
  // ------------------------------
  // 🌞 Dark / Light Theme Toggle
  // ------------------------------
  const themeToggle = document.getElementById("theme-toggle");
  let darkMode = true;
  
  function setLightTheme() {
    document.documentElement.style.setProperty("--bg", "#f6f9fb");
    document.documentElement.style.setProperty("--text", "#091827");
    document.documentElement.style.setProperty("--card", "rgba(0,0,0,0.05)");
    document.documentElement.style.setProperty("--border", "rgba(0,0,0,0.1)");
    document.body.style.background = "linear-gradient(180deg,#f6f9fb 0%, #e8f3ff 100%)";
    themeToggle.textContent = "🌙";
  }
  
  function setDarkTheme() {
    document.documentElement.style.setProperty("--bg", "#0f1724");
    document.documentElement.style.setProperty("--text", "#e6eef6");
    document.documentElement.style.setProperty("--card", "rgba(255,255,255,0.05)");
    document.documentElement.style.setProperty("--border", "rgba(255,255,255,0.08)");
    document.body.style.background = "linear-gradient(180deg,#071028 0%, #07192d 100%)";
    themeToggle.textContent = "☀";
  }
  
  themeToggle.addEventListener("click", () => {
    darkMode = !darkMode;
    if (darkMode) {
      setDarkTheme();
    } else {
      setLightTheme();
    }
  });