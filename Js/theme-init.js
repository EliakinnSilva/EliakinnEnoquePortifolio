// Aplicar o modo escuro salvo antes de desenhar o resto da página
if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark-mode');
}
