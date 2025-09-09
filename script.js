
document.addEventListener('DOMContentLoaded', function () {
  //INDEX.HTML

  const showInfoBtn = document.getElementById('showInfoBtn');
  const hideInfoBtn = document.getElementById('hideInfoBtn');
  const extraContent = document.getElementById('extraContent');
  const diagnoseBtn = document.querySelector('.diagnose-btn');
  const fDiagnoseBtn = document.querySelector('.f-diagnose-btn');

  // Check if the show button exists to make sure we are on the right page
  if (showInfoBtn) {
    showInfoBtn.addEventListener('click', () => {
      extraContent.style.display = 'block';
      showInfoBtn.style.display = 'none';
    });

    hideInfoBtn.addEventListener('click', () => {
      extraContent.style.display = 'none';
      showInfoBtn.style.display = 'inline-block';


      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Function for the diagnose buttons
  function diagnose() {
    alert("🚧 Feature under construction 🚧\nSoon you'll be able to upload a plant photo for disease identification.");
  }

  if (diagnoseBtn) {
    diagnoseBtn.addEventListener('click', diagnose);
  }

  if (fDiagnoseBtn) {
    fDiagnoseBtn.addEventListener('click', diagnose);
  }


  // CONTACT.HTML ---
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    document.getElementById('year').textContent = new Date().getFullYear();
    const status = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        status.textContent = 'Please fill all required fields correctly.';
        status.style.color = '#d33';
        contactForm.reportValidity();
        return;
      }
      status.textContent = 'Thanks! Your message has been queued.';
      status.style.color = 'var(--green-main)';
      contactForm.reset();
    });
  }


  // SIGNUP.HTML (Password Validation) ---
  const signupForm = document.getElementById('signup-form');

  if (signupForm) {
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm-password');
    const passwordError = document.getElementById('password-error');

    signupForm.addEventListener('submit', function (event) {
      passwordError.textContent = '';
      if (password.value !== confirmPassword.value) {
        passwordError.textContent = 'Passwords do not match. Please try again.';
        event.preventDefault();
      }
    });
  }

}); 