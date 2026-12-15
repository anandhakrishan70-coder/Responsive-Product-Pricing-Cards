
// ===================================
// PROJECT 03 - PRICING CARDS
// AK Developer
// ===================================


// Get billing buttons
const buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
};


// Get all pricing elements
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");


// Function to update pricing
function setPeriod(period) {

    // Update all prices
    prices.forEach(function(price) {

        price.textContent = "$" + price.dataset[period];

    });


    // Update billing labels
    units.forEach(function(unit) {

        unit.textContent =
            period === "monthly"
            ? "per month"
            : "per year";

    });


    // Update active buttons and accessibility
    Object.keys(buttons).forEach(function(key) {

        const isActive = key === period;

        buttons[key].classList.toggle("active", isActive);

        buttons[key].setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

}


// Monthly button event
buttons.monthly.addEventListener("click", function() {

    setPeriod("monthly");

});


// Yearly button event
buttons.yearly.addEventListener("click", function() {

    setPeriod("yearly");

});


// Default billing period
setPeriod("monthly");

