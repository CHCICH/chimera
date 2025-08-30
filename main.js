document.addEventListener('DOMContentLoaded', function() {
    const linkRadio = document.getElementById('link');
    const fileRadio = document.getElementById('file');
    const linkInput = document.getElementById('linkInput');
    const fileInput = document.getElementById('fileInput');

    linkRadio.addEventListener('change', function() {
        if (this.checked) {
            linkInput.style.display = 'block';
            fileInput.style.display = 'none';
        }
    });

    fileRadio.addEventListener('change', function() {
        if (this.checked) {
            fileInput.style.display = 'block';
            linkInput.style.display = 'none';
        }
    });
});


