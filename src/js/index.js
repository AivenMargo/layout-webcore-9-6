import '../scss/style.scss'
import Swiper from 'swiper/bundle';
import 'swiper/swiper-bundle.css';

const menu = document.querySelector('.services-page__menu')
const burgerButton = document.querySelector('.burger-button')
const burgerImg = document.querySelector('.burger-button img')
const headerRight = document.querySelectorAll('.header-right')
const overlay = document.querySelector('.overlay')

burgerButton.onclick = function () {
  menu.classList.toggle('menu-open')
  overlay.classList.toggle('hidden')
  if (menu.classList.contains('menu-open')) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

overlay.onclick = function () {
  menu.classList.toggle('menu-open')
  overlay.classList.toggle('hidden')
  if (menu.classList.contains('menu-open')) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const crossButton = document.querySelector('.cross-button')

crossButton.onclick = function () {
  menu.classList.toggle('menu-open')
  overlay.classList.toggle('hidden')
  if (menu.classList.contains('menu-open')) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const readMoreButton = document.querySelector(
  '.services-page__read-more-button'
)
const mainText = document.querySelector('.services-page__welcome-text')
const myImage = document.getElementById('readMoreImg')

readMoreButton.onclick = function () {
  mainText.classList.toggle('cover')
  if (readMoreButton.textContent == 'Читать далее') {
    readMoreButton.textContent = 'Скрыть'
  } else {
    readMoreButton.textContent = 'Читать далее'
  }
  if (myImage.style.transform == 'rotate(180deg)') {
    myImage.style.transform = 'rotate(360deg)'
  } else {
    myImage.style.transform = 'rotate(180deg)'
  }
}

let swiper1, swiper2, swiper3, swiper4

const initSwiper = () => {
  swiper1 = new Swiper('.swiper1', {
    direction: 'horizontal',
    spaceBetween: 10,
    slidesPerView: 'auto'
  })

  swiper2 = new Swiper('.swiper2', {
    direction: 'horizontal',
    spaceBetween: 16,
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination'
    }
  })

  swiper3 = new Swiper('.swiper3', {
    direction: 'horizontal',
    spaceBetween: 16,
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination'
    }
  })

  swiper4 = new Swiper('.swiper4', {
    direction: 'horizontal',
    spaceBetween: 16,
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination'
    }
  })
}

if (window.innerWidth <= 768) {
  initSwiper()
}

const mediaQuery = window.matchMedia(`(max-width: 768px)`)
mediaQuery.addEventListener('change', () => {
  if (window.innerWidth <= 768) {
    initSwiper()
  } else {
    swiper1.destroy(true, true)
    swiper2.destroy(true, true)
    swiper3.destroy(true, true)
    swiper4.destroy(true, true)
  }
})

const brandSlides = document.querySelectorAll('.swiper2 .swiper-slide')
const showAllBrands = document.querySelector('.show-all-brands')

const showAllBrandsImg = document.getElementById('showAllBrandsImg')
let brandsOpen = false

showAllBrands.onclick = function () {
  if (!brandsOpen) {
    brandSlides.forEach((slide) => slide.classList.remove('hidden'))
    brandsOpen = true
    showAllBrands.querySelector('span').textContent = 'Скрыть'
  } else {
    brandSlides.forEach((slide, index) => {
      if (index >= 6) slide.classList.add('hidden')
    })
    brandsOpen = false
    showAllBrands.querySelector('span').textContent = 'Показать все'
  }
  if (showAllBrandsImg.style.transform == 'rotate(180deg)') {
    showAllBrandsImg.style.transform = 'rotate(360deg)'
  } else {
    showAllBrandsImg.style.transform = 'rotate(180deg)'
  }
}

const repairSlides = document.querySelectorAll('.swiper3 .swiper-slide')
const showAllRepair = document.querySelector('.show-all-repair')

if (window.innerWidth >= 1440) {
  brandSlides.forEach((slide, index) => {
    if (index >= 8) slide.classList.add('hidden')
  })
  repairSlides.forEach((slide, index) => {
    if (index >= 4) slide.classList.add('hidden')
  })
} else if (window.innerWidth >= 768) {
  brandSlides.forEach((slide, index) => {
    if (index >= 6) slide.classList.add('hidden')
  })
  repairSlides.forEach((slide, index) => {
    if (index >= 3) slide.classList.add('hidden')
  })
}

const showAllRepairImg = document.getElementById('showAllRepairImg')
let repairOpen = false

showAllRepair.onclick = function () {
  if (!repairOpen) {
    repairSlides.forEach((slide) => slide.classList.remove('hidden'))
    repairOpen = true
    showAllRepair.querySelector('span').textContent = 'Скрыть'
  } else {
    repairSlides.forEach((slide, index) => {
      if (index >= 3) slide.classList.add('hidden')
    })
    repairOpen = false
    showAllRepair.querySelector('span').textContent = 'Показать все'
  }
  if (showAllRepairImg.style.transform == 'rotate(180deg)') {
    showAllRepairImg.style.transform = 'rotate(360deg)'
  } else {
    showAllRepairImg.style.transform = 'rotate(180deg)'
  }
}

if (window.innerWidth >= 1440) {
  menu.style.transition = 'none'
  menu.classList.add('menu-open')
  setTimeout(() => (menu.style.transition = ''), 50)
}

const desktopQuery = window.matchMedia(`(max-width: 1440px)`)
desktopQuery.addEventListener('change', () => {
  if (window.innerWidth < 1440) {
    menu.classList.remove('menu-open')
    overlay.classList.add('hidden')
    document.body.style.overflow = ''
  } else {
    menu.style.transition = 'none'
    menu.classList.add('menu-open')
    setTimeout(() => (menu.style.transition = ''), 50)
  }
})