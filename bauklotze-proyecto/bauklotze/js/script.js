// script.js
// Proyecto Bauklötze — 1er año DDW
// Funciones básicas del sitio

// ============================
// MENÚ HAMBURGUESA (mobile)
// ============================
var botonMenu = document.getElementById('menu-toggle');
var menuNav = document.getElementById('nav-menu');

if (botonMenu && menuNav) {
    botonMenu.addEventListener('click', function() {
        menuNav.classList.toggle('abierto');
    });

    // Cerrar menú al clickear un enlace
    var enlaces = menuNav.querySelectorAll('a');
    for (var i = 0; i < enlaces.length; i++) {
        enlaces[i].addEventListener('click', function() {
            menuNav.classList.remove('abierto');
        });
    }
}

// ============================
// FORMULARIO VOLUNTARIADO
// ============================
var btnVoluntariado = document.getElementById('btn-voluntariado');

if (btnVoluntariado) {
    btnVoluntariado.addEventListener('click', function() {
        var nombre   = document.getElementById('vol-nombre').value.trim();
        var apellido = document.getElementById('vol-apellido').value.trim();
        var email    = document.getElementById('vol-email').value.trim();
        var pais     = document.getElementById('vol-pais').value;
        var area     = document.getElementById('vol-area').value;
        var disp     = document.getElementById('vol-disponibilidad').value;

        if (nombre === '' || apellido === '' || email === '' || pais === '' || area === '' || disp === '') {
            alert('Por favor completá todos los campos obligatorios (*).');
            return;
        }

        document.getElementById('form-voluntariado').style.display = 'none';
        document.getElementById('exito-voluntariado').style.display = 'block';
    });
}

// ============================
// FORMULARIO CONTACTO
// ============================
var btnContacto = document.getElementById('btn-contacto');

if (btnContacto) {
    btnContacto.addEventListener('click', function() {
        var nombre   = document.getElementById('con-nombre').value.trim();
        var apellido = document.getElementById('con-apellido').value.trim();
        var email    = document.getElementById('con-email').value.trim();
        var asunto   = document.getElementById('con-asunto').value;
        var mensaje  = document.getElementById('con-mensaje').value.trim();

        if (nombre === '' || apellido === '' || email === '' || asunto === '' || mensaje === '') {
            alert('Por favor completá todos los campos obligatorios (*).');
            return;
        }

        document.getElementById('form-contacto').style.display = 'none';
        document.getElementById('exito-contacto').style.display = 'block';
    });
}

// ============================
// BOTONES DONAR (feedback simple)
// ============================
var botonesDonacion = document.querySelectorAll('.btn-donar');

for (var d = 0; d < botonesDonacion.length; d++) {
    botonesDonacion[d].addEventListener('click', function() {
        var textoOriginal = this.innerHTML;
        this.innerHTML = '<i class="fa-solid fa-circle-check"></i> ¡Gracias!';
        this.disabled = true;

        var btn = this;
        setTimeout(function() {
            btn.innerHTML = textoOriginal;
            btn.disabled = false;
        }, 2500);
    });
}
