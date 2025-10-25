document.addEventListener("DOMContentLoaded", () => {
	const button = document.querySelector(".navbar__toggle");
	const menu = document.querySelector(".navbar__mobile-menu");

	button.addEventListener("click", () => {
		menu.classList.toggle("navbar__mobile-menu--active");
	});
});
