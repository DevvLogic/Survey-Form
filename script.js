
const form = document.getElementById("survey-form");
form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Thank you for completing the survey!");

    form.reset();
});