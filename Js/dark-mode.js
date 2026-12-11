const darkModeToggle = document.getElementById('dark-mode-toggle');

function applyDarkMode(enabled) {
  document.body.classList.toggle('dark-mode', enabled);
  if (darkModeToggle) {
    darkModeToggle.checked = enabled;
  }
  localStorage.setItem('darkMode', enabled);
}

// Restaurar a preferência salva ao carregar a página
applyDarkMode(localStorage.getItem('darkMode') === 'true');

// Ligar o interruptor da navbar ao modo escuro
if (darkModeToggle) {
  darkModeToggle.addEventListener('change', function () {
    applyDarkMode(this.checked);
  });
}
