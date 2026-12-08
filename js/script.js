// Mobile menu
const btn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
if (btn && menu) {
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

// Collections filter
const filterBtns = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card[data-cat]');
filterBtns.forEach(b => b.addEventListener('click', () => {
  filterBtns.forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  const cat = b.dataset.filter;
  cards.forEach(c => c.classList.toggle('hide', cat !== 'all' && c.dataset.cat !== cat));
}));

// Pre-select collection on order page (?item=...)
const sel = document.getElementById('collection');
if (sel) {
  const item = new URLSearchParams(location.search).get('item');
  if (item) [...sel.options].forEach(o => { if (o.value === item) o.selected = true; });
}

// Order form: validate, then open WhatsApp with the details
const form = document.getElementById('orderForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.elements["name"].value.trim();
    const phone = form.elements["phone"].value.trim();
    let ok = true;
    document.getElementById('nameErr').textContent = name ? '' : 'Please enter your name.';
    document.getElementById('phoneErr').textContent = /^[0-9+\s-]{10,15}$/.test(phone) ? '' : 'Enter a valid phone number.';
    if (!name || !/^[0-9+\s-]{10,15}$/.test(phone)) ok = false;
    if (!ok) return;
    const msg = `Hello Tulipss! I'd like to enquire.\nName: ${name}\nPhone: ${phone}\nCollection: ${form.elements["collection"].value}\nQuantity: ${form.elements["qty"].value}\nNote: ${form.elements["note"].value.trim() || '-'}`;
    window.open('https://wa.me/919632725242?text=' + encodeURIComponent(msg), '_blank');
  });
}
