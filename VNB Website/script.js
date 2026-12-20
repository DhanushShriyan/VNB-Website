const pageLoader = document.querySelector('.page-loader');
const loaderStartedAt = performance.now();
let loaderDismissed = false;
function dismissPageLoader() {
  if (loaderDismissed) return;
  loaderDismissed = true;
  const remainingShowTime = Math.max(0, 650 - (performance.now() - loaderStartedAt));
  window.setTimeout(() => {
    pageLoader.classList.add('is-dismissed');
    document.body.classList.remove('page-loading');
  }, remainingShowTime);
}
window.addEventListener('load', dismissPageLoader, { once: true });
window.setTimeout(dismissPageLoader, 1500);
if (document.readyState === 'complete') dismissPageLoader();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open', !expanded);
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
});

document.querySelectorAll('.range-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.range-tab').forEach((item) => {
      item.classList.toggle('active', item === tab);
      item.setAttribute('aria-selected', String(item === tab));
    });
    const filter = tab.dataset.filter;
    document.querySelectorAll('.catalog-grid article').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const galleryCards = [...document.querySelectorAll('.gallery-item')];
const galleryMore = document.querySelector('.gallery-more');
const galleryEmpty = document.querySelector('.gallery-empty');
let galleryFilter = 'all';
let galleryLimit = 8;
function updateGallery() {
  const matching = galleryCards.filter((card) => galleryFilter === 'all' || card.dataset.category === galleryFilter);
  galleryCards.forEach((card) => {
    card.hidden = !matching.includes(card) || matching.indexOf(card) >= galleryLimit;
  });
  galleryEmpty.hidden = matching.length > 0;
  galleryMore.hidden = matching.length <= galleryLimit;
}
document.querySelectorAll('.gallery-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.gallery-tab').forEach((item) => {
      item.classList.toggle('active', item === tab);
      item.setAttribute('aria-selected', String(item === tab));
    });
    galleryFilter = tab.dataset.galleryFilter;
    galleryLimit = 8;
    updateGallery();
  });
});
galleryMore.addEventListener('click', () => {
  galleryLimit += 8;
  updateGallery();
});
updateGallery();

document.querySelectorAll('.product-info>a').forEach((link, index) => {
  link.addEventListener('click', () => {
    const tab = document.querySelector(`.range-tab[data-filter="${index === 2 ? 'door' : 'window'}"]`);
    document.querySelectorAll('.range-tab').forEach((item) => {
      item.classList.toggle('active', item === tab);
      item.setAttribute('aria-selected', String(item === tab));
    });
    document.querySelectorAll('.catalog-grid article').forEach((card) => {
      card.hidden = tab.dataset.filter !== 'all' && card.dataset.filter !== tab.dataset.filter;
    });
  });
});

const revealItems = document.querySelectorAll('.intro-grid, .section-heading, .product-card, .benefit-list article, .story-grid, .mission-grid, .catalog-grid article, .process-grid article, .gallery-item, .faq-list details, .location-grid article');
revealItems.forEach((item) => item.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('in-view'));
}

// Let visitors open the hero window and explore the glass reflection.
const heroPortal = document.querySelector('.hero-portal');
const portalSash = document.querySelector('.portal-sash');
if (portalSash) {
  portalSash.addEventListener('click', () => {
    const opened = portalSash.getAttribute('aria-pressed') !== 'true';
    portalSash.setAttribute('aria-pressed', String(opened));
    portalSash.setAttribute('aria-label', opened ? 'Slide the right window panel closed' : 'Slide the right window panel open');
    portalSash.querySelector('.sash-sr-label').textContent = opened ? 'Close the window' : 'Open the window';
  });
}

if (heroPortal && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let pointerFrame = 0;
  heroPortal.addEventListener('pointermove', (event) => {
    if (pointerFrame) return;
    pointerFrame = window.requestAnimationFrame(() => {
      const bounds = heroPortal.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      heroPortal.style.setProperty('--pointer-x', x.toFixed(3));
      heroPortal.style.setProperty('--pointer-y', y.toFixed(3));
      pointerFrame = 0;
    });
  });
  heroPortal.addEventListener('pointerleave', () => {
    heroPortal.style.setProperty('--pointer-x', '0');
    heroPortal.style.setProperty('--pointer-y', '0');
  });
}

const quoteForm = document.querySelector('#quote-form');
quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = encodeURIComponent([
    'Hello VNB Industries, I would like a free consultation/quote.',
    `Name: ${form.get('name')}`,
    `Email: ${form.get('email')}`,
    `Mobile: ${form.get('phone')}`,
    `Interested in: ${form.get('interest')}`,
    '',
    `Message: ${form.get('message') || '(not provided)'}`
  ].join('\n'));
  document.querySelector('.form-feedback').textContent = 'Opening WhatsApp with your enquiry. Tap Send there to reach VNB.';
  window.location.href = `https://wa.me/919702228008?text=${message}`;
});

const productDialog = document.querySelector('.product-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogDescription = document.querySelector('.dialog-description');
const dialogQuote = document.querySelector('.dialog-quote');
document.querySelectorAll('.catalog-grid article').forEach((card) => {
  const productName = card.querySelector('h3').textContent.toLowerCase();
  const illustrationType = /arched|round/.test(productName) ? 'arched'
    : /louver/.test(productName) ? 'louver'
    : /corner|bay/.test(productName) ? 'bay'
    : /mesh/.test(productName) ? 'mesh'
    : /4 track/.test(productName) ? 'track-four'
    : /3 track/.test(productName) ? 'track-three'
    : /2 track/.test(productName) ? 'track-two'
    : /vertical sliding/.test(productName) ? 'vertical'
    : /ventilation|bathroom/.test(productName) ? 'vent'
    : /top hung|tilt and turn/.test(productName) ? 'tilt'
    : /casement|georgian bar/.test(productName) ? 'casement'
    : /french|georgian/.test(productName) ? 'french'
    : /sliding & folding/.test(productName) ? 'folding'
    : /office partition/.test(productName) ? 'partition'
    : /aluminium/.test(productName) ? 'slim'
    : /fixed/.test(productName) ? 'fixed'
    : card.dataset.category === 'door' ? 'door' : 'custom';
  const illustration = document.createElement('span');
  illustration.className = `catalog-illustration art-${illustrationType}`;
  illustration.setAttribute('aria-hidden', 'true');
  illustration.innerHTML = '<span></span><span></span><span></span><span></span>';
  card.prepend(illustration);

  const viewButton = document.createElement('button');
  viewButton.type = 'button';
  viewButton.className = 'catalog-view';
  viewButton.textContent = 'View details ↗';
  viewButton.addEventListener('click', () => {
    dialogTitle.textContent = card.querySelector('h3').textContent;
    dialogDescription.textContent = card.querySelector('p').textContent;
    const interest = quoteForm.elements.interest;
    const category = card.dataset.category;
    interest.value = category === 'door' ? 'uPVC doors' : category === 'system' ? 'Aluminium windows & doors' : 'uPVC windows';
    productDialog.showModal();
  });
  card.append(viewButton);
});
productDialog.querySelector('.dialog-close').addEventListener('click', () => productDialog.close());
dialogQuote.addEventListener('click', () => productDialog.close());
productDialog.addEventListener('click', (event) => {
  if (event.target === productDialog) productDialog.close();
});

