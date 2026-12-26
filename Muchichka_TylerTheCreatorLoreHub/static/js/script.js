const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
const interactiveElements = document.querySelectorAll('a, button, .album-card, .gallery-card');
const themeToggle = document.querySelector('.theme-toggle');
const heroImage = document.querySelector('.hero-image');

function applyTheme(theme) {
	document.documentElement.dataset.theme = theme;

	if (heroImage) {
		const source = theme === 'dark' ? heroImage.dataset.darkSrc : heroImage.dataset.lightSrc;
		if (source) {
			heroImage.src = source;
		}
	}

	if (!themeToggle) {
		return;
	}

	const isDark = theme === 'dark';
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
		'.gallery-showcase, .gallery-card, .biography-hero, .biography-content'
	);

	entranceElements.forEach((element) => {
		element.classList.add('entrance-animation');
	});

	document.querySelectorAll('.gallery-card').forEach((card) => {
		card.classList.add('gallery-card-enter');
		const removeEntryAnimation = (event) => {
			if (event.animationName.startsWith('gallery-card-enter')) {
				card.classList.remove('gallery-card-enter');
				card.removeEventListener('animationend', removeEntryAnimation);
			}
		};
		card.addEventListener('animationend', removeEntryAnimation);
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
	function pressElement() {
		element.classList.remove('is-pressed');
		void element.offsetWidth;
		element.classList.add('is-pressed');

		setTimeout(() => {
			element.classList.remove('is-pressed');
		}, 300);
	}

	element.addEventListener('click', pressElement);

	if (element.classList.contains('gallery-card')) {
		element.addEventListener('keydown', (event) => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				pressElement();
			}
		});
	}
});

