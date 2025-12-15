const menuIcon = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.menu-close-icon');
const nav = document.querySelector('.nav');
const body = document.querySelector('body');

if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (closeIcon) {
    closeIcon.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}


if (body) {
    body.addEventListener('click', (event) => {
        if (nav.classList.contains('active') && !nav.contains(event.target) && event.target !== menuIcon) {
            nav.classList.remove('active');
        }
    });
}
