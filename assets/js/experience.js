/**
 * Experience Page JavaScript - Aaditya Bardhan Portfolio
 * Enhances the timeline chronology with interactive engineering node highlights,
 * tag-based discipline highlighting, dynamic status feedback, and telemetry HUD tooltips.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTimelineInteractivity();
  initTagHighlighting();
  initTelemetryTooltips();
});

/**
 * 1. Interactive Timeline Nodes & Card Hover Effects
 */
function initTimelineInteractivity() {
  const timelineItems = document.querySelectorAll('.timeline-item');

  timelineItems.forEach((item, index) => {
    const card = item.querySelector('.timeline-content');
    const node = item.querySelector('.timeline-node');

    if (!card || !node) return;

    // Assign unique engineering node ID
    item.setAttribute('data-node-id', `NOD_0${index + 1}`);

    // Highlight node when card is hovered
    card.addEventListener('mouseenter', () => {
      node.style.transform = 'scale(1.45)';
      node.style.backgroundColor = 'var(--safety-orange)';
      node.style.boxShadow = '0 0 18px rgba(249, 115, 22, 0.7)';
      node.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
      card.style.borderColor = 'var(--safety-orange)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.borderColor = 'var(--border-metal)';
      if (item.classList.contains('active-role')) {
        node.style.transform = 'scale(1)';
        node.style.backgroundColor = 'var(--safety-orange)';
        node.style.boxShadow = '0 0 12px rgba(249, 115, 22, 0.4)';
      } else {
        node.style.transform = 'scale(1)';
        node.style.backgroundColor = 'var(--blueprint-blue)';
        node.style.boxShadow = 'none';
      }
    });
  });
}

/**
 * 2. Discipline Tag Highlighting Across Timeline
 * Clicking a technology or discipline tag highlights all related experiences.
 */
function initTagHighlighting() {
  const allTags = document.querySelectorAll('.timeline-content .tech-tag');
  const allItems = document.querySelectorAll('.timeline-item');

  let activeFilter = null;

  allTags.forEach(tag => {
    tag.style.cursor = 'pointer';
    tag.setAttribute('title', 'Click to highlight related engineering experience');

    tag.addEventListener('click', (e) => {
      e.stopPropagation();
      const tagText = tag.textContent.trim().toLowerCase();

      if (activeFilter === tagText) {
        // Reset filter
        activeFilter = null;
        allItems.forEach(item => {
          item.style.opacity = '1';
          item.style.transform = 'none';
        });
        allTags.forEach(t => t.style.boxShadow = 'none');
      } else {
        // Apply filter highlight
        activeFilter = tagText;

        allItems.forEach(item => {
          const itemTags = Array.from(item.querySelectorAll('.tech-tag')).map(t => t.textContent.trim().toLowerCase());
          const hasMatch = itemTags.some(t => t.includes(tagText) || tagText.includes(t));

          if (hasMatch) {
            item.style.opacity = '1';
            item.style.transform = 'scale(1.01)';
            item.style.transition = 'all 0.4s ease';
          } else {
            item.style.opacity = '0.3';
            item.style.transform = 'scale(0.98)';
            item.style.transition = 'all 0.4s ease';
          }
        });

        allTags.forEach(t => {
          if (t.textContent.trim().toLowerCase() === tagText) {
            t.style.boxShadow = '0 0 8px var(--safety-orange)';
          } else {
            t.style.boxShadow = 'none';
          }
        });
      }
    });
  });

  // Reset highlight when clicking anywhere else on the document
  document.addEventListener('click', () => {
    if (activeFilter !== null) {
      activeFilter = null;
      allItems.forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'none';
      });
      allTags.forEach(t => t.style.boxShadow = 'none');
    }
  });
}

/**
 * 3. Telemetry HUD Tooltips for Timeline Nodes
 */
function initTelemetryTooltips() {
  const nodes = document.querySelectorAll('.timeline-node');
  
  // Create shared HUD tooltip element
  const tooltip = document.createElement('div');
  tooltip.className = 'telemetry-hud-tooltip';
  tooltip.style.cssText = `
    position: absolute;
    padding: 6px 12px;
    background: rgba(35, 43, 51, 0.95);
    color: var(--safety-orange);
    font-family: var(--font-tech);
    font-size: 11px;
    letter-spacing: 0.15em;
    border: 1px solid var(--safety-orange);
    border-radius: 4px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s ease, transform 0.2s ease;
    z-index: 1000;
    white-space: nowrap;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  `;
  document.body.appendChild(tooltip);

  nodes.forEach(node => {
    node.style.cursor = 'pointer';

    node.addEventListener('mouseenter', (e) => {
      const item = node.closest('.timeline-item');
      const nodeId = item ? item.getAttribute('data-node-id') : 'NOD_0X';
      const isOngoing = item && item.classList.contains('active-role');
      const statusText = isOngoing ? 'STATUS: ACTIVE' : 'STATUS: VERIFIED';
      
      tooltip.innerHTML = `[SYS_ID: ${nodeId}] // ${statusText}`;
      
      const rect = node.getBoundingClientRect();
      tooltip.style.left = `${rect.left + window.scrollX + 20}px`;
      tooltip.style.top = `${rect.top + window.scrollY - 10}px`;
      tooltip.style.opacity = '1';
      tooltip.style.transform = 'translateY(-4px)';
    });

    node.addEventListener('mouseleave', () => {
      tooltip.style.opacity = '0';
      tooltip.style.transform = 'translateY(0)';
    });
  });
}

