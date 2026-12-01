/**
 * SANVI CLINIC – Interactive Marma & Neuro Anatomical Explorer
 * Bridges SVG body map hotspots, zone tabs, and clinical diagnostic detail cards
 */

import { MARMA_VITAL_ZONES, CLINIC_DATA } from './data.js';

export class MarmaExplorer {
  constructor() {
    this.activeZoneKey = 'sciatica'; // Default active zone
    this.tabButtons = document.querySelectorAll('.marma-tab-btn');
    this.hotspots = document.querySelectorAll('.marma-hotspot');
    this.detailCard = document.getElementById('marma-detail-card');
    
    // UI Elements inside detail card
    this.eyebrowEl = document.getElementById('marma-zone-eyebrow');
    this.titleEl = document.getElementById('marma-zone-title');
    this.descriptionEl = document.getElementById('marma-zone-description');
    this.keyMarmasEl = document.getElementById('marma-key-points');
    this.anatomyEl = document.getElementById('marma-anatomical-region');
    this.symptomsListEl = document.getElementById('marma-symptoms-list');
    this.protocolEl = document.getElementById('marma-clinical-protocol');
    this.whatsappCtaEl = document.getElementById('marma-whatsapp-cta');

    this.init();
  }

  init() {
    if (!this.detailCard) return;

    // Attach click and keyboard listeners to Tab Buttons
    this.tabButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const zone = btn.getAttribute('data-zone');
        if (zone && zone !== this.activeZoneKey) {
          this.setActiveZone(zone);
        }
      });
    });

    // Attach click and keyboard listeners to SVG Hotspots
    this.hotspots.forEach(hotspot => {
      hotspot.addEventListener('click', () => {
        const zone = hotspot.getAttribute('data-zone');
        if (zone && zone !== this.activeZoneKey) {
          this.setActiveZone(zone);
        }
      });

      hotspot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const zone = hotspot.getAttribute('data-zone');
          if (zone) this.setActiveZone(zone);
        }
      });
    });

    // Initial render
    this.setActiveZone(this.activeZoneKey, true);
  }

  setActiveZone(zoneKey, isInitial = false) {
    const zoneData = MARMA_VITAL_ZONES[zoneKey];
    if (!zoneData) return;

    this.activeZoneKey = zoneKey;

    // 1. Update Tab Button Styles
    this.tabButtons.forEach(btn => {
      const isCurrent = btn.getAttribute('data-zone') === zoneKey;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    // 2. Update SVG Hotspot Active States
    this.hotspots.forEach(hotspot => {
      const isCurrent = hotspot.getAttribute('data-zone') === zoneKey;
      hotspot.classList.toggle('is-active', isCurrent);
      hotspot.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    // 3. Smooth Content Transition
    if (!isInitial) {
      this.detailCard.style.opacity = '0.4';
      this.detailCard.style.transform = 'translateY(6px)';
    }

    setTimeout(() => {
      this.renderZoneContent(zoneData);

      if (!isInitial) {
        this.detailCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        this.detailCard.style.opacity = '1';
        this.detailCard.style.transform = 'translateY(0)';
      }
    }, isInitial ? 0 : 150);
  }

  renderZoneContent(data) {
    if (this.eyebrowEl) {
      this.eyebrowEl.textContent = `${data.sanskritFocus} • ${data.keyMarmas}`;
    }

    if (this.titleEl) {
      this.titleEl.textContent = data.title;
    }

    if (this.descriptionEl) {
      this.descriptionEl.textContent = data.description;
    }

    if (this.keyMarmasEl) {
      this.keyMarmasEl.textContent = data.keyMarmas;
    }

    if (this.anatomyEl) {
      this.anatomyEl.textContent = data.anatomicalRegion;
    }

    if (this.protocolEl) {
      this.protocolEl.textContent = data.clinicalProtocol;
    }

    if (this.symptomsListEl) {
      this.symptomsListEl.innerHTML = '';
      data.symptomsAddressed.forEach(symptom => {
        const li = document.createElement('li');
        li.className = 'treatment-point-item';
        li.innerHTML = `<span class="point-bullet"></span><span>${symptom}</span>`;
        this.symptomsListEl.appendChild(li);
      });
    }

    if (this.whatsappCtaEl) {
      const encodedMsg = encodeURIComponent(data.whatsappMessage);
      this.whatsappCtaEl.href = `${CLINIC_DATA.whatsappUrl}?text=${encodedMsg}`;
      this.whatsappCtaEl.setAttribute('aria-label', `Consult Dr. Mamta Sahu on WhatsApp regarding ${data.tabLabel}`);
    }
  }
}

export function initMarmaExplorer() {
  new MarmaExplorer();
}
