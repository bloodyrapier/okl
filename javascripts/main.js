document.addEventListener('DOMContentLoaded', function() {
    const burgerBtn = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });

    const alertButtons = document.querySelectorAll('.btn.alert');

    alertButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault(); 
            alert('К сожалению, на мероприятие нет мест.');
        });
    });
});
