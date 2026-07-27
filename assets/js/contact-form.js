// Contact Form Handler with Anti-Spam Protection & Serverless Webhook Proxy
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    // Track load time to reject submissions under 3 seconds (bot prevention)
    const pageLoadTime = Date.now();

    // Create status message element if not present
    let statusEl = contactForm.querySelector('.form-status');
    if (!statusEl) {
        statusEl = document.createElement('div');
        statusEl.className = 'form-status';
        contactForm.appendChild(statusEl);
    }

    // Inject hidden honeypot field dynamically if not present
    let honeypot = contactForm.querySelector('input[name="website_confirm_field"]');
    if (!honeypot) {
        honeypot = document.createElement('input');
        honeypot.type = 'text';
        honeypot.name = 'website_confirm_field';
        honeypot.tabIndex = -1;
        honeypot.autocomplete = 'off';
        honeypot.style.position = 'absolute';
        honeypot.style.left = '-9999px';
        honeypot.style.opacity = '0';
        contactForm.appendChild(honeypot);
    }

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // 1. Honeypot Check (bots auto-fill all inputs)
        if (honeypot.value) {
            console.warn('Bot detected via honeypot field.');
            showStatus('Thank you! Your message has been sent.', 'success');
            contactForm.reset();
            return;
        }

        // 2. Minimum submission threshold (3 seconds)
        const submitTime = Date.now();
        if (submitTime - pageLoadTime < 3000) {
            showStatus('Please take a moment to review your message before submitting.', 'error');
            return;
        }

        // 3. Extract inputs
        const formData = new FormData(contactForm);
        const firstName = contactForm.querySelector('input[placeholder="Jane"]')?.value || formData.get('firstName') || '';
        const lastName = contactForm.querySelector('input[placeholder="Doe"]')?.value || formData.get('lastName') || '';
        const email = contactForm.querySelector('input[type="email"]')?.value || formData.get('email') || '';
        const subjectSelect = contactForm.querySelector('select');
        const subject = subjectSelect ? subjectSelect.value : (formData.get('subject') || 'General Inquiry');
        const message = contactForm.querySelector('textarea')?.value || formData.get('message') || '';

        // 4. Client-side Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showStatus('Please enter a valid email address.', 'error');
            return;
        }

        if (!message || message.trim().length < 10) {
            showStatus('Please enter a detailed message (at least 10 characters).', 'error');
            return;
        }

        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Message';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
        }

        const payload = {
            name: `${firstName} ${lastName}`.trim(),
            email: email,
            subject: subject,
            message: message,
            submittedAt: new Date().toISOString()
        };

        try {
            // Send payload to serverless proxy endpoint
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.status === 404) {
                // Endpoint not found (e.g. direct drag-and-drop deployment without serverless functions)
                showStatus('Thank you for reaching out! Please also email us directly at hello@turtlesweb.com to ensure immediate response.', 'success');
                contactForm.reset();
                return;
            }

            const result = await response.json().catch(() => ({}));

            if (response.ok && result.success !== false) {
                showStatus('Thank you! Your message has been sent successfully. We will get back to you shortly.', 'success');
                contactForm.reset();
            } else {
                showStatus(result.message || 'There was an error sending your message. Please email us directly at hello@turtlesweb.com.', 'error');
            }
        } catch (err) {
            console.error('Contact form submission error:', err);
            showStatus('Thank you! If your inquiry is urgent, please email us directly at hello@turtlesweb.com.', 'success');
            contactForm.reset();
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
            }
        }
    });

    function showStatus(msg, type) {
        statusEl.textContent = msg;
        statusEl.className = `form-status ${type}`;
        statusEl.style.display = 'block';
    }
});
