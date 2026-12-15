import './style.css';
import { getAuthRedirectUrl, supabase, supabaseConfigured } from './supabase.js';

const iconPaths = {
  'shield-check': '<path d="M12 3 19 6v5.1c0 4.5-3 8.1-7 9.9-4-1.8-7-5.4-7-9.9V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
  eye: '<path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  'eye-off': '<path d="m3 3 18 18"/><path d="M10.6 6.2A9.5 9.5 0 0 1 12 6c6.1 0 9.5 6 9.5 6a15 15 0 0 1-3.1 3.7"/><path d="M6.2 6.8C3.8 8.5 2.5 12 2.5 12s3.4 6 9.5 6c1 0 1.9-.2 2.7-.5"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  phone: '<rect x="5.5" y="2.5" width="13" height="19" rx="2.4"/><path d="M9 5.8h6M10.5 18.2h3"/>',
  wifi: '<path d="M2.5 8.8a15.3 15.3 0 0 1 19 0"/><path d="M5.8 12.3a10 10 0 0 1 12.4 0"/><path d="M9.1 15.7a4.7 4.7 0 0 1 5.8 0"/><circle cx="12" cy="19" r=".8" fill="currentColor" stroke="none"/>',
  bolt: '<path d="m13.2 2.8-9 10.5h6.2l-.7 8 9-10.6h-6.2l.7-7.9Z"/>',
  tv: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 3 4 3 4-3M8 22h8"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6"/>',
  router: '<rect x="3" y="11" width="18" height="9" rx="2"/><path d="M7 11V6m10 5V6M7 16h.01M11 16h.01M15 16h.01M6 5a1 1 0 0 1 2 0m8 0a1 1 0 0 1 2 0"/>',
  game: '<path d="M6.5 9h11a4 4 0 0 1 3.8 5.2l-.5 1.7a2.3 2.3 0 0 1-3.7 1.1l-2.1-1.7H9l-2.1 1.7a2.3 2.3 0 0 1-3.7-1.1l-.5-1.7A4 4 0 0 1 6.5 9Z"/><path d="M7 12v4m-2-2h4m7-1h.01M18 15h.01"/>',
  droplet: '<path d="M12 3.2s6.5 7.3 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 10.5 12 3.2 12 3.2Z"/><path d="M9 15.5c.3 1.1 1.1 1.8 2.3 2"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  sparkles: '<path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16ZM5 2l.6 1.7L7.3 4.3l-1.7.6L5 6.6l-.6-1.7-1.7-.6 1.7-.6L5 2Z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  home: '<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/>',
  headset: '<path d="M4 13v-2a8 8 0 0 1 16 0v2"/><path d="M4 13h3v6H6a2 2 0 0 1-2-2v-4Zm16 0h-3v6h1a2 2 0 0 0 2-2v-4Z"/><path d="M17 20h-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-1.5a7 7 0 0 1 14 0V21Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.1m-6.6 7.9 6.6 4.1"/>',
  wallet: '<rect x="3" y="6" width="18" height="15" rx="2.5"/><path d="M3 10h18M7 6V4.5A1.5 1.5 0 0 1 8.5 3H18M15 15h.01"/><path d="M16 13.5h5v4h-5a2 2 0 0 1 0-4Z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
};

