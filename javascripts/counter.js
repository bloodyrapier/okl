document.addEventListener('DOMContentLoaded', () => {
    const days = {
        'city-1': '25 дней',
        'city-2': '56 дней',
        'city-3': '40 дней'
    };
    const cities = document.querySelectorAll('.about_city');
    const dayscount = document.querySelector('.days-count');
    cities.forEach(city => {
        city.addEventListener('click', () => {
            const cityClass = Object.keys(days).find(className => city.classList.contains(className));
            if (cityClass && dayscount) {
                dayscount.textContent = days[cityClass];
            }
        });
    });
});
