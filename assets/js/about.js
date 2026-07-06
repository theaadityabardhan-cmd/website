/**
 * About Page JavaScript - Aaditya Bardhan Portfolio
 * Implements CAD specification entry animations and mechanical telemetry hover feedback.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCadSpecAnimations();
  initHighlightCardTelemetry();
});

function initCadSpecAnimations() {
  const specItems = document.querySelectorAll('.spec-item');
  if (specItems.length === 0) return;

  specItems.forEach((item, idx) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(15px)';
    item.style.transition = `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.08}s`;
    
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, 250);

    // Add telemetry hover effect
    item.addEventListener('mouseenter', () => {
      item.style.backgroundColor = 'rgba(31, 95, 139, 0.08)';
      item.style.borderLeftColor = 'var(--safety-orange)';
      item.style.paddingLeft = '14px';
      item.style.transition = 'all 0.2s ease';
      
      const val = item.querySelector('.spec-value');
      if (val) val.style.color = 'var(--safety-orange)';
    });

    item.addEventListener('mouseleave', () => {
      item.style.backgroundColor = 'transparent';
      item.style.borderLeftColor = 'var(--blueprint-blue)';
      item.style.paddingLeft = '10px';
      
      const val = item.querySelector('.spec-value');
      if (val && !val.classList.contains('highlight')) {
        val.style.color = 'var(--text-main)';
      } else if (val && val.classList.contains('highlight')) {
        val.style.color = 'var(--blueprint-blue)';
      }
    });
  });
}

function initHighlightCardTelemetry() {
  const cards = document.querySelectorAll('.highlight-card');
  cards.forEach(card => {
    const icon = card.querySelector('.highlight-icon');
    if (!icon) return;

    card.addEventListener('mouseenter', () => {
      icon.style.backgroundColor = 'var(--safety-orange)';
      icon.style.color = '#ffffff';
      icon.style.transform = 'scale(1.15) rotate(-5deg)';
      icon.style.boxShadow = '0 0 14px rgba(249, 115, 22, 0.5)';
      icon.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    card.addEventListener('mouseleave', () => {
      icon.style.backgroundColor = 'rgba(31, 95, 139, 0.12)';
      icon.style.color = 'var(--blueprint-blue)';
      icon.style.transform = 'scale(1) rotate(0deg)';
      icon.style.boxShadow = 'none';
    });
  });
}

