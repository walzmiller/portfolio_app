var popoverTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="popover"]')
);
var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl);
});

var tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
);
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

document.querySelector('form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    if (email) {
        alert('Thank you for entering your email: ' + email + '\n\nYou have been entered to win a cookbook!');
        document.getElementById('email').value = '';
    }
});

document.querySelector('form .btn')?.addEventListener('click', function (e) {
    const email = document.getElementById('email').value;
    if (email) {
        alert('Thank you for entering your email: ' + email + '\n\nYou have been entered to win a cookbook!');
        document.getElementById('email').value = '';
    } else {
        alert('Please enter a valid email address.');
    }
});