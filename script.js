const ageInput = document.getElementById("ageInput");
const checkButton = document.getElementById("checkButton");
const resultDiv = document.getElementById("result");
checkButton.addEventListener("click", function(event) {
    const age = parseInt(ageInput.value);
    if (isNaN(age)) {
        resultDiv.textContent = "Por favor, digite uma idade válida.";
    } else if (age >= 18) {
        resultDiv.textContent = "Você é maior de idade penal.";
    } else {
        resultDiv.textContent = "Você não é maior de idade penal.";
    }
    event.preventDefault();
});