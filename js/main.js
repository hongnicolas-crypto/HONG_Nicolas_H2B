const modalTarifs = document.getElementById('modal-tarifs');
const modalSponsors = document.getElementById('modal-sponsors');

// Ouvre la modale Tarifs au clic sur n'importe quel bouton .btn-tarif
document.querySelectorAll('.btn-tarif').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        modalTarifs.classList.add('open');
    });
});

// Ouvre la modale Sponsors au clic sur .btn-sponsor
document.querySelectorAll('.btn-sponsor').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        modalSponsors.classList.add('open');
    });
});

// Ferme avec la croix
document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.modal-overlay').classList.remove('open');
    });
});

// Ferme en cliquant en dehors de la boîte
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('open');
        }
    });
});

document.querySelectorAll('.modal-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        form.querySelector('.form-success').hidden = false;
        form.reset();
    });
});