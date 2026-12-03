const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
const interactiveElements = document.querySelectorAll('a, button, .album-card');
const themeToggle = document.querySelector('.theme-toggle');

function applyTheme(theme) {
	document.documentElement.dataset.theme = theme;

	if (!themeToggle) {
		return;
	}

	const isDark = theme === 'dark';
	themeToggle.setAttribute('aria-label', isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему');
	themeToggle.setAttribute('aria-pressed', String(isDark));
	themeToggle.querySelector('.theme-toggle-icon')?.replaceChildren(document.createTextNode(isDark ? '☀' : '◐'));
}

const savedTheme = localStorage.getItem('tlh-theme');
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

themeToggle?.addEventListener('click', () => {
	const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
	applyTheme(nextTheme);
	localStorage.setItem('tlh-theme', nextTheme);
});

function toggleMenu() {
	if (!navigation || !menuToggle) {
		return;
	}

	const isOpen = navigation.classList.toggle('is-open');

	menuToggle.setAttribute('aria-expanded', String(isOpen));
	menuToggle.setAttribute('aria-label', isOpen ? 'Закрити меню' : 'Відкрити меню');
}

if (menuToggle && navigation) {
	menuToggle.addEventListener('click', toggleMenu);
}

navigation?.querySelectorAll('a').forEach((link) => {
	link.addEventListener('click', () => {
		navigation.classList.remove('is-open');
		menuToggle?.setAttribute('aria-expanded', 'false');
		menuToggle?.setAttribute('aria-label', 'Відкрити меню');
	});
});

document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && navigation?.classList.contains('is-open')) {
		navigation.classList.remove('is-open');
		menuToggle?.setAttribute('aria-expanded', 'false');
		menuToggle?.focus();
	}
});

const searchInput = document.querySelector('.search-bar input');

if (searchInput) {
	searchInput.addEventListener('input', () => {
		const query = searchInput.value.trim().toLocaleLowerCase('uk');
		const searchableCards = document.querySelectorAll('.card, .album-card');

		searchableCards.forEach((card) => {
			const matches = card.textContent?.toLocaleLowerCase('uk').includes(query);
			card.closest('.swiper-slide')?.toggleAttribute('hidden', !matches);
			card.toggleAttribute('hidden', !matches);
		});
	});
}

function initializeEntranceAnimations() {
	const entranceElements = document.querySelectorAll(
		'.header, .hero-image, .main-title, .main-subtitle, .cards-section, ' +
		'.discography-title, .discography-shell, .gallery-top-banner, ' +
		'.gallery-showcase, .biography-hero, .biography-content'
	);

	entranceElements.forEach((element) => {
		element.classList.add('entrance-animation');
	});

	setTimeout(() => {
		entranceElements.forEach((element) => {
			element.classList.add('is-visible');
		});
	}, 100);
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initializeEntranceAnimations, { once: true });
} else {
	initializeEntranceAnimations();
}

interactiveElements.forEach((element) => {
	element.addEventListener('click', () => {
		element.classList.remove('is-pressed');
		void element.offsetWidth;
		element.classList.add('is-pressed');

		setTimeout(() => {
			element.classList.remove('is-pressed');
		}, 300);
	});
});

const albumCarousel = document.querySelector('.album-carousel');

if (albumCarousel && typeof Swiper !== 'undefined') {
	new Swiper(albumCarousel, {
		slidesPerView: 1.15,
		spaceBetween: 14,
		slidesPerGroup: 1,
		touchRatio: 1,
		grabCursor: true,
		keyboard: {
			enabled: true,
		},
		a11y: {
			enabled: true,
			prevSlideMessage: 'Попередній альбом',
			nextSlideMessage: 'Наступний альбом',
		},
		pagination: {
			el: albumCarousel.querySelector('.album-carousel-pagination'),
			type: 'bullets',
			clickable: true,
		},
		navigation: {
			nextEl: albumCarousel.querySelector('.swiper-button-next'),
			prevEl: albumCarousel.querySelector('.swiper-button-prev'),
		},
		breakpoints: {
			480: {
				slidesPerView: 2,
				spaceBetween: 16,
			},
			768: {
				slidesPerView: 3,
				spaceBetween: 18,
			},
			1100: {
				slidesPerView: 4,
				spaceBetween: 18,
			},
		},
	});
}
