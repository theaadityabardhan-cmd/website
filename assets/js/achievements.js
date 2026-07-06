/**
 * Achievements Page JavaScript - Aaditya Bardhan Portfolio
 * Implements interactive badge telemetry and publication card hover effects.
 */

document.addEventListener('DOMContentLoaded', () => {
  initPublicationButton();
  initAchievementCardTelemetry();
});

function initPublicationButton() {
  const pubLink = document.querySelector('.pub-link-btn');
  if (pubLink) {
    pubLink.addEventListener('mouseenter', () => {
      pubLink.style.letterSpacing = '2px';
      pubLink.style.boxShadow = '0 0 16px rgba(0, 166, 180, 0.5)';
      pubLink.style.transform = 'translateY(-2px)';
      pubLink.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
    });
    pubLink.addEventListener('mouseleave', () => {
      pubLink.style.letterSpacing = '1px';
      pubLink.style.boxShadow = 'none';
      pubLink.style.transform = 'translateY(0)';
    });
  }
}

function initAchievementCardTelemetry() {
  const cards = document.querySelectorAll('.achievement-card, .publication-card');
  cards.forEach(card => {
    const badge = card.querySelector('.achievement-badge-top');
    const footer = card.querySelector('.achievement-footer');
    
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = 'var(--safety-orange)';
      if (badge) {
        badge.style.backgroundColor = 'var(--safety-orange)';
        badge.style.color = '#ffffff';
        badge.style.boxShadow = '0 0 12px rgba(249, 115, 22, 0.4)';
      }
      if (footer) {
        footer.style.color = 'var(--safety-orange)';
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.borderColor = 'var(--border-metal)';
      if (badge) {
        badge.style.backgroundColor = 'rgba(249, 115, 22, 0.12)';
        badge.style.color = 'var(--safety-orange)';
        badge.style.boxShadow = 'none';
      }
      if (footer) {
        footer.style.color = 'var(--steel-grey)';
      }
    });
  });
}

