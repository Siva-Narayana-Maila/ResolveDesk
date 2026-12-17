(function () {
  'use strict';

  var form = document.getElementById('loginForm');
  var email = document.getElementById('username');
  var password = document.getElementById('password');
  var showPassword = document.getElementById('showPassword');

  // Show or hide the password without losing focus
  showPassword.addEventListener('change', function () {
    password.type = showPassword.checked ? 'text' : 'password';
  });

  function setError(fieldId, errorId, message) {
    document.getElementById(fieldId).classList.toggle('invalid', message !== '');
    document.getElementById(errorId).textContent = message;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Trim and lowercase the email
    email.value = email.value.trim().toLowerCase();

    var emailMessage = email.value === '' ? 'Enter your email.' : '';
    var passwordMessage = password.value === '' ? 'Enter your password.' : '';

    setError('emailField', 'emailError', emailMessage);
    setError('passwordField', 'passwordError', passwordMessage);

    if (emailMessage) { email.focus(); return; }
    if (passwordMessage) { password.focus(); return; }

    // Temporary: go to the dashboard page until the server handles sign-in
    window.location.href = 'dashboard.html';
  });
})();