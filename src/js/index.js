import '../scss/style.scss';

const menu = document.querySelector('.services-page__menu');
const burgerButton = document.querySelector('.burger-button');
const burgerImg = document.querySelector('.burger-button img');
const headerRight = document.querySelectorAll('.header-right');
const overlay = document.querySelector('.overlay');

burgerButton.onclick = function () {
  menu.classList.toggle('hidden');
  overlay.classList.toggle('hidden');
  if (menu.classList.contains('hidden')) {
    document.body.style.overflow = '';
  } else {
    document.body.style.overflow = 'hidden';
  }
};

overlay.onclick = function () {
  menu.classList.toggle('hidden');
  overlay.classList.toggle('hidden');
  if (menu.classList.contains('hidden')) {
    document.body.style.overflow = '';
  } else {
    document.body.style.overflow = 'hidden';
  }
};

const crossButton = document.querySelector('.cross-button');

crossButton.onclick = function () {
  menu.classList.toggle('hidden');
  overlay.classList.toggle('hidden');
  if (menu.classList.contains('hidden')) {
    document.body.style.overflow = '';
  } else {
    document.body.style.overflow = 'hidden';
  }
};

const readMoreButton = document.querySelector('.services-page__read-more-button');
const mainText = document.querySelector('.services-page__welcome-text');
const myImage = document.getElementById('readMoreImg');

readMoreButton.onclick = function () {
  mainText.classList.toggle('cover');
  if (readMoreButton.textContent == 'Читать далее') {
    readMoreButton.textContent = 'Скрыть';
  } else {
    readMoreButton.textContent = 'Читать далее';
  }
  if (myImage.style.transform == 'rotate(180deg)') {
    myImage.style.transform = 'rotate(360deg)';
  } else {
    myImage.style.transform = 'rotate(180deg)';
  }
};

let swiper1, swiper2, swiper3, swiper4;

const initSwiper = () => {
  swiper1 = new Swiper('.swiper1', {
    direction: 'horizontal',
    spaceBetween: 10,
    slidesPerView: 'auto',
  });

  swiper2 = new Swiper('.swiper2', {
    direction: 'horizontal',
    spaceBetween: 16,
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
    },
  });

  swiper3 = new Swiper('.swiper3', {
    direction: 'horizontal',
    spaceBetween: 16,
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
    },
  });

  swiper4 = new Swiper('.swiper4', {
    direction: 'horizontal',
    spaceBetween: 16,
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
    },
  });
};

if (window.innerWidth <= 768) {
  initSwiper();
}

const mediaQuery = window.matchMedia(`(max-width: 768px)`);
mediaQuery.addEventListener('change', () => {
  if (window.innerWidth <= 768) {
    initSwiper();
  } else {
    swiper1.destroy(true, true);
    swiper2.destroy(true, true);
    swiper3.destroy(true, true);
    swiper4.destroy(true, true);
  }
});

const brandSlides = document.querySelectorAll('.swiper2 .swiper-slide');
const showAllBrands = document.querySelector('.show-all-brands');

// if (window.innerWidth >= 768) {
//   brandSlides.forEach((slide, index) => {
//     if (index >= 6) slide.classList.add('hidden');
//   });
// }

showAllBrands.onclick = function () {
  if (showAllBrands.textContent === 'Показать все') {
    brandSlides.forEach((slide) => slide.classList.remove('hidden'));
    showAllBrands.textContent = 'Скрыть';
  } else {
    brandSlides.forEach((slide, index) => {
      if (index >= 6) slide.classList.add('hidden');
    });
    showAllBrands.textContent = 'Показать все';
  }
};

const repairSlides = document.querySelectorAll('.swiper3 .swiper-slide');
const showAllRepair = document.querySelector('.show-all-repair');

// if (window.innerWidth >= 768) {
//   repairSlides.forEach((slide, index) => {
//     if (index >= 3) slide.classList.add('hidden');
//   });
// }

if (window.innerWidth >= 1440) {
  brandSlides.forEach((slide, index) => {
    if (index >= 8) slide.classList.add('hidden');
  });
  repairSlides.forEach((slide, index) => {
    if (index >= 4) slide.classList.add('hidden');
  });
} else if (window.innerWidth >= 768) {
  brandSlides.forEach((slide, index) => {
    if (index >= 6) slide.classList.add('hidden');
  });
  repairSlides.forEach((slide, index) => {
    if (index >= 3) slide.classList.add('hidden');
  });
}

showAllRepair.onclick = function () {
  if (showAllRepair.textContent === 'Показать все') {
    repairSlides.forEach((slide) => slide.classList.remove('hidden'));
    showAllRepair.textContent = 'Скрыть';
  } else {
    repairSlides.forEach((slide, index) => {
      if (index >= 3) slide.classList.add('hidden');
    });
    showAllRepair.textContent = 'Показать все';
  }
};

if (window.innerWidth >= 1440) {
  menu.classList.remove('hidden');
}
