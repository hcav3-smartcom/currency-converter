const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");
const currencyInput = document.querySelector(".currency-input");
const currencyValueToConvert = document.querySelector(".currency-value-to-convert");
const currencyValueConverted = document.querySelector(".currency-value");
const rateInfo = document.querySelector(".rate-info");

// API pública e gratuita de cotações (AwesomeAPI), sem necessidade de chave
const API_URL = "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL";

// Formato de exibição de cada moeda
const currencies = {
    USD: { name: "Dollar", image: "./assets/dolar.png", locale: "en-US" },
    EUR: { name: "Euro", image: "./assets/euro.png", locale: "de-DE" },
    GBP: { name: "Libra", image: "./assets/libra.png", locale: "en-GB" },
    BTC: { name: "Bitcoin", image: "./assets/bitcoin.png", locale: "en-US", maximumFractionDigits: 8 }
};

// Busca as cotações atuais de todas as moedas em relação ao Real
async function getExchangeRates() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`Erro na API: ${response.status}`);
    }

    const data = await response.json();

    return {
        USD: { value: Number(data.USDBRL.bid), updatedAt: data.USDBRL.create_date },
        EUR: { value: Number(data.EURBRL.bid), updatedAt: data.EURBRL.create_date },
        GBP: { value: Number(data.GBPBRL.bid), updatedAt: data.GBPBRL.create_date },
        BTC: { value: Number(data.BTCBRL.bid), updatedAt: data.BTCBRL.create_date }
    };
}

function formatCurrency(value, currencyCode) {
    const { locale, maximumFractionDigits } = currencies[currencyCode];

    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency: currencyCode,
        maximumFractionDigits
    }).format(value);
}

function formatReal(value) {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(value);
}

// Converte "2026-12-24 09:30:30" em "24/12/2026 às 09:30"
function formatDate(dateText) {
    const [date, time] = dateText.split(" ");
    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year} às ${time.slice(0, 5)}`;
}

function showMessage(text, isError = false) {
    rateInfo.textContent = text;
    rateInfo.classList.toggle("error", isError);
}

function setLoading(isLoading) {
    convertButton.disabled = isLoading;
    convertButton.textContent = isLoading ? "Converting..." : "Convert";
}

async function convertCurrency() {
    const inputCurrencyValue = Number(currencyInput.value);
    const selectedCurrency = currencySelect.value;

    if (currencyInput.value === "" || inputCurrencyValue <= 0) {
        showMessage("Digite um valor maior que zero para converter.", true);
        return;
    }

    setLoading(true);
    showMessage("Buscando cotação atual...");

    try {
        const rates = await getExchangeRates();
        const rate = rates[selectedCurrency];

        currencyValueToConvert.textContent = formatReal(inputCurrencyValue);
        currencyValueConverted.textContent = formatCurrency(inputCurrencyValue / rate.value, selectedCurrency);

        showMessage(`1 ${selectedCurrency} = ${formatReal(rate.value)} · cotação de ${formatDate(rate.updatedAt)}`);
    } catch (error) {
        console.error(error);
        currencyValueToConvert.textContent = formatReal(inputCurrencyValue);
        currencyValueConverted.textContent = "—";
        showMessage("Não foi possível buscar a cotação agora. Verifique sua conexão e tente novamente.", true);
    } finally {
        setLoading(false);
    }
}

function changeCurrency() {
    const selectedCurrency = currencySelect.value;
    const currencyName = document.getElementById("currencyName");
    const currencyImage = document.querySelector(".currency-img");

    currencyName.textContent = currencies[selectedCurrency].name;
    currencyImage.src = currencies[selectedCurrency].image;

    if (currencyInput.value !== "") {
        convertCurrency();
    } else {
        currencyValueConverted.textContent = formatCurrency(0, selectedCurrency);
    }
}

currencySelect.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertCurrency);
currencyInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") convertCurrency();
});
