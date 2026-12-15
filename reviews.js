const apiUrl = "https://vectorsigma.org/briefer/api/v1/reviews?customer=2&lang=fi";

const reviewList = document.getElementById("review-list");
const filterCheckbox = document.getElementById("high-rating-filter");
const reviewStatus = document.getElementById("review-status");

if (reviewList && filterCheckbox && reviewStatus) {
    filterCheckbox.checked = localStorage.getItem("highRatingFilter") === "true";

    async function getReviews() {
        reviewList.textContent = "";
        reviewStatus.textContent = "Ladataan arvosteluja…";
        try {
            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error("Arvostelujen hakeminen epäonnistui");
            }

            const data = await response.json();
            displayReviews(data.items || []);
        } catch (error) {
            console.error("Virhe arvosteluissa:", error);
            reviewStatus.textContent = "Arvosteluja ei voitu ladata tällä hetkellä.";
        }
    }

    function displayReviews(reviews) {
        reviewList.textContent = "";

        reviews.forEach(function (review) {
            const reviewElement = document.createElement("div");
            reviewElement.className = "arvostelu";

            const ratingNum = Math.max(0, Math.min(5, Number(review.rating) || 0));
            reviewElement.dataset.id = review.id;
            reviewElement.dataset.rating = String(ratingNum);

            const stars = document.createElement("p");
            stars.textContent = "★".repeat(ratingNum);
            stars.setAttribute("role", "img");
            stars.setAttribute("aria-label", ratingNum + " / 5 tähteä");

            const text = document.createElement("p");
            text.textContent = review.text;

            const name = document.createElement("p");
            name.textContent = review.name || "Anonyymi";

            reviewElement.appendChild(stars);
            reviewElement.appendChild(text);
            reviewElement.appendChild(name);

            reviewList.appendChild(reviewElement);
        });

        filterReviews();
        if (reviews.length === 0) {
            reviewStatus.textContent = "Arvosteluja ei ole vielä.";
        }
    }

    function filterReviews() {
        const reviews = reviewList.children;

        for (const review of reviews) {
            const rating = Number(review.dataset.rating);

            if (filterCheckbox.checked && rating < 4) {
                review.style.display = "none";
            } else {
                review.style.display = "";
            }
        }

        const kaikki = reviewList.querySelectorAll("[data-rating]");
        if (kaikki.length > 0) {
            const naytossa = Array.from(kaikki).filter(function (r) {
                return r.style.display !== "none";
            });
            reviewStatus.textContent = "Näytetään " + naytossa.length + " / " + kaikki.length + " arvostelua.";
        }
    }

    filterCheckbox.addEventListener("change", function () {
        localStorage.setItem("highRatingFilter", filterCheckbox.checked);
        filterReviews();
    });

    getReviews();
}