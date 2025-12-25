const companyBtn = document.querySelector('.info-btn');
const companyPopup = document.getElementById('companyPopup');
const closeCompany = document.getElementById('closeCompany');

companyBtn.addEventListener('click', () => {
    companyPopup.style.display = 'flex';
});

closeCompany.addEventListener('click', () => {
    companyPopup.style.display = 'none';
});


const loginBtn = document.getElementById('loginBtn');
const registerPopup = document.getElementById('registerPopup');
const closeRegister = document.getElementById('closeRegister');

loginBtn.addEventListener('click', () => {
    registerPopup.style.display = 'flex';
});

closeRegister.addEventListener('click', () => {
    registerPopup.style.display = 'none';
});


const registerBtn = document.querySelector('.submit-btn');
const successNotification = document.getElementById('successNotification');
const credentialPopup = document.getElementById('credentialPopup');
const closeCredential = document.getElementById('closeCredential');

const emailField = document.querySelector('input[type="email"]');
const passwordField = document.querySelector('input[type="password"]');
const credEmail = document.getElementById('credEmail');
const credPassword = document.getElementById('credPassword');

registerBtn.addEventListener('click', () => {
    // Show success notification
    successNotification.style.display = 'block';

    setTimeout(() => {
        successNotification.style.display = 'none';
    }, 2000);

    // Show credential popup
    credEmail.textContent = emailField.value;
    credPassword.textContent = passwordField.value;

    registerPopup.style.display = 'none';
    credentialPopup.style.display = 'flex';
});

closeCredential.addEventListener('click', () => {
    credentialPopup.style.display = 'none';
});


const loginPopup = document.getElementById('loginPopup');
const closeLogin = document.getElementById('closeLogin');
const loginSubmit = document.getElementById('loginSubmit');

closeCredential.addEventListener('click', () => {
    credentialPopup.style.display = 'none';
    loginPopup.style.display = 'flex';
});

closeLogin.addEventListener('click', () => {
    loginPopup.style.display = 'none';
});

loginSubmit.addEventListener('click', () => {
    alert('Login successful! Redirecting to dashboard...');
});


loginSubmit.addEventListener('click', () => {
    window.location.href = "dashboard.html";
});

