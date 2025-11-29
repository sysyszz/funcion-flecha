window.addEventListener('DOMContentLoaded', () => {
});

const mostrarTexto = () => {
    const input = document.getElementById('inputTexto');
    const texto = input.value.trim();

    if (!texto) return alert('Por favor, ingrese un texto');

    alert(`Texto ingresado: ${texto}`);
    input.value = '';
};

const formLista = document.getElementById('form');
const lista = document.getElementById('lista');

if (formLista) {
    formLista.addEventListener('submit', (e) => {
        e.preventDefault();

        const texto = document.getElementById('texto').value.trim();
        if (!texto) return alert('Por favor, ingrese un texto');

        const li = document.createElement('li');
        li.textContent = texto;
        lista.appendChild(li);

        formLista.reset();
    });
}

const form2 = document.getElementById('form2');

if (form2) {
    form2.addEventListener('submit', (e) => {
        e.preventDefault();

        const num1 = parseFloat(document.getElementById('num1').value);
        const num2 = parseFloat(document.getElementById('num2').value);
        const resultado = document.getElementById('resultado');

        if (isNaN(num1) || isNaN(num2)) {
            return alert('Por favor, ingrese números válidos');
        }

        const sumar = (a, b) => a + b;

        resultado.textContent = `Resultado: ${sumar(num1, num2)}`;
        form2.reset();
    });
}

const formRegistro = document.getElementById("formRegistro");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const password = document.getElementById("password");

const errorNombre = document.getElementById("errorNombre");
const errorEmail = document.getElementById("errorEmail");
const errorPassword = document.getElementById("errorPassword");

const contenedorUsuarios = document.getElementById("usuarios");

const validarNombre = () => {
    if (nombre.value.trim().length < 3) {
        errorNombre.textContent = "El nombre debe tener al menos 3 caracteres";
        return false;
    }
    errorNombre.textContent = "";
    return true;
};

const validarEmail = () => {
    const regex = /\S+@\S+\.\S+/;
    if (!regex.test(email.value.trim())) {
        errorEmail.textContent = "Ingrese un email válido";
        return false;
    }
    errorEmail.textContent = "";
    return true;
};

const validarPassword = () => {
    if (password.value.length < 6) {
        errorPassword.textContent = "La contraseña debe tener mínimo 6 caracteres";
        return false;
    }
    errorPassword.textContent = "";
    return true;
};

if (nombre) nombre.addEventListener("input", validarNombre);
if (email) email.addEventListener("input", validarEmail);
if (password) password.addEventListener("input", validarPassword);

if (formRegistro) {
    formRegistro.addEventListener("submit", (e) => {
        e.preventDefault();

        const valido =
            validarNombre() &
            validarEmail() &
            validarPassword();

        if (!valido) {
            alert("Por favor, corrija los errores antes de continuar.");
            return;
        }

        const usuario = {
            nombre: nombre.value.trim(),
            email: email.value.trim(),
            password: password.value.trim()
        };

        agregarUsuario(usuario);
        formRegistro.reset();
    });
}

const agregarUsuario = (usuario) => {
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `
        <strong>${usuario.nombre}</strong><br>
        ${usuario.email}
    `;
    contenedorUsuarios.appendChild(card);
};

const formCarritoArrow = document.getElementById("formCarritoArrow");
const resCarritoArrow = document.getElementById("resCarritoArrow");

const stockArrow = {
    camisa: 5,
    pantalon: 2,
    zapatos: 0
};

if (formCarritoArrow) {
    formCarritoArrow.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const producto = document.getElementById("productoSelectArrow").value;
        
        const verificarStock = (prod) => {
            if (stockArrow[prod] > 0) {
                stockArrow[prod]--;
                return { success: true, msg: `Compra exitosa: ${prod}. Quedan ${stockArrow[prod]}` };
            } else {
                return { success: false, msg: `Error: Sin stock de ${prod}` };
            }
        };

        const resultado = verificarStock(producto);

        if (resultado.success) {
            resCarritoArrow.style.color = "green";
            resCarritoArrow.textContent = resultado.msg;
        } else {
            resCarritoArrow.style.color = "red";
            resCarritoArrow.textContent = resultado.msg;
        }
    });
}