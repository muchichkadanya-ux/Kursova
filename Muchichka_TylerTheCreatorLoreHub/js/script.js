const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
const interactiveElements = document.querySelectorAll('a, button');

function toggleMenu() {
	const isOpen = navigation.classList.toggle('is-open');

	menuToggle.setAttribute('aria-expanded', String(isOpen));
	menuToggle.setAttribute('aria-label', isOpen ? 'Закрити меню' : 'Відкрити меню');
}

menuToggle.addEventListener('click', toggleMenu);

interactiveElements.forEach((element) => {
	element.addEventListener('click', (event) => {
		event.preventDefault();
		element.classList.remove('is-pressed');
		void element.offsetWidth;
		element.classList.add('is-pressed');

		setTimeout(() => {
			element.classList.remove('is-pressed');
		}, 300);
	});
});
