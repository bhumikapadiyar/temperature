document.getElementById("convertBtn").addEventListener("click", convertTemperature);

function convertTemperature() {
    let tempValue = document.getElementById("temperatureInput").value;
    let unit = document.getElementById("unitSelect").value;
    let resultDiv = document.getElementById("result");

    // Validate input
    if (tempValue === "") {
        resultDiv.textContent = "⚠ Please enter a temperature.";
        return;
    }

    tempValue = parseFloat(tempValue);
    if (isNaN(tempValue)) {
        resultDiv.textContent = "⚠ Invalid number.";
        return;
    }

    let convertedText = "";

    if (unit === "C") {
        let f = (tempValue * 9/5) + 32;
        let k = tempValue + 273.15;
        convertedText = `${tempValue}°C = ${f.toFixed(2)}°F | ${k.toFixed(2)}K`;
    }
    else if (unit === "F") {
        let c = (tempValue - 32) * 5/9;
        let k = c + 273.15;
        convertedText = `${tempValue}°F = ${c.toFixed(2)}°C | ${k.toFixed(2)}K`;
    }
    else if (unit === "K") {
        let c = tempValue - 273.15;
        let f = (c * 9/5) + 32;
        convertedText = `${tempValue}K = ${c.toFixed(2)}°C | ${f.toFixed(2)}°F`;
    }

    resultDiv.textContent = convertedText;
}
