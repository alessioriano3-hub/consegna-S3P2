// 1. Funzione che cambia l'h1 in qualcos'altro

function cambiaTitolo(nuovoTitolo) {
    const h1 = document.querySelector('h1');
    h1.textContent = nuovoTitolo;
}

// 2. Funzione che cambia il background della pagina

function cambiaSfondo(colore) {
    document.body.style.backgroundColor = colore;
}

// 3. Funzione per cambiare l'indirizzo nel footer

function cambiaIndirizzo(nuovoIndirizzo) {
    const footerParagraphs = document.querySelectorAll('footer p');
    
    if (footerParagraphs.length > 1) {
        footerParagraphs[1].textContent = nuovoIndirizzo;
    }
}

// 4. Funzione per aggiungere una classe CSS ad ogni link Amazon

function aggiungiClasseAiLink() {
    const links = document.querySelectorAll('table a');
    links.forEach(link => {
        link.classList.add('amazon-link');
    });
}

// 5. Funzione che alterna una classe per la visibilità delle immagini

function toggleVisibilitaImmagini() {
    const immagini = document.querySelectorAll('table img');
    immagini.forEach(img => {
        img.classList.toggle('hidden');
    });
}

// 6. Funzione che cambia il colore del prezzo in uno casuale ogni volta

function cambiaColorePrezzi() {
    const prezzi = document.querySelectorAll('table td:nth-child(4)'); 
    
    // Genera un colore casuale

    const coloreCasuale = '#' + Math.floor(Math.random()*16777215).toString(16);
    
    prezzi.forEach(prezzo => {
        prezzo.style.color = coloreCasuale;
        prezzo.style.fontWeight = 'bold'; 
    });
}

