const menu = document.querySelector('.menu');
const links = document.querySelector('.navlinks');

if (menu && links) {
  menu.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
  });
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    });
  });
}

document.querySelectorAll('form[data-whatsapp]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const phone = String(data.get('phone') || '').replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const message = [
      'Hello, I would like to enquire about Gomti Ceremonial.',
      'Name: ' + (data.get('name') || ''),
      'Phone: ' + (data.get('phone') || ''),
      'Event date: ' + (data.get('date') || ''),
      'Guests: ' + (data.get('guests') || ''),
      'Event type: ' + (data.get('event') || '')
    ].join('\n');

    const url = 'https://wa.me/918140151000?text=' + encodeURIComponent(message);
    const status = form.querySelector('.form-status');
    if (status) {
      status.textContent = 'Your enquiry is ready in WhatsApp. Please press Send to share it with our team.';
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  });
});

document.querySelectorAll('[data-year]').forEach(element => {
  element.textContent = new Date().getFullYear();
});
