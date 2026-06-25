/* bouton mode sombre*/
const btnDark = document.getElementById('btn-dark');

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    btnDark.innerHTML = '☀️ Mode clair';
}

btnDark.addEventListener('click', function() {
    document.body.classList.toggle('dark');
    const estDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', estDark ? 'dark' : 'light');
    btnDark.innerHTML = estDark ? '☀️ Mode clair' : '🌙 Mode sombre';
});
/*hamburger*/
const hamburger = document.getElementById('hamburger');
const navLiens = document.getElementById('nav-liens');

hamburger.addEventListener('click', function() {
    navLiens.classList.toggle('ouvert');
});

navLiens.querySelectorAll('a').forEach(function(lien) {
    lien.addEventListener('click', function() {
        navLiens.classList.remove('ouvert');
    });
});
//barre de remplissage
const barres = document.querySelectorAll('.remplissage');

const observateur = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            const barre = entry.target;
            barre.style.width = barre.dataset.largeur + '%';
            observateur.unobserve(barre);
        }
    });
}, { threshold: 0.3 });

barres.forEach(function(barre) {
    observateur.observe(barre);
});
//retour en haut
const retourHaut = document.getElementById('retour-haut');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        retourHaut.classList.add('visible');
    } else {
        retourHaut.classList.remove('visible');
    }
});

retourHaut.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
//bouton envoyer
document.getElementById('envoyer').addEventListener('click', function() {
    const nom = document.getElementById('nom');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let valide = true;

    /* Cacher les erreurs */
    document.querySelectorAll('.erreur').forEach(function(e) {
        e.classList.remove('visible');
    });
    document.getElementById('message-succes').classList.remove('visible')

    /* Vérifier nom */
    if (nom.value.trim() === '') {
        document.getElementById('err-nom').classList.add('visible');
        valide = false;
    }

    /* Vérifier email */
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email.value.trim())) {
        document.getElementById('err-email').classList.add('visible');
        valide = false;
    }

    /* Vérifier message */
    if (message.value.trim() === '') {
        document.getElementById('err-message').classList.add('visible');
        valide = false;
    }

    /* Si tout est bon */
    if (valide) {
        nom.value = '';
        email.value = '';
        message.value = '';
        document.getElementById('message-succes').classList.add('visible');
    }
});