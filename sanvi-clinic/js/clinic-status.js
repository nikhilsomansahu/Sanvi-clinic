/**
 * SANVI CLINIC – Real-Time Asia/Kolkata (IST) Session Status Calculator
 * Handles dynamic clinic hours, status badges, and countdowns
 */

import { CLINIC_DATA } from './data.js';

/**
 * Calculates current clinic status in Indian Standard Time (IST)
 * @returns {Object} status object with code, label, detail, and CSS classes
 */
export function getClinicCurrentStatusIST() {
  try {
    // Force Asia/Kolkata timezone conversion
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false
    });
    
    const parts = formatter.formatToParts(now);
    const hour = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10);
    const minute = parseInt(parts.find(p => p.type === 'minute')?.value || '0', 10);
    const currentMinutes = hour * 60 + minute;

    // Schedule markers in minutes from midnight (IST)
    const morningOpen = 8 * 60 + 30;      // 08:30 = 510 mins
    const morningClose = 12 * 60 + 30;    // 12:30 = 750 mins
    const eveningOpen = 17 * 60;          // 17:00 = 1020 mins
    const eveningClose = 20 * 60 + 30;    // 20:30 = 1230 mins

    // 1. Morning Session (8:30 AM – 12:30 PM)
    if (currentMinutes >= morningOpen && currentMinutes < morningClose) {
      const remainingMins = morningClose - currentMinutes;
      const remHours = Math.floor(remainingMins / 60);
      const remMins = remainingMins % 60;
      const closingStr = remHours > 0 ? `${remHours}h ${remMins}m` : `${remMins}m`;

      return {
        isOpen: true,
        session: 'morning',
        code: 'OPEN_MORNING',
        badgeText: 'Open Now • Morning Session',
        fullLabel: `Open Now • Morning Session (Closes in ${closingStr} at 12:30 PM IST)`,
        heroPill: 'Open Now for Consultations (8:30 AM – 12:30 PM)',
        dotClass: 'status-indicator-dot pulse',
        theme: 'success'
      };
    }

    // 2. Afternoon Break (12:30 PM – 5:00 PM)
    if (currentMinutes >= morningClose && currentMinutes < eveningOpen) {
      const untilEveningMins = eveningOpen - currentMinutes;
      const remHours = Math.floor(untilEveningMins / 60);
      const remMins = untilEveningMins % 60;
      const opensInStr = remHours > 0 ? `${remHours}h ${remMins}m` : `${remMins}m`;

      return {
        isOpen: false,
        session: 'afternoon_break',
        code: 'BREAK_AFTERNOON',
        badgeText: 'Afternoon Intermission',
        fullLabel: `Afternoon Break • Evening Session Opens in ${opensInStr} (at 5:00 PM IST)`,
        heroPill: 'Afternoon Break • Reopening at 5:00 PM IST',
        dotClass: 'status-indicator-dot closed',
        theme: 'warning'
      };
    }

    // 3. Evening Session (5:00 PM – 8:30 PM)
    if (currentMinutes >= eveningOpen && currentMinutes < eveningClose) {
      const remainingMins = eveningClose - currentMinutes;
      const remHours = Math.floor(remainingMins / 60);
      const remMins = remainingMins % 60;
      const closingStr = remHours > 0 ? `${remHours}h ${remMins}m` : `${remMins}m`;

      return {
        isOpen: true,
        session: 'evening',
        code: 'OPEN_EVENING',
        badgeText: 'Open Now • Evening Session',
        fullLabel: `Open Now • Evening Session (Closes in ${closingStr} at 8:30 PM IST)`,
        heroPill: 'Open Now for Consultations (5:00 PM – 8:30 PM)',
        dotClass: 'status-indicator-dot pulse',
        theme: 'success'
      };
    }

    // 4. Closed for the night / before morning (8:30 PM – 8:30 AM)
    return {
      isOpen: false,
      session: 'closed_night',
      code: 'CLOSED_NIGHT',
      badgeText: 'Closed Now',
      fullLabel: 'Closed for the Night • Reopens Tomorrow at 8:30 AM IST (Mon–Sun)',
      heroPill: 'Daily Sessions: 8:30 AM – 12:30 PM & 5:00 PM – 8:30 PM IST',
      dotClass: 'status-indicator-dot closed',
      theme: 'neutral'
    };

  } catch (error) {
    // Fallback in case of timezone parsing anomaly
    return {
      isOpen: true,
      session: 'unknown',
      code: 'SCHEDULE_DISPLAY',
      badgeText: 'Open Daily (Mon–Sun)',
      fullLabel: 'Open Daily: 8:30 AM – 12:30 PM & 5:00 PM – 8:30 PM IST',
      heroPill: 'Daily Sessions in Torwa: 8:30 AM – 12:30 PM & 5:00 PM – 8:30 PM',
      dotClass: 'status-indicator-dot pulse',
      theme: 'success'
    };
  }
}

/**
 * Updates all DOM elements bound to the clinic live status
 */
export function updateClinicStatusUI() {
  const status = getClinicCurrentStatusIST();

  // Topbar Status Element
  const topbarTextEl = document.getElementById('live-status-text');
  const topbarDotEl = document.getElementById('live-status-dot');
  if (topbarTextEl) {
    topbarTextEl.textContent = status.fullLabel;
  }
  if (topbarDotEl) {
    topbarDotEl.className = status.dotClass;
  }

  // Hero Pill Status Element
  const heroStatusEl = document.getElementById('hero-status-pill');
  if (heroStatusEl) {
    heroStatusEl.textContent = status.heroPill;
  }

  // Contact / Booking Section Status
  const bookingStatusEl = document.getElementById('booking-session-status');
  if (bookingStatusEl) {
    bookingStatusEl.textContent = status.badgeText;
  }
}

/**
 * Initializes automatic interval updates for clinic status
 */
export function initClinicStatus() {
  updateClinicStatusUI();
  // Refresh every 30 seconds to keep remaining minutes accurate
  setInterval(updateClinicStatusUI, 30000);
}
