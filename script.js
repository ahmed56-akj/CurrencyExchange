// 1. Countries aur unke Codes ki List
const country_list = {
    "AED": "United Arab Emirates", "AFN": "Afghanistan", "ALL": "Albania", "AMD": "Armenia",
    "ANG": "Netherlands Antilles", "AOA": "Angola", "ARS": "Argentina", "AUD": "Australia",
    "AZN": "Azerbaijan", "BAM": "Bosnia-Herzegovina", "BBD": "Barbados", "BDT": "Bangladesh",
    "BGN": "Bulgaria", "BHD": "Bahrain", "BIF": "Burundi", "BMD": "Bermuda", "BND": "Brunei",
    "BOB": "Bolivia", "BRL": "Brazil", "BSD": "Bahamas", "BTC": "Bitcoin", "BTN": "Bhutan",
    "BWP": "Botswana", "BYN": "Belarus", "BZD": "Belize", "CAD": "Canada", "CDF": "Congo",
    "CHF": "Switzerland", "CLP": "Chile", "CNY": "China", "COP": "Colombia", "CRC": "Costa Rica",
    "CUP": "Cuba", "CVE": "Cape Verde", "CZK": "Czech Republic", "DJF": "Djibouti", "DKK": "Denmark",
    "DOP": "Dominican Republic", "DZD": "Algeria", "EGP": "Egypt", "ERN": "Eritrea", "ETB": "Ethiopia",
    "EUR": "Euro (European Union)", "FJD": "Fiji", "FKP": "Falkland Islands", "GBP": "United Kingdom",
    "GEL": "Georgia", "GHS": "Ghana", "GIP": "Gibraltar", "GMD": "Gambia", "GNF": "Guinea",
    "GTQ": "Guatemala", "GYD": "Guyana", "HKD": "Hong Kong", "HNL": "Honduras", "HRK": "Croatia",
    "HTG": "Haiti", "HUF": "Hungary", "IDR": "Indonesia", "ILS": "Israel", "INR": "India",
    "IQD": "Iraq", "IRR": "Iran", "ISK": "Iceland", "JMD": "Jamaica", "JOD": "Jordan",
    "JPY": "Japan", "KES": "Kenya", "KGS": "Kyrgyzstan", "KHR": "Cambodia", "KMF": "Comoros",
    "KPW": "North Korea", "KRW": "South Korea", "KWD": "Kuwait", "KYD": "Cayman Islands",
    "KZT": "Kazakhstan", "LAK": "Laos", "LBP": "Lebanon", "LKR": "Sri Lanka", "LRD": "Liberia",
    "LSL": "Lesotho", "LYD": "Libya", "MAD": "Morocco", "MDL": "Moldova", "MGA": "Madagascar",
    "MKD": "Macedonia", "MMK": "Myanmar", "MNT": "Mongolia", "MOP": "Macau", "MRU": "Mauritania",
    "MUR": "Mauritius", "MVR": "Maldives", "MWK": "Malawi", "MXN": "Mexico", "MYR": "Malaysia",
    "MZN": "Mozambique", "NAD": "Namibia", "NGN": "Nigeria", "NIO": "Nicaragua", "NOK": "Norway",
    "NPR": "Nepal", "NZD": "New Zealand", "OMR": "Oman", "PAB": "Panama", "PEN": "Peru",
    "PGK": "Papua New Guinea", "PHP": "Philippines", "PKR": "Pakistan", "PLN": "Poland",
    "PYG": "Paraguay", "QAR": "Qatar", "RON": "Romania", "RSD": "Serbia", "RUB": "Russia",
    "RWF": "Rwanda", "SAR": "Saudi Arabia", "SBD": "Solomon Islands", "SCR": "Seychelles",
    "SDG": "Sudan", "SEK": "Sweden", "SGD": "Singapore", "SLL": "Sierra Leone", "SOS": "Somalia",
    "SRD": "Suriname", "SYP": "Syria", "SZL": "Eswatini", "THB": "Thailand", "TJS": "Tajikistan",
    "TMT": "Turkmenistan", "TND": "Tunisia", "TOP": "Tonga", "TRY": "Turkey", "TTD": "Trinidad and Tobago",
    "TWD": "Taiwan", "TZS": "Tanzania", "UAH": "Ukraine", "UGX": "Uganda", "USD": "United States",
    "UYU": "Uruguay", "UZS": "Uzbekistan", "VND": "Vietnam", "VUV": "Vanuatu", "WST": "Samoa",
    "XAF": "Central African CFA", "XCD": "East Caribbean Dollar", "XOF": "West African CFA",
    "XPF": "CFP Franc", "YER": "Yemen", "ZAR": "South Africa", "ZMW": "Zambia", "ZWL": "Zimbabwe"
};

// 2. Elements Selection
const fromCurr = document.querySelector("#fromCurrency");
const toCurr = document.querySelector("#toCurrency");
const btn = document.querySelector("#convertBtn");
const amountInput = document.querySelector("#amount");
const resultInput = document.querySelector("#result");
const msg = document.querySelector("#msg");

const API_KEY = "544242fe9e056c107d989f4d"; // Yahan apni ExchangeRate-API key zaroor dalein

// 3. Dropdown ko bharna
window.addEventListener("load", () => {
    for (let code in country_list) {
        let opt1 = new Option(`${code} - ${country_list[code]}`, code);
        let opt2 = new Option(`${code} - ${country_list[code]}`, code);

        if (code === "USD") opt1.selected = true;
        if (code === "PKR") opt2.selected = true;

        fromCurr.add(opt1);
        toCurr.add(opt2);
    }
    updateRate();
});

// 4. Conversion Logic
const updateRate = async () => {
    let amountVal = amountInput.value;
    if (amountVal === "" || amountVal < 1) {
        amountVal = 1;
        amountInput.value = "1";
    }

    msg.innerText = "Fetching live rates...";
    const URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${fromCurr.value}/${toCurr.value}`;
    
    try {
        let response = await fetch(URL);
        let data = await response.json();
        let rate = data.conversion_rate;
        let total = (amountVal * rate).toLocaleString();
        
        resultInput.value = total;
        msg.innerText = `1 ${fromCurr.value} = ${rate} ${toCurr.value}`;
    } catch (err) {
        msg.innerText = "Error: Connection problem.";
    }
};

// Events
btn.addEventListener("click", (e) => {
    e.preventDefault();
    updateRate();
});

document.querySelector("#swapBtn").addEventListener("click", () => {
    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;
    updateRate();
});