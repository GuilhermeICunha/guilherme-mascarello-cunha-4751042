//--- MENU LATERAL
const btnPerfil = document.getElementById('btnPerfil');
const btnPortfolio = document.getElementById('btnPortfolio');
const menuPerfil = document.getElementById('menuLateral');
const menuPortfolio = document.getElementById('menuLateral-portfolio');

if (btnPerfil) {
    btnPerfil.addEventListener('click', function () {
        const aberto = menuPerfil.classList.toggle('aberto');
        if (aberto) menuPortfolio.classList.remove('aberto');
    });
}

if (btnPortfolio) {
    btnPortfolio.addEventListener('click', function () {
        const aberto = menuPortfolio.classList.toggle('aberto');
        if (aberto) menuPerfil.classList.remove('aberto');
    });
}

// --- EMAILJS ---
if (typeof emailjs !== 'undefined') {
    emailjs.init('1HtjPBH_7p28I67Ea');
}

// --- MODAL ---
const btnFormulario  = document.getElementById('btnFormulario');
const modalOverlay   = document.getElementById('modalOverlay');
const btnFecharModal = document.getElementById('btnFecharModal');
const btnEnviar      = document.getElementById('btnEnviar');
const emailInput     = document.getElementById('email');
const emailErro      = document.getElementById('emailErro');
const msgSucesso     = document.getElementById('msgSucesso');

if (btnFormulario) {
    btnFormulario.addEventListener('click', function () {
        modalOverlay.classList.add('aberto');
    });
}

if (btnFecharModal) {
    btnFecharModal.addEventListener('click', function () {
        modalOverlay.classList.remove('aberto');
    });
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('aberto');
        }
    });
}

function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (btnEnviar) {
    btnEnviar.addEventListener('click', function () {

        const email = emailInput.value.trim();

        if (!emailValido(email)) {
            emailErro.classList.add('visivel');
            return;
        } else {
            emailErro.classList.remove('visivel');
        }

        emailjs.send('service_dcepe1k', 'template_1lgnr04', {
            nome:         document.getElementById('nome').value,
            email:        email,
            empresa:      document.getElementById('empresa').value,
            telefone:     document.getElementById('telefone').value,
            comoConheceu: document.getElementById('comoConheceu').value,
            mensagem:     document.getElementById('mensagem').value,
        }).then(function () {
            msgSucesso.classList.add('visivel');
            btnEnviar.disabled = true;
        }).catch(function (err) {
            console.error('Erro ao enviar:', err);
        });
    });
}

// --- HAMBURGUER MOBILE ---
const btnHamburguer = document.getElementById('btnHamburguer');
const drawerMobile  = document.getElementById('drawerMobile');

if (btnHamburguer) {
    btnHamburguer.addEventListener('click', function () {
        btnHamburguer.classList.toggle('aberto');
        drawerMobile.classList.toggle('aberto');
    });
}