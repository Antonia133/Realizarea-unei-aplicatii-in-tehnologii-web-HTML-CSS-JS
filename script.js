function toggleHardware() {
    const hw = document.getElementById('hardware-list');
    if (hw.style.display === 'none') {
        hw.style.display = 'block';
    } else {
        hw.style.display = 'none';
    }
}