document.addEventListener("DOMContentLoaded", function() {
    var botonRegistro = document.querySelector(".submit1, .submit2");

    botonRegistro.addEventListener("click", function(event) {
        event.preventDefault();

        var firstName = document.getElementById("first_name").value;
        var lastName = document.getElementById("last_name").value;
        var email = document.getElementById("email").value;
        var phone = document.getElementById("phone").value;
        var terms = document.getElementById("disclaimer").checked;
        var succesContain = document.getElementById("successView");
        var formContain = document.getElementById("formContain");

        var firstNameError = document.getElementById("first_name_error");
        var lastNameError = document.getElementById("last_name_error");
        var emailError = document.getElementById("email_error");
        var phoneError = document.getElementById("phone_error");
        var termsError = document.getElementById("disclaimer_error");

        // Validación del nombre
        if (!firstName.trim()) {
            firstNameError.textContent = "El campo nombre(s) es obligatorio";
            firstNameError.classList.remove("hidden");
            return;
        } else {
            firstNameError.classList.add("hidden");
        }

        // Validación del apellido
        if (!lastName.trim()) {
            lastNameError.textContent = "El campo apellidos es obligatorio";
            lastNameError.classList.remove("hidden");
            return;
        } else {
            lastNameError.classList.add("hidden");
        }

        // Validación del email personal
        if (!email.trim()) {
            emailError.textContent = "El campo email es obligatorio";
            emailError.classList.remove("hidden");
            return;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            emailError.textContent = "Ingresa una dirección de email válida";
            emailError.classList.remove("hidden");
            return;
        } else {
            emailError.classList.add("hidden");
        }

        if (!phone.trim()) {
            phoneError.textContent = "El campo número de teléfono es obligatorio";
            phoneError.classList.remove("hidden");
            return;
        } else if (!/^\d{10}$/.test(phone)) {
            phoneError.textContent = "El campo número de teléfono debe tener 10 dígitos";
            phoneError.classList.remove("hidden");
            return;
        } else {
            phoneError.classList.add("hidden");
        }

        if (!terms) {
            termsError.textContent = "Debes aceptar los términos y condiciones";
            termsError.classList.remove("hidden");
            return;
        } else {
            termsError.classList.add("hidden");
        }

        const raw = JSON.stringify({
            "first_name": firstName,
            "last_name": lastName,
            "personal_email": email,
            "phone_number": phone
        });

        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: raw
        };

        fetch("https://api-es.igni.com/api/v1/landing_regio/stickers/register", requestOptions)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok " + response.statusText);
                }
                return response.json();
            })
            .then((result) => {
                succesContain.classList.remove("hidden");
                formContain.classList.add("hidden");
            })
            .catch((error) => {
                console.error("Error al enviar el formulario:", error);
                alert("Ocurrió un error al enviar el formulario. Inténtalo nuevamente.");
            });
    });
});



// Funcionalidad navbars 

document.addEventListener('DOMContentLoaded', function() {
    // Selecciona tanto botones como enlaces
    const categoriasButtons = document.querySelectorAll(
        '.btn-categorias, .item-navbar, .text-item-menu-hamburguesa'
    );

    categoriasButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            const category = this.getAttribute('data-category');

            // Filtrar productos según la categoría
            filterProducts(category);

            // Actualizar la clase activa tanto para botones como para enlaces
            updateActiveButton(this);

            // Solo evitar el comportamiento por defecto en los botones, no en los enlaces
            if (this.tagName.toLowerCase() !== 'a') {
                event.preventDefault(); // Solo prevenir en los botones, no en los enlaces
            }
        });
    });

    // Inicializa la categoría activa
    const initialCategory = 'papel-higienico';
    document.querySelector(`.btn-categorias[data-category="${initialCategory}"]`).classList.add(
        'btn-categorias-activo'
    );
    filterProducts(initialCategory);
});

function updateActiveButton(activeElement) {
    // Eliminar la clase activa de todos los botones y enlaces
    const categoriasButtons = document.querySelectorAll(
        '.btn-categorias, .item-navbar, .text-item-menu-hamburguesa'
    );
    categoriasButtons.forEach(button => button.classList.remove('btn-categorias-activo'));

    // Añadir la clase activa al botón o enlace clicado
    activeElement.classList.add('btn-categorias-activo');
}

function filterProducts(category) {
    const allProducts = document.querySelectorAll('.md\\:grid .inline-block');

    allProducts.forEach(product => {
        product.style.display = 'none';
        const productCategory = product.classList[product.classList.length - 1];

        if (category === 'todos' || productCategory === category) {
            product.style.display = 'inline-block';
        }
    });
}



// TOOLTIPS

document.addEventListener('DOMContentLoaded', function () {
    // Selecciona los elementos tooltip y agrega el evento click
    document.querySelectorAll('.tooltip, .tooltip-2, .tooltip-3').forEach(tooltip => {
        tooltip.addEventListener('click', function (event) {
            event.stopPropagation(); // Evita que el clic se propague
            this.classList.toggle('active'); // Alterna la clase 'active'
        });
    });
});

// AOS

AOS.init();