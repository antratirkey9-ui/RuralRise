// Light/Dark mode toggle
document.addEventListener('DOMContentLoaded', function() {
  const modeToggle = document.getElementById('mode-toggle');
  const root = document.documentElement;

  let currentTheme = localStorage.getItem('theme') || 'light';
  setTheme(currentTheme);

  modeToggle.addEventListener('click', () => {
    currentTheme = (currentTheme === 'light') ? 'dark' : 'light';
    setTheme(currentTheme);
    localStorage.setItem('theme', currentTheme);
  });

  function setTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      modeToggle.querySelector('.icon-sun').style.display = 'inline';
      modeToggle.querySelector('.icon-moon').style.display = 'none';
    } else {
      root.setAttribute('data-theme', 'light');
      modeToggle.querySelector('.icon-sun').style.display = 'none';
      modeToggle.querySelector('.icon-moon').style.display = 'inline';
    }
  }

  // Ripple animation on buttons
  function addRippleEffect(e) {
    const button = e.currentTarget;
    button.classList.remove('clicked');
    void button.offsetWidth; // reflow hack to reset animation
    button.classList.add('clicked');
    setTimeout(() => {
      button.classList.remove('clicked');
    }, 500);
  }
  const rippleBtns = document.querySelectorAll('.ripple');
  rippleBtns.forEach(btn => {
    btn.addEventListener('click', addRippleEffect);
  });
});