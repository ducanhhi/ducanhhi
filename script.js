const trollButton = document.getElementById('trollButton');

trollButton.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - trollButton.offsetWidth);
    const y = Math.random() * (window.innerHeight - trollButton.offsetHeight);
    trollButton.style.left = `${x}px`;
    trollButton.style.top = `${y}px`;
});
