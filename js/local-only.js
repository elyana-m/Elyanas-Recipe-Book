const local = ['', 'localhost', '127.0.0.1'].includes(location.hostname);

if (local) {
    document.querySelectorAll('.local-only').forEach(el => {
        el.style.display = 'inline-block';
    });
}