function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.sparkles}</svg>`;
}

document.querySelectorAll('[data-icon]').forEach((element) => {
  element.innerHTML = icon(element.dataset.icon, Number(element.dataset.iconSize) || 20);
});

const services = [
  { id: 'airtime', name: 'Airtime', description: 'Top up any major network', icon: 'phone', tone: 'blue', category: 'topups' },
  { id: 'data', name: 'Data', description: 'Choose a data bundle', icon: 'wifi', tone: 'cyan', category: 'topups' },
  { id: 'betting', name: 'Betting', description: 'Fund supported platforms', icon: 'game', tone: 'rose', category: 'more' },
  { id: 'tv', name: 'TV', description: 'Renew your TV subscription', icon: 'tv', tone: 'purple', category: 'subscriptions' },
  { id: 'electricity', name: 'Electricity', description: 'Pay for prepaid or postpaid', icon: 'bolt', tone: 'amber', category: 'utilities' },
  { id: 'education', name: 'Education', description: 'Exam pins and learning tools', icon: 'book', tone: 'green', category: 'education' },
  { id: 'internet', name: 'Internet', description: 'Broadband and home internet', icon: 'router', tone: 'sky', category: 'subscriptions' },
  { id: 'water', name: 'Water', description: 'Settle a water bill', icon: 'droplet', tone: 'teal', category: 'utilities' },
];

const serviceConfigs = {
  airtime: {
    eyebrow: 'MOBILE TOP-UP',
    title: 'Buy airtime',
    subtitle: 'Choose a network and enter the number you want to top up.',
    fields: [
      { type: 'select', name: 'provider', label: 'Mobile network', placeholder: 'Choose a network', options: ['MTN', 'Airtel', 'Glo', '9mobile'], full: false },
      { type: 'input', name: 'recipient', label: 'Phone number', placeholder: 'e.g. 0803 123 4567', inputType: 'tel', autocomplete: 'tel', pattern: '[0-9+() -]{10,18}', full: true },
      { type: 'amount', name: 'amount', label: 'Amount', placeholder: 'Enter amount', full: true },
    ],
  },
  data: {
    eyebrow: 'DATA BUNDLE',
    title: 'Buy a data bundle',
    subtitle: 'Choose a sample bundle and the mobile number to receive it.',
    fields: [
      { type: 'select', name: 'provider', label: 'Mobile network', placeholder: 'Choose a network', options: ['MTN', 'Airtel', 'Glo', '9mobile'], full: false },
      { type: 'select', name: 'plan', label: 'Data plan', placeholder: 'Choose a bundle', priceSelect: true, options: [
        { value: '1gb-7', label: '1 GB · 7 days — ₦800', price: 800 },
        { value: '2gb-30', label: '2 GB · 30 days — ₦1,500', price: 1500 },
        { value: '5gb-30', label: '5 GB · 30 days — ₦3,500', price: 3500 },
      ], full: false },
      { type: 'input', name: 'recipient', label: 'Phone number', placeholder: 'e.g. 0803 123 4567', inputType: 'tel', autocomplete: 'tel', pattern: '[0-9+() -]{10,18}', full: true },
    ],
  },
  electricity: {
    eyebrow: 'POWER BILL',
    title: 'Pay electricity',
    subtitle: 'Choose your provider and enter the meter details.',
    fields: [
      { type: 'select', name: 'provider', label: 'Distribution company', placeholder: 'Choose a provider', options: ['AEDC · Abuja', 'IKEDC · Ikeja', 'EKEDC · Eko', 'KEDCO · Kano', 'PHED · Port Harcourt'], full: true },
      { type: 'select', name: 'meterType', label: 'Meter type', placeholder: 'Choose meter type', options: ['Prepaid', 'Postpaid'], full: false },
      { type: 'input', name: 'recipient', label: 'Meter number', placeholder: 'Enter meter number', inputType: 'text', autocomplete: 'off', pattern: '[0-9A-Za-z-]{6,24}', full: false },
      { type: 'amount', name: 'amount', label: 'Amount', placeholder: 'Enter amount', full: true },
    ],
  },
  tv: {
    eyebrow: 'TV SUBSCRIPTION',
    title: 'Renew your TV',
    subtitle: 'Choose a provider and package to prepare your renewal.',
    fields: [
      { type: 'select', name: 'provider', label: 'TV provider', placeholder: 'Choose a provider', options: ['DStv', 'GOtv', 'StarTimes'], full: false },
      { type: 'select', name: 'package', label: 'Package', placeholder: 'Choose a package', priceSelect: true, options: [
        { value: 'compact', label: 'Compact · 30 days — ₦15,700', price: 15700 },
        { value: 'family', label: 'Family · 30 days — ₦6,000', price: 6000 },
        { value: 'basic', label: 'Basic · 30 days — ₦4,500', price: 4500 },
      ], full: false },
      { type: 'input', name: 'recipient', label: 'Smartcard / IUC number', placeholder: 'Enter decoder number', inputType: 'text', autocomplete: 'off', pattern: '[0-9A-Za-z-]{6,24}', full: true },
    ],
  },
  education: {
    eyebrow: 'EDUCATION & EXAM TOOLS',
    title: 'Get an exam pin',
    subtitle: 'Select an exam product and where the pin should be sent.',
    fields: [
      { type: 'select', name: 'product', label: 'Exam product', placeholder: 'Choose an exam product', priceSelect: true, options: [
        { value: 'waec', label: 'WAEC result checker · ₦3,500', price: 3500 },
        { value: 'jamb', label: 'JAMB e-PIN · ₦6,200', price: 6200 },
        { value: 'neco', label: 'NECO result checker · ₦1,500', price: 1500 },
      ], full: true },
      { type: 'input', name: 'recipient', label: 'Mobile number or email', placeholder: 'Where should we send your pin?', inputType: 'text', autocomplete: 'email', full: true },
      { type: 'select', name: 'quantity', label: 'Quantity', placeholder: 'Choose quantity', options: ['1', '2', '3'], full: false },
    ],
  },
  internet: {
    eyebrow: 'INTERNET SERVICE',
    title: 'Pay for internet',
    subtitle: 'Choose an internet provider and enter your account details.',
    fields: [
      { type: 'select', name: 'provider', label: 'Internet provider', placeholder: 'Choose a provider', options: ['Smile', 'Spectranet', 'MTN Fibre', 'Airtel Fibre'], full: false },
      { type: 'input', name: 'recipient', label: 'Account ID or phone number', placeholder: 'Enter your account details', inputType: 'text', autocomplete: 'off', full: true },
      { type: 'amount', name: 'amount', label: 'Amount', placeholder: 'Enter amount', full: true },
    ],
  },
  betting: {
    eyebrow: 'BETTING WALLET',
    title: 'Fund a betting wallet',
    subtitle: 'Choose a platform and enter the account you want to fund.',
    fields: [
      { type: 'select', name: 'provider', label: 'Platform', placeholder: 'Choose a platform', options: ['Bet9ja', 'SportyBet', '1xBet', 'BetKing'], full: false },
      { type: 'input', name: 'recipient', label: 'Account ID', placeholder: 'Enter your account ID', inputType: 'text', autocomplete: 'off', full: true },
      { type: 'amount', name: 'amount', label: 'Amount', placeholder: 'Enter amount', full: true },
    ],
  },
  water: {
    eyebrow: 'WATER BILL',
    title: 'Pay a water bill',
    subtitle: 'Choose a provider and enter the customer account number.',
    fields: [
      { type: 'select', name: 'provider', label: 'Water provider', placeholder: 'Choose a provider', options: ['FCT Water Board', 'Lagos Water Corporation', 'Other'], full: false },
      { type: 'input', name: 'recipient', label: 'Customer account number', placeholder: 'Enter account number', inputType: 'text', autocomplete: 'off', full: true },
      { type: 'amount', name: 'amount', label: 'Amount', placeholder: 'Enter amount', full: true },
    ],
  },
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function renderServiceCard(service) {
  return `
    <button class="service-card" type="button" data-service="${service.id}" data-category="${service.category}" aria-label="${escapeHtml(service.name)}: ${escapeHtml(service.description)}" aria-haspopup="dialog" title="${escapeHtml(service.description)}">
      <span class="service-icon tone-${service.tone}">${icon(service.icon, 24)}</span>
      <span class="service-title">${escapeHtml(service.name)}</span>
    </button>
  `;
}

const servicesGrid = document.getElementById('servicesGrid');
servicesGrid.innerHTML = services.map(renderServiceCard).join('');

function renderField(field) {
  const fieldId = `payment-${field.name}`;
  const fieldClass = `form-field${field.full ? ' form-field--full' : ''}`;
  const required = field.required === false ? '' : ' required';

  if (field.type === 'select') {
    const priceAttribute = field.priceSelect ? ' data-price-select="true"' : '';
    const options = field.options.map((item) => {
      const option = typeof item === 'string' ? { value: item, label: item } : item;
      const price = option.price === undefined ? '' : ` data-price="${option.price}"`;
      return `<option value="${escapeHtml(option.value)}"${price}>${escapeHtml(option.label)}</option>`;
    }).join('');
    return `<label class="${fieldClass}" for="${fieldId}"><span>${escapeHtml(field.label)}</span><select class="form-control" id="${fieldId}" name="${escapeHtml(field.name)}"${required}${priceAttribute}><option value="" selected disabled>${escapeHtml(field.placeholder || 'Choose an option')}</option>${options}</select></label>`;
  }

  if (field.type === 'amount') {
    return `<label class="${fieldClass}" for="${fieldId}"><span>${escapeHtml(field.label)}</span><span class="amount-control"><span class="currency-prefix">₦</span><input class="form-control" id="${fieldId}" name="${escapeHtml(field.name)}" type="number" min="50" step="50" inputmode="numeric" placeholder="${escapeHtml(field.placeholder || 'Enter amount')}" required /></span></label>`;
  }

  const inputType = field.inputType || 'text';
  const pattern = field.pattern ? ` pattern="${escapeHtml(field.pattern)}"` : '';
  const autocomplete = field.autocomplete ? ` autocomplete="${escapeHtml(field.autocomplete)}"` : '';
  const minlength = field.minlength ? ` minlength="${field.minlength}"` : '';
  return `<label class="${fieldClass}" for="${fieldId}"><span>${escapeHtml(field.label)}</span><input class="form-control" id="${fieldId}" name="${escapeHtml(field.name)}" type="${escapeHtml(inputType)}" placeholder="${escapeHtml(field.placeholder || '')}"${autocomplete}${pattern}${minlength}${required} /></label>`;
}

const serviceDialog = document.getElementById('serviceDialog');
const paymentForm = document.getElementById('paymentForm');
const serviceFields = document.getElementById('serviceFields');
const paymentResult = document.getElementById('paymentResult');
let activeService = null;

function openService(serviceId) {
  const service = services.find((item) => item.id === serviceId);
  const config = serviceConfigs[serviceId];
  if (!service || !config) return;

  activeService = service;
  document.getElementById('serviceDialogEyebrow').textContent = config.eyebrow;
  document.getElementById('serviceDialogTitle').textContent = config.title;
  document.getElementById('serviceDialogSubtitle').textContent = config.subtitle;
  serviceFields.innerHTML = config.fields.map(renderField).join('');
  paymentForm.reset();
  paymentForm.hidden = false;
  paymentResult.hidden = true;
  if (!serviceDialog.open) serviceDialog.showModal();
}

function formatNaira(amount) {
  if (!Number.isFinite(amount) || amount < 0) return '—';
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

function getEstimatedAmount(form) {
  const amountField = form.querySelector('[name="amount"]');
  if (amountField) return Number(amountField.value);

  const priceSelect = form.querySelector('select[data-price-select]');
  if (!priceSelect) return 0;
  const selectedOption = priceSelect.options[priceSelect.selectedIndex];
  const itemPrice = Number(selectedOption?.dataset.price || 0);
  const quantity = Number(form.querySelector('[name="quantity"]')?.value || 1);
  return itemPrice * quantity;
}

paymentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!paymentForm.reportValidity() || !activeService) return;

  const data = new FormData(paymentForm);
  const recipient = String(data.get('recipient') || '—');
  const providerSelect = paymentForm.querySelector('select[name="provider"]');
  const productSelect = paymentForm.querySelector('select[data-price-select]');
  const serviceDetail = providerSelect?.selectedOptions[0]?.textContent || productSelect?.selectedOptions[0]?.textContent || '';
  const serviceName = serviceDetail ? `${activeService.name} · ${serviceDetail.split('—')[0].trim()}` : activeService.name;
  const estimate = getEstimatedAmount(paymentForm);

  document.getElementById('resultService').textContent = serviceName;
  document.getElementById('resultRecipient').textContent = recipient;
  document.getElementById('resultAmount').textContent = formatNaira(estimate);
  document.getElementById('resultReference').textContent = `NX-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  paymentForm.hidden = true;
  paymentResult.hidden = false;
});

