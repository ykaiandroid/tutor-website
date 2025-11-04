document.addEventListener("DOMContentLoaded", () => {
	const button = document.querySelector(".navbar__toggle");
	const menu = document.querySelector(".navbar__mobile-menu");
	const navbar = document.querySelector(".navbar");

	// 1. Ginamit ang Generic Selector para sa lahat ng page heading na ino-observe.
	// Titingnan niya muna ang .hero__heading, pag wala, .page-header__title
	const observerTarget =
		document.querySelector(".hero__heading") ||
		document.querySelector(".inner-header__title");

	const options = {
		root: null,
		rootMargin: "-190px 0px 0px 0px", // Pareho pa rin ang offset
		threshold: 0,
	};

	// Mobile Menu Toggle
	button.addEventListener("click", () => {
		menu.classList.toggle("navbar__mobile-menu--active");
	});

	// Observer Callback Function
	const callback = (entries, observer) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) {
				// Kapag nalampasan (Hindi na kita)
				navbar.classList.add("navbar--scroll");
			} else {
				// Kapag nasa taas pa (Kita pa)
				navbar.classList.remove("navbar--scroll");
			}
		});
	};

	// 2. Tinitingnan kung may element ba na ino-observe sa page na ito.
	if (observerTarget) {
		const observer = new IntersectionObserver(callback, options);
		observer.observe(observerTarget);
	}
});

document.querySelector("#year").textContent = new Date().getFullYear();

/**
 * Function para kunin ang kasalukuyang lokasyon ng user.
 * Hahanapin mo ito sa isang button click o pag-load ng page.
 */
function getLocation() {
	// Tinitingnan kung supported ba ng browser ang Geolocation
	if (navigator.geolocation) {
		console.log("Geolocation is supported by this browser.");

		// Ito ang main method na kukuha ng lokasyon
		navigator.geolocation.getCurrentPosition(showPosition, showError);
	} else {
		// Kung hindi supported, magbigay ng feedback
		console.log("Geolocation is not supported by this browser.");
		// Opsyonal: I-update ang isang HTML element para ipakita ang error
		// const output = document.getElementById('location-output');
		// if (output) output.textContent = 'Geolocation not supported.';
	}
}

/**
 * Success Callback: Gagawin ito kapag nakuha ang lokasyon.
 * @param {Position} position - Ang object na naglalaman ng coordinates.
 */
function showPosition(position) {
	const lat = position.coords.latitude;
	const lon = position.coords.longitude;
	console.log(`Latitude: ${lat}, Longitude: ${lon}`); // FIXED: backticks with parenthesis

	// I-update ang iframe src para ipakita ang current location
	const iframe = document.getElementById("liveMapIframe");
	const loading = document.getElementById("mapLoading");

	if (iframe) {
		// O kung gusto mo yung mas simple na version (walang API key pero limited features):
		const simpleSrc = `https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`;

		iframe.src = simpleSrc;
		console.log("Map updated to current location!");

		// I-hide ang loading after map loads
		if (loading) {
			setTimeout(() => {
				loading.style.display = "none";
			}, 1000); // 1 second delay para smooth
		}
	}
}

/**
 * Error Callback
 */
function showError(error) {
	switch (error.code) {
		case error.PERMISSION_DENIED:
			console.error("User denied the request for Geolocation.");
			alert("Please allow location access to see your current location.");
			break;
		case error.POSITION_UNAVAILABLE:
			console.error("Location information is unavailable.");
			alert("Location information is unavailable.");
			break;
		case error.TIMEOUT:
			console.error("The request to get user location timed out.");
			alert("Location request timed out.");
			break;
		default:
			console.error("An unknown error occurred.");
			alert("An error occurred while getting your location.");
			break;
	}
}

// Tawagin pag-load ng page
getLocation();

// document.addEventListener("DOMContentLoaded", () => {
// 	const button = document.querySelector(".navbar__toggle");
// 	const menu = document.querySelector(".navbar__mobile-menu");
// 	const navbar = document.querySelector(".navbar");
// 	const heroHeading = document.querySelector(".hero__heading");
// 	const options = {
// 		root: null,
// 		rootMargin: "-190px 0px 0px 0px",
// 		threshold: 0,
// 	};

// 	button.addEventListener("click", () => {
// 		menu.classList.toggle("navbar__mobile-menu--active");
// 	});

// 	// Observer Callback Function
// 	const callback = (entries, observer) => {
// 		entries.forEach((entry) => {
// 			if (!entry.isIntersecting) {
// 				navbar.classList.add("navbar--scroll");
// 			} else {
// 				navbar.classList.remove("navbar--scroll");
// 			}
// 		});
// 	};

// 	const observer = new IntersectionObserver(callback, options);
// 	observer.observe(heroHeading);
// });
//
// document.querySelector("#year").textContent = new Date().getFullYear();

// window.addEventListener("scroll", () => {
// 	const navbar = document.querySelector(".navbar");

// 	if (window.scrollY > 0) {
// 		navbar.classList.add("navbar--scroll");
// 	} else {
// 		navbar.classList.remove("navbar--scroll");
// 	}
// });
