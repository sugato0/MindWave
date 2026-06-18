const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const menuIsOpen = mobileMenu.classList.toggle('open');

    menuButton.classList.toggle('is-open', menuIsOpen);
    menuButton.setAttribute('aria-expanded', String(menuIsOpen));
  });

  mobileMenu.addEventListener('click', event => {
    if (event.target.tagName === 'A') {
      mobileMenu.classList.remove('open');
      menuButton.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

const resizeHeroTitle = () => {
  const heroCard = document.querySelector('.hero-card');
  const heroTitle = document.querySelector('.hero-title');

  if (!heroCard || !heroTitle) {
    return;
  }

  const cardWidth = heroCard.clientWidth;
  let smallestSize = 24;
  let largestSize = Math.max(cardWidth * 0.6, 96);

  heroTitle.style.fontSize = `${smallestSize}px`;

  while (heroTitle.getBoundingClientRect().width < cardWidth && largestSize < cardWidth * 1.4) {
    largestSize *= 1.2;
    heroTitle.style.fontSize = `${largestSize}px`;
  }

  for (let step = 0; step < 18; step += 1) {
    const middleSize = (smallestSize + largestSize) / 2;
    heroTitle.style.fontSize = `${middleSize}px`;

    if (heroTitle.getBoundingClientRect().width <= cardWidth) {
      smallestSize = middleSize;
    } else {
      largestSize = middleSize;
    }
  }

  heroTitle.style.fontSize = `${smallestSize}px`;
};

window.addEventListener('load', resizeHeroTitle);
window.addEventListener('resize', resizeHeroTitle);

if (document.fonts) {
  document.fonts.ready.then(resizeHeroTitle);
}

resizeHeroTitle();
