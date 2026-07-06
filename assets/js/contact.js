/**
 * Contact Page JavaScript - Aaditya Bardhan Portfolio
 * Frontend-only form submission handling and confirmation display.
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success');

  if (contactForm && successMessage) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values
      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const messageInput = document.getElementById('form-message');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('Please fill out all required fields before submitting.');
        return;
      }

      // Show frontend-only success confirmation
      successMessage.classList.add('active');

      // Clear input fields
      contactForm.reset();

      // Automatically hide success message after 7 seconds
      setTimeout(() => {
        successMessage.classList.remove('active');
      }, 7000);
    });
  }
});
