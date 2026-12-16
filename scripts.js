const button1 = document.getElementById('convert1-btn');
const button2 = document.getElementById('convert2-btn');
const button3 = document.getElementById('convert3-btn');
const priceInput = document.getElementById('price');
const resultText = document.getElementById('result-text');

function showResult(result) {
	if (!Number.isFinite(result)) {
		resultText.textContent = 'Please enter a valid number.';
		return;
	}

	resultText.textContent = `Result: ${result}`;
}

function convertPrice(price, conversionType) {
	switch (conversionType) {
		case 'multiply':
			return Math.ceil(price * 9.5);
		case 'add-115':
			return Math.ceil(price + price * 1.15);
		case 'add-60':
			return Math.ceil(price + price * 0.6);
		default:
			return NaN;
	}
}

button1.addEventListener('click', () => {
	const price = parseFloat(priceInput.value);
	const result = convertPrice(price, 'multiply');
	showResult(result);
});

button2.addEventListener('click', () => {
	const price = parseFloat(priceInput.value);
	const result = convertPrice(price, 'add-115');
	showResult(result);
});

button3.addEventListener('click', () => {
	const price = parseFloat(priceInput.value);
	const result = convertPrice(price, 'add-60');
	showResult(result);
});
