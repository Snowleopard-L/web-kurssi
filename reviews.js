
const apiUrl = "https://vectorsigma.org/briefer/api/v1/reviews?customer=2&lang=fi";

const reviewList = document.getElementById("review-list");
const filterCheckbox = document.getElementById("high-rating-filter");


filterCheckbox.checked = localStorage.getItem("highRatingFilter") === "true";


async function getReviews() {
    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Arvostelujen hakeminen epäonnistui");
        }

        const data = await response.json();

        displayReviews(data.items);

    } catch (error) {
        console.error("Virhe arvosteluissa:", error);
        reviewList.textContent = "Arvosteluja ei voitu ladata tällä hetkellä.";
    }
}

function displayReviews(reviews) {
    reviewList.innerHTML = "";

    reviews.forEach(review => {
        const reviewElement = document.createElement("div");

        reviewElement.dataset.id = review.id;
        reviewElement.dataset.rating = review.rating;

        const stars = document.createElement("p");
        stars.textContent = "★".repeat(review.rating);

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
}

function filterReviews() { // suodatus
    const reviews = reviewList.children;

    for (const review of reviews) {
        const rating = Number(review.dataset.rating);

        if (filterCheckbox.checked && rating < 4) {
            review.style.display = "none";
        } else {
            review.style.display = "";
        }
    }
}

// Tallennetaan käyttäjän valinta
filterCheckbox.addEventListener("change", function() {
    localStorage.setItem("highRatingFilter", filterCheckbox.checked);
    filterReviews();
});

getReviews();