document.getElementById('editPayment').addEventListener('click', () => {
  paymentResult.hidden = true;
  paymentForm.hidden = false;
});

// App-style bottom navigation and service shortcuts
const bottomNavItems = [...document.querySelectorAll('.bottom-nav-item')];

function setActiveNav(activeItem) {
  bottomNavItems.forEach((item) => {
    const active = item === activeItem;
    item.classList.toggle('is-active', active);
    if (active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
}

function applyServiceFilter(filter) {
  servicesGrid.querySelectorAll('.service-card').forEach((card) => {
    const category = card.dataset.category;
    const visible = filter === 'all'
      || category === filter
      || (filter === 'bills' && ['utilities', 'subscriptions', 'education'].includes(category));
    card.classList.toggle('is-hidden', !visible);
  });
}

document.querySelectorAll('[data-nav-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.navFilter;
    applyServiceFilter(filter);
    const activeItem = button.classList.contains('bottom-nav-item')
      ? button
      : document.querySelector('[data-nav-target="home"]');
    setActiveNav(activeItem);
    document.getElementById('services').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

document.querySelectorAll('[data-nav-target]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.navTarget;
    setActiveNav(button);
    if (target === 'home') applyServiceFilter('all');
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Supabase-backed account and email settings
const authDialog = document.getElementById('authDialog');
const authForm = document.getElementById('authForm');
const authNameField = document.getElementById('authNameField');
const authNameInput = document.getElementById('authNameInput');
const authEmailField = document.getElementById('authEmailField');
const authEmailInput = document.getElementById('authEmailInput');
const authEmailLabel = document.getElementById('authEmailLabel');
const authPasswordField = document.getElementById('authPasswordField');
const authPasswordInput = document.getElementById('authPasswordInput');
const authPasswordLabel = document.getElementById('authPasswordLabel');
const authSubmit = document.getElementById('authSubmit');
const authMessage = document.getElementById('authMessage');
const authNoticeText = document.getElementById('authNoticeText');
const authSwitch = document.getElementById('authSwitch');
const authAccountState = document.getElementById('authAccountState');
const accountEmail = document.getElementById('accountEmail');
const emailPromptDescription = document.getElementById('emailPromptDescription');
const emailPromptAction = document.getElementById('emailPromptAction');
const walletStatus = document.getElementById('walletStatus');
const walletAuthButton = document.getElementById('walletAuthButton');
const profileButton = document.querySelector('.profile-button');
let currentUser = null;
let authMode = 'signup';

function setAuthMessage(message = '', state = 'info') {
  authMessage.textContent = message;
  authMessage.dataset.state = state;
  authMessage.hidden = !message;
}

function describeAuthError(error) {
  const message = String(error?.message || '').toLowerCase();
  if (message.includes('invalid login credentials')) return 'That email and password combination could not be verified.';
  if (message.includes('email not confirmed')) return 'Please confirm your email from the link we sent before signing in.';
  if (message.includes('user already registered')) return 'An account may already exist for that email. Try signing in instead.';
  if (message.includes('password') && (message.includes('weak') || message.includes('least'))) return 'Choose a stronger password with at least 8 characters.';
  if (message.includes('rate limit') || message.includes('too many requests')) return 'Too many attempts. Please wait a little and try again.';
  if (message.includes('already been registered')) return 'That email may already be in use. Try signing in instead.';
  if (message.includes('same as the old email') || message.includes('same email')) return 'Enter a different email address from your current one.';
  if (message.includes('fetch') || message.includes('network')) return 'We could not reach the account service. Check your connection and try again.';
  return 'We could not complete that request. Please check your details and try again.';
}

function updateAuthUi(user) {
  currentUser = user || null;
  const signedIn = Boolean(currentUser);
  const email = currentUser?.email || '';

  emailPromptDescription.textContent = signedIn
    ? `You’re signed in with ${email}. You can update this email anytime.`
    : 'Add an email to create your account and receive important updates.';
  emailPromptAction.dataset.authMode = signedIn ? 'add-email' : 'signup';
  emailPromptAction.innerHTML = `${signedIn ? 'Change email' : 'Add email'} <span aria-hidden="true">→</span>`;
  emailPromptAction.setAttribute('aria-label', signedIn ? 'Change your account email' : 'Create an account with your email');

  walletStatus.innerHTML = `${icon('lock', 12)}<span>${signedIn ? 'Wallet balance service is not connected yet.' : 'Sign in to view your balance'}</span>`;
  walletAuthButton.dataset.authMode = signedIn ? 'account' : 'login';
  walletAuthButton.innerHTML = `${signedIn ? 'My account' : 'Sign in'} <span aria-hidden="true">→</span>`;
  profileButton.dataset.authMode = signedIn ? 'account' : 'login';
  profileButton.setAttribute('aria-label', signedIn ? 'Open your Nexaone account' : 'Sign in to your Nexaone account');
  profileButton.title = signedIn ? 'Your account' : 'Sign in';
  accountEmail.textContent = email;

  if (authDialog.open && authMode === 'account') accountEmail.textContent = email;
}

function openAuth(mode = 'signup') {
  if (mode === 'login' && currentUser) mode = 'account';
  if (mode === 'signup' && currentUser) mode = 'add-email';
  if (mode === 'account' && !currentUser) mode = 'login';
  if (mode === 'add-email' && !currentUser) mode = 'signup';

  authMode = mode;
  const isSignup = mode === 'signup';
  const isLogin = mode === 'login';
  const isEmailChange = mode === 'add-email';
  const isAccount = mode === 'account';
  const copy = {
    signup: ['WELCOME TO NEXAONE', 'Create your account', 'A simpler way to stay on top of the everyday.', 'Create account'],
    login: ['WELCOME BACK', 'Sign in to Nexaone', 'Use your email and password to continue.', 'Sign in'],
    'add-email': ['EMAIL SETTINGS', 'Change your email', 'Update the email address used to sign in to your account.', 'Send confirmation'],
    account: ['ACCOUNT SETTINGS', 'Your account', 'Manage your Nexaone sign-in details.', ''],
  }[mode];

  document.getElementById('authDialogEyebrow').textContent = copy[0];
  document.getElementById('authDialogTitle').textContent = copy[1];
  document.getElementById('authDialogSubtitle').textContent = copy[2];
  authSubmit.textContent = copy[3];
  authForm.hidden = isAccount;
  authAccountState.hidden = !isAccount;
  document.getElementById('authNotice').hidden = isAccount;
  authNameField.hidden = !isSignup;
  authEmailField.hidden = isAccount;
  authPasswordField.hidden = !(isSignup || isLogin);
  authSwitch.hidden = isAccount || isEmailChange;
  authNameInput.required = isSignup;
  authNameInput.autocomplete = isSignup ? 'name' : 'off';
  authEmailInput.required = !isAccount;
  authEmailInput.autocomplete = isLogin ? 'username' : 'email';
  authEmailLabel.textContent = isEmailChange ? 'New email address' : 'Email address';
  authEmailInput.placeholder = isEmailChange ? 'new@example.com' : 'you@example.com';
  authPasswordInput.required = isSignup || isLogin;
  authPasswordInput.minLength = isSignup ? 8 : 0;
  authPasswordInput.autocomplete = isSignup ? 'new-password' : 'current-password';
  authPasswordLabel.textContent = isSignup ? 'Create a password' : 'Password';
  authPasswordInput.placeholder = isSignup ? 'At least 8 characters' : 'Enter your password';

  if (mode === 'signup') {
    authSwitch.innerHTML = 'Already have an account? <button type="button" data-auth-mode="login">Sign in</button>';
    authNoticeText.textContent = 'We’ll send a confirmation link to verify your email before your first sign-in.';
  } else if (mode === 'login') {
    authSwitch.innerHTML = 'New to Nexaone? <button type="button" data-auth-mode="signup">Create an account</button>';
    authNoticeText.textContent = 'Your account is securely managed by Nexaone.';
  } else if (isEmailChange) {
    authNoticeText.textContent = 'For your security, the email change takes effect only after you confirm it from your inbox.';
  }

  authForm.reset();
  authNameInput.value = '';
  authEmailInput.value = '';
  authPasswordInput.value = '';
  setAuthMessage(supabaseConfigured ? '' : 'Account access is not configured for this build yet.', supabaseConfigured ? 'info' : 'error');

  if (authDialog.open) authDialog.close();
  authDialog.showModal();
  window.setTimeout(() => {
    if (!authDialog.open) return;
    (isAccount ? document.getElementById('changeEmailButton') : isSignup ? authNameInput : authEmailInput).focus();
  }, 0);
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  if (!authForm.reportValidity()) return;
  if (!supabase) {
    setAuthMessage('Account access is not configured for this build yet.', 'error');
    return;
  }

  const formData = new FormData(authForm);
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  const fullName = String(formData.get('fullName') || '').trim();
  authSubmit.disabled = true;
  authSubmit.textContent = authMode === 'signup' ? 'Creating account…' : authMode === 'login' ? 'Signing in…' : 'Sending confirmation…';
  setAuthMessage('Please wait…');

  try {
    if (authMode === 'signup') {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
          emailRedirectTo: getAuthRedirectUrl(),
        },
      });
      if (error) throw error;

      authForm.reset();
      if (data.session && data.user) {
        updateAuthUi(data.user);
        authDialog.close();
        showToast('Your Nexaone account is ready.');
      } else {
        setAuthMessage(`Check ${email} for a confirmation link to finish creating your account.`, 'success');
      }
      return;
    }

    if (authMode === 'login') {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      updateAuthUi(data.user);
      authDialog.close();
      showToast('You’re signed in to Nexaone.');
      return;
    }

    if (authMode === 'add-email') {
      if (!currentUser) throw new Error('Sign in before changing your account email.');
      if (email.toLowerCase() === String(currentUser.email || '').toLowerCase()) {
        setAuthMessage('That is already your account email. Enter a different address.', 'error');
        return;
      }

      const { error } = await supabase.auth.updateUser(
        { email },
        { emailRedirectTo: getAuthRedirectUrl() },
      );
      if (error) throw error;
      authForm.reset();
      setAuthMessage(`Confirmation links are on their way. Confirm the change from your inbox before using ${email} to sign in.`, 'success');
    }
  } catch (error) {
    setAuthMessage(describeAuthError(error), 'error');
  } finally {
    authSubmit.disabled = false;
    authSubmit.textContent = authMode === 'signup' ? 'Create account' : authMode === 'login' ? 'Sign in' : 'Send confirmation';
  }
}

authForm.addEventListener('submit', handleAuthSubmit);
document.getElementById('changeEmailButton').addEventListener('click', () => openAuth('add-email'));
document.getElementById('signOutButton').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  if (!supabase) return;
  button.disabled = true;
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    authDialog.close();
    showToast('You’re signed out.');
  } catch (error) {
    showToast(describeAuthError(error));
  } finally {
    button.disabled = false;
  }
});

