// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})();

// filters
const filters = document.querySelectorAll("#filters .filter");
const listings = document.querySelectorAll(".listing-link");

function clearActive() {
    filters.forEach(f => f.classList.remove("active"));
}

function filterListings(category) {
    listings.forEach(listing => {
        if (category === "All" || listing.dataset.category === category) {
            listing.style.display = "block";
        } else {
            listing.style.display = "none";
        }
    });
}

// Event listeners
filters.forEach(filter => {
    filter.addEventListener("click", () => {
        clearActive();
        filter.classList.add("active");
        filterListings(filter.dataset.category);
    });
});

// Show all listings initially
filterListings("All");