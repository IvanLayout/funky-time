// Ширина окна для ресайза
WW = window.innerWidth || document.clientWidth || document.querySelector('body')[0].clientWidth

document.addEventListener('DOMContentLoaded', () =>{
	// Есть ли поддержка тач событий или это apple устройство
	if (!is_touch_device() && !navigator.platform.match(/(Mac|iPhone|iPod|iPad)/i)) {
		document.documentElement.classList.add('custom_scroll')
	}

	// Ленивая загрузка
	const boxes = document.querySelectorAll('.lazyload, .animate')

	function scrollTracking(entries) {
		for (const entry of entries) {
			if (entry.intersectionRatio >= 0.2 && !entry.target.classList.contains('loaded')) {
				entry.target.src = entry.target.getAttribute('data-src')
				entry.target.classList.add('loaded')
			}

			if (entry.intersectionRatio >= 0.2 && entry.target.classList.contains('animate')) {
				entry.target.classList.add('animated')
			}
		}
	}

	const observer = new IntersectionObserver(scrollTracking, {
		threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
	})

	boxes.forEach(element => observer.observe(element))

	// Мини всплывающие окна
	document.querySelectorAll('.mini-modal__btn').forEach(item => {
		item.addEventListener('click', (e) => {
			e.preventDefault();

			const parent = item.closest('.mini-modal')

			if (item.classList.contains('active')) {
				item.classList.remove('active')
				parent.querySelector('.mini-modal__modal').classList.remove('active')

				if (is_touch_device()) document.querySelector('body').style.cursor = 'default'
			} else {
				document.querySelectorAll('.mini-modal__btn').forEach(item => {
					item.classList.remove('active')
				})
				document.querySelectorAll('.mini-modal__modal').forEach(item => {
					item.classList.remove('active')
				})

				item.classList.add('active')
				parent.querySelector('.mini-modal__modal').classList.add('active')

				if (is_touch_device()) document.querySelector('body').style.cursor = 'pointer'
			}
		})
	})

	// Закрываем всплывашку при клике за её пределами
	document.addEventListener('click', (e) => {
		if ( !e.target.closest('.mini-modal') ) {
			document.querySelectorAll('.mini-modal__modal').forEach(item => {
				item.classList.remove('active')
			})

			document.querySelectorAll('.mini-modal__btn').forEach(item => {
				item.classList.remove('active')
			})

			if (is_touch_device()) document.querySelector('body').style.cursor = 'default'
		}
	})

	// Моб. меню
	const menuOpenBtn = document.querySelector('.mob-menu-btn')

	menuOpenBtn.addEventListener('click', e => {
		e.preventDefault()

		menuOpenBtn.classList.toggle('active')
		document.querySelector('body').classList.toggle('menu-open')
		document.querySelector('.header__menu').classList.toggle('show')
	})

	// Плавная прокрутка к якорю
	const scrollBtns = document.querySelectorAll('.scroll-btn')

	if (scrollBtns) {
		scrollBtns.forEach(element => {
			element.addEventListener('click', e => {
				e.preventDefault()

				const anchor = element.getAttribute('data-anchor'),
					  topOffset = document.querySelector('.header').clientHeight,
					  elementPosition = document.querySelector(anchor).getBoundingClientRect().top,
					  offsetPosition = elementPosition - topOffset;

				window.scrollBy({
					top: offsetPosition,
					behavior: 'smooth'
				});

				// document.querySelector(anchor).scrollIntoView({
				// 	behavior: 'smooth',
				// 	block: 'start'
				// }, 1000)

				menuOpenBtn.classList.remove('active')
				document.querySelector('body').classList.remove('menu-open')
				document.querySelector('.header__menu').classList.remove('show')
			})
		})
	}

	// Моб. версия
	fakeResize = false
	fakeResize2 = true

	if (document.body.clientWidth < 360) {
		document.getElementsByTagName('meta')['viewport'].content = 'width=360, user-scalable=no'
	}
});

window.addEventListener('resize', function () {
	let windowW = window.outerWidth

	if (typeof WW !== 'undefined' && WW != windowW) {
		// Перезапись ширины окна
		WW = window.innerWidth || document.clientWidth || document.querySelector('body')[0].clientWidth

		// Моб. версия
		if (!fakeResize) {
			fakeResize = true
			fakeResize2 = false

			document.getElementsByTagName('meta')['viewport'].content = 'width=device-width, initial-scale=1, maximum-scale=1'
		}

		if (!fakeResize2) {
			fakeResize2 = true

			if (windowW < 360) document.getElementsByTagName('meta')['viewport'].content = 'width=360, user-scalable=no'
		} else {
			fakeResize = false
			fakeResize2 = true
		}
	}
})

window.addEventListener('scroll', function () {
	if (window.pageYOffset > 0) {
		document.querySelector('.header').classList.add('fixed')
	} else {
		document.querySelector('.header').classList.remove('fixed')
	}
})


const is_touch_device = () => !!('ontouchstart' in window)