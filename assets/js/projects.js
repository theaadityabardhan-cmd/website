/**
 * Projects Page JavaScript - Aaditya Bardhan Portfolio
 * Implements expandable overview cards with single-card expansion and smooth scrolling
 * for both the featured major project and academic project grid cards.
 */

document.addEventListener('DOMContentLoaded', () => {
  const toggleButtons = document.querySelectorAll('.btn-toggle');
  const allCards = document.querySelectorAll('.project-card, .featured-project');

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.project-card, .featured-project');
      if (!card) return;

      const isAlreadyExpanded = card.classList.contains('expanded');

      // Collapse all currently expanded cards and reset button text
      allCards.forEach(c => {
        c.classList.remove('expanded');
        const cBtn = c.querySelector('.btn-toggle');
        if (cBtn) {
          cBtn.textContent = 'View Overview';
          cBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // If the clicked card wasn't expanded, expand it now
      if (!isAlreadyExpanded) {
        card.classList.add('expanded');
        btn.textContent = 'Hide Overview';
        btn.setAttribute('aria-expanded', 'true');

        // Smooth scroll to the expanded card after a short animation delay
        setTimeout(() => {
          const navHeight = 90; // account for sticky header
          const cardTop = card.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({
            top: cardTop,
            behavior: 'smooth'
          });
        }, 150);
      }
    });
  });
});
