// Número de WhatsApp en formato internacional (sin "+", espacios ni guiones)
const WHATSAPP_NUMERO = "987654321";

document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("whatsapp-btn");
    if (!boton) return;

    boton.addEventListener("click", () => {
        const nombre = document.getElementById("name")?.value.trim() || "";
        const comentario = document.getElementById("comments")?.value.trim() || "";

        let mensaje = "Hola, necesito información.";
        if (nombre) mensaje = `Hola, soy ${nombre}.`;
        if (comentario) mensaje += ` ${comentario}`;

        const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, "_blank");
    });
});
