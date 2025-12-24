document.getElementById('calc-area').addEventListener('click', function() {
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    if (isNaN(length) || isNaN(width)) {
        document.getElementById('result').textContent = 'Please enter valid numbers for length and width.';
        return;
    }
    const area = length * width;
    document.getElementById('result').textContent = `Area: ${area.toFixed(2)} m²`;
});

document.getElementById('calc-volume').addEventListener('click', function() {
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    const height = parseFloat(document.getElementById('height').value);
    if (isNaN(length) || isNaN(width) || isNaN(height)) {
        document.getElementById('result').textContent = 'Please enter valid numbers for length, width, and height.';
        return;
    }
    const volume = length * width * height;
    document.getElementById('result').textContent = `Volume: ${volume.toFixed(2)} m³`;
});