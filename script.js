(() => {
  const $ = (selector) => document.querySelector(selector);
  const money = (value) => `₹${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

  // Mobile navigation
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Plan selection: keep the choice locally so it can be reused on the payment page.
  document.querySelectorAll('.select-plan').forEach((button) => {
    button.addEventListener('click', () => {
      const plan = { name: button.dataset.plan, price: Number(button.dataset.price) };
      localStorage.setItem('velsSelectedPlan', JSON.stringify(plan));
      const message = $('#planMessage');
      if (message) message.textContent = `${plan.name} selected at ${money(plan.price)} / month. Your choice has been saved for this browser.`;
      document.querySelectorAll('.select-plan').forEach((item) => item.classList.remove('selected'));
      button.classList.add('selected');
    });
  });

  // Contact form: front-end demo only.
  const contactForm = $('#contactForm');
  if (contactForm) contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = $('#contactName').value.trim();
    const status = $('#contactStatus');
    if (!name) return;
    status.textContent = `Thanks, ${name}! Your message has been captured in this demo.`;
    contactForm.reset();
  });

  // Bill calculation and payment simulation.
  const amount = $('#amount');
  const summaryAmount = $('#summaryAmount');
  const summaryGst = $('#summaryGst');
  const summaryTotal = $('#summaryTotal');
  const updateSummary = () => {
    if (!amount) return;
    const base = Math.max(0, Number(amount.value) || 0);
    const gst = base * 0.18;
    if (summaryAmount) summaryAmount.textContent = money(base);
    if (summaryGst) summaryGst.textContent = money(gst);
    if (summaryTotal) summaryTotal.textContent = money(base + gst);
  };
  if (amount) amount.addEventListener('input', updateSummary);

  const billForm = $('#billForm');
  if (billForm) {
    const savedPlan = localStorage.getItem('velsSelectedPlan');
    if (savedPlan && amount && !amount.value) {
      try { amount.value = JSON.parse(savedPlan).price; updateSummary(); } catch (_) { /* Ignore invalid local storage. */ }
    }
    billForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const account = $('#account').value.trim();
      const status = $('#billStatus');
      const base = Number(amount.value) || 0;
      const total = base * 1.18;
      if (!/^[0-9]{6,12}$/.test(account) || base <= 0) return;
      status.textContent = `Demo payment initiated for account ${account}. Total: ${money(total)} via ${$('#method').value}. No real transaction was made.`;
      status.classList.add('success');
    });
  }

  // Reveal sections as they enter the viewport.
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.12 }) : null;
  if (observer) document.querySelectorAll('.plan-card, .solution, .feature-list > div, .about-copy, .contact-form').forEach((el) => observer.observe(el));
})();
