const form = document.getElementById('register');
const error = document.querySelector('.error');
form.addEventListener('submit', (m) => {
    m.preventDefault();
    error.innerHTML = '';
    const name = form.elements[0].value;
    const email = form.elements[1].value;
    const subject = form.elements[2].value;
    const message = form.elements[3].value;
    if (message.length < 20) {
        error.style.color = 'red';
        error.innerHTML = 'message 20 must';
        return;
    }
    alert("you have submit");
})