/**
 * SANVI CLINIC – WhatsApp Appointment Concierge Generator
 * Handles client-side validation, sanitization, and instant WhatsApp booking creation
 */

import { CLINIC_DATA } from './data.js';

export class BookingConcierge {
  constructor() {
    this.form = document.getElementById('appointment-form');
    this.feedbackEl = document.getElementById('booking-feedback');
    this.dateInput = document.getElementById('booking-date');
    
    this.init();
  }

  init() {
    if (!this.form) return;

    // Set minimum date to today
    if (this.dateInput) {
      const today = new Date().toISOString().split('T')[0];
      this.dateInput.setAttribute('min', today);
      this.dateInput.value = today;
    }

    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    this.form.addEventListener('input', () => {
      if (this.feedbackEl && this.feedbackEl.classList.contains('is-error')) {
        this.clearFeedback();
      }
    });
  }

  showFeedback(message, type = 'error') {
    if (!this.feedbackEl) return;

    this.feedbackEl.textContent = message;
    this.feedbackEl.className = `form-feedback is-${type}`;
    this.feedbackEl.style.display = 'block';

    // Auto-scroll feedback into view if not visible
    this.feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  clearFeedback() {
    if (!this.feedbackEl) return;
    this.feedbackEl.textContent = '';
    this.feedbackEl.className = 'form-feedback';
    this.feedbackEl.style.display = 'none';
  }

  validateIndianPhone(phone) {
    // Strip spaces, dashes, parentheses and country code
    const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
    const tenDigits = cleaned.length === 12 && cleaned.startsWith('91') 
      ? cleaned.slice(2) 
      : (cleaned.length === 11 && cleaned.startsWith('0') ? cleaned.slice(1) : cleaned);

    // Standard Indian 10-digit mobile check (starts with 6, 7, 8, or 9)
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(tenDigits) ? tenDigits : null;
  }

  handleSubmit(e) {
    e.preventDefault();
    this.clearFeedback();

    const formData = new FormData(this.form);
    const fullName = formData.get('fullName')?.toString().trim() || '';
    const rawPhone = formData.get('phone')?.toString().trim() || '';
    const treatment = formData.get('treatment')?.toString().trim() || '';
    const date = formData.get('date')?.toString().trim() || '';
    const session = formData.get('session')?.toString().trim() || '';
    const accessibility = formData.get('accessibility')?.toString().trim() || '';
    const notes = formData.get('notes')?.toString().trim() || '';

    // Validation checks
    if (!fullName || fullName.length < 2 || !/[a-zA-Z\u0900-\u097F]/.test(fullName)) {
      this.showFeedback('Please enter the patient’s full name (at least 2 letters, alphabetic).', 'error');
      document.getElementById('booking-name')?.focus();
      return;
    }

    const validatedPhone = this.validateIndianPhone(rawPhone);
    if (!validatedPhone) {
      this.showFeedback('Please enter a valid 10-digit Indian mobile number (e.g., 98261 23456).', 'error');
      document.getElementById('booking-phone')?.focus();
      return;
    }

    if (!treatment) {
      this.showFeedback('Please select a primary treatment specialty.', 'error');
      document.getElementById('booking-treatment')?.focus();
      return;
    }

    if (!date) {
      this.showFeedback('Please select your preferred consultation date.', 'error');
      document.getElementById('booking-date')?.focus();
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    if (date < todayStr) {
      this.showFeedback('Please select today or a future date for your consultation.', 'error');
      document.getElementById('booking-date')?.focus();
      return;
    }

    if (!session) {
      this.showFeedback('Please select your preferred clinic session (Morning or Evening).', 'error');
      document.getElementById('booking-session')?.focus();
      return;
    }

    // Format readable date
    let formattedDate = date;
    try {
      const [year, month, day] = date.split('-');
      const dateObj = new Date(year, month - 1, day);
      formattedDate = dateObj.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch (err) {
      formattedDate = date;
    }

    // Construct polite, authoritative WhatsApp Consultation Message
    const messageLines = [
      `Namaste Dr. Mamta Sahu (SANVI CLINIC, Bilaspur),`,
      `I would like to request an appointment consultation:`,
      ``,
      `👤 Patient: ${fullName}`,
      `📞 Contact: +91 ${validatedPhone}`,
      `🌿 Treatment: ${treatment}`,
      `📅 Preferred Date: ${formattedDate}`,
      `⏰ Session Window: ${session}`,
    ];

    if (accessibility && accessibility !== 'None') {
      messageLines.push(`♿ Accessibility Needs: ${accessibility}`);
    }

    if (notes) {
      messageLines.push(`📝 Symptoms / Notes: ${notes}`);
    }

    messageLines.push(``);
    messageLines.push(`Please confirm slot availability at your Torwa center. Thank you!`);

    const fullMessage = messageLines.join('\n');
    const encodedMessage = encodeURIComponent(fullMessage);
    const whatsappUrl = `${CLINIC_DATA.whatsappUrl}?text=${encodedMessage}`;

    this.showFeedback('Preparing your WhatsApp consultation request...', 'success');

    // Trigger WhatsApp redirect safely
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      this.showFeedback('Appointment request prepared! Opened WhatsApp to send directly to Dr. Mamta Sahu.', 'success');
    }, 400);
  }
}

export function initBookingConcierge() {
  new BookingConcierge();
}
