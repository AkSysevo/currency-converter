const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const resultDisplay = document.getElementById("result");
const convertButton = document.getElementById("convertBtn");

convertButton.addEventListener("click", () => {
    const amount = parseFloat(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (isNaN(amount) || amount <= 0) {
        resultDisplay.textContent = "Lütfen geçerli bir miktar giriniz.";
        return;
    }

    const apiKey = "https://api.exchangerate-api.com/v4/latest/" + from;

    fetch(apiKey)
        .then(res => res.json())
        .then(data => {
            const rate = data.rates[to];
            const converted = (amount * rate).toFixed(2);
            resultDisplay.textContent = `${amount} ${from} = ${converted} ${to}`;
        })
        .catch(error => {
            console.error("Hata oluştu:", error);
            resultDisplay.textContent = "Dönüştürme başarısız oldu.";
        });
});
