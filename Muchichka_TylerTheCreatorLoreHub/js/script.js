const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
const interactiveElements = document.querySelectorAll('a, button, .album-card');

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
