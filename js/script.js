document.addEventListener("DOMContentLoaded", () => {
	const button = document.querySelector(".navbar__toggle");
	const menu = document.querySelector(".navbar__mobile-menu");
	const navbar = document.querySelector(".navbar");
	const heroHeading = document.querySelector(".hero__heading");
	const options = {
		root: null,
		rootMargin: "-190px 0px 0px 0px",
		threshold: 0,
	};

	button.addEventListener("click", () => {
		menu.classList.toggle("navbar__mobile-menu--active");
	});

	// Observer Callback Function
	const callback = (entries, observer) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) {
				navbar.classList.add("navbar--scroll");
			} else {
				navbar.classList.remove("navbar--scroll");
			}
		});
	};

	const observer = new IntersectionObserver(callback, options);
	observer.observe(heroHeading);
});

document.querySelector("#year").textContent = new Date().getFullYear();

// window.addEventListener("scroll", () => {
// 	const navbar = document.querySelector(".navbar");

// 	if (window.scrollY > 0) {
// 		navbar.classList.add("navbar--scroll");
// 	} else {
// 		navbar.classList.remove("navbar--scroll");
// 	}
// });