if (supabase) {
  supabase.auth.onAuthStateChange((_event, session) => updateAuthUi(session?.user || null));
  supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
      updateAuthUi(null);
      return;
    }
    updateAuthUi(data.session?.user || null);
  }).catch(() => updateAuthUi(null));
} else {
  updateAuthUi(null);
}

// Dashboard feedback and global actions
const toast = document.getElementById('toast');
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

document.getElementById('notificationButton').addEventListener('click', () => {
  showToast("You're all caught up.");
});

document.getElementById('shareButton').addEventListener('click', async () => {
  const shareData = {
    title: 'Nexaone',
    text: 'Everyday payments, made easy.',
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== 'AbortError') showToast('Sharing is not available right now.');
    }
    return;
  }

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Nexaone link copied to clipboard.');
      return;
    } catch {
      showToast('Use your browser menu to share this Nexaone page.');
      return;
    }
  }

  showToast('Use your browser menu to share this Nexaone page.');
});

document.addEventListener('click', (event) => {
  const serviceTrigger = event.target.closest('[data-open-service], [data-service]');
  if (serviceTrigger) {
    openService(serviceTrigger.dataset.openService || serviceTrigger.dataset.service);
    return;
  }

  const authTrigger = event.target.closest('[data-auth-mode]');
  if (authTrigger) {
    event.preventDefault();
    if (authTrigger.classList.contains('bottom-nav-item')) setActiveNav(authTrigger);
    let requestedMode = authTrigger.dataset.authMode;
    if (requestedMode === 'login') requestedMode = currentUser ? 'account' : 'login';
    if (requestedMode === 'signup') requestedMode = currentUser ? 'add-email' : 'signup';
    if (requestedMode === 'account' && !currentUser) requestedMode = 'login';
    if (requestedMode === 'add-email' && !currentUser) requestedMode = 'signup';
    openAuth(requestedMode);
    return;
  }

  const closeTrigger = event.target.closest('[data-close-dialog]');
  if (closeTrigger) document.getElementById(closeTrigger.dataset.closeDialog)?.close();
});

[serviceDialog, authDialog].forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});
