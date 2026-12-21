document.addEventListener('DOMContentLoaded', function() {
    const bouton = document.getElementById('menu-btn');
    const menu = document.getElementById('menu');

    bouton.addEventListener('click', function() {
        menu.classList.toggle('ouvert');
    });
});
