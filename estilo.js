let todasFotos = document.querySelectorAll('img');

for (let foto of todasFotos) {

    foto.onmouseover = function() {
        this.style.transform = 'scale(1.08)';
        this.style.boxShadow = '0 10px 25px rgba(255, 140, 0, 0.5)';
        this.style.border = '3px solid gold';
        this.style.transition = 'all 0.3s ease';
        this.style.borderRadius = '10px';
    };
    
    foto.onmouseout = function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
        this.style.border = 'none';
        this.style.borderRadius = '';
    };

    foto.onclick = function() {
        this.style.filter = 'brightness(1.5)';
        setTimeout(() => {
            this.style.filter = 'brightness(1)';
        }, 500);
        
        alert('GATINHO PSPSPSPSPS');
    };
}

