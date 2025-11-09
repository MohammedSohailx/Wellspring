
// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
}

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Simple form handlers with EmailJS optional integration
function sendEmailJS(templateParams) {
  // Optional: If you add EmailJS to your site, uncomment and configure below.
  // emailjs.init('YOUR_PUBLIC_KEY');
  // return emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams);
  return Promise.reject('EmailJS not configured');
}

// Appointment form
const apptForm = document.getElementById('appt-form');
if (apptForm) {
  apptForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      name: apptForm.name.value.trim(),
      email: apptForm.email.value.trim(),
      phone: apptForm.phone.value.trim(),
      date: apptForm.date.value,
      message: apptForm.message.value.trim()
    };
    // Try EmailJS; fallback to mailto
    sendEmailJS(data).then(() => {
      alert('Appointment request sent! We will contact you soon.');
      apptForm.reset();
    }).catch(() => {
      const subject = encodeURIComponent('Appointment Request');
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nPreferred Date: ${data.date}\nMessage: ${data.message}`);
      window.location.href = `mailto:hello@wellspringclinic.example?subject=${subject}&body=${body}`;
    });
  });
}

// Contact form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      name: document.getElementById('cname').value.trim(),
      email: document.getElementById('cemail').value.trim(),
      message: document.getElementById('cmsg').value.trim()
    };
    sendEmailJS(data).then(() => {
      alert('Message sent! Thank you for contacting us.');
      contactForm.reset();
    }).catch(() => {
      const subject = encodeURIComponent('Website Contact');
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`);
      window.location.href = `mailto:hello@wellspringclinic.example?subject=${subject}&body=${body}`;
    });
  });
}
