// Variable para guardar temporalmente la emoción seleccionada
let emocionSeleccionada = '';

// 1. SELECCIONAR EMOCIÓN
function seleccionarEmocion(emocion) {
    emocionSeleccionada = emocion;
    
    // Quitar la marca visual de todos los botones
    document.querySelectorAll('.btn-emoji').forEach(btn => {
        btn.style.borderColor = 'transparent';
        btn.style.backgroundColor = '#334155';
    });
    
    // Marcar visualmente el botón seleccionado (buscando por el texto interno)
    const botones = document.querySelectorAll('.btn-emoji');
    botones.forEach(btn => {
        if(btn.innerHTML.toLowerCase().includes(emocion)) {
            btn.style.borderColor = '#38bdf8';
            btn.style.backgroundColor = '#475569';
        }
    });
}

// 2. GUARDAR EMOCIÓN Y DISPARAR ALERTAS (Tu idea clave)
function guardarEmocion() {
    if (!emocionSeleccionada) {
        alert("Por favor, selecciona cómo te sientes antes de guardar.");
        return;
    }

    // Si el usuario marca Triste o Abrumado, se activa tu función especial
    if (emocionSeleccionada === 'triste' || emocionSeleccionada === 'abrumado') {
        alert(
            "❤️ ¡Ey, no estás solo! Notamos que has tenido días difíciles.\n\n" +
            "💡 Consejo del día: Intenta no aislarte hoy. Abajo te dejamos un tema de conversación y frases listas para que se las envíes a un amigo o familiar. Hablar de lo que sientes alivia el peso de la mente."
        );
        
        // Enfocamos la pantalla directamente en la sección de consejos
        document.getElementById('consejos').scrollIntoView({ behavior: 'smooth' });
    } else {
        alert("¡Registro guardado! Qué fino que te sientas bien hoy. Sigue adelante.");
    }
}

// 3. COPIAR FRASES ROMPEHIELOS AL PORTAPAPELES
function copiarFrase(boton) {
    // Buscamos la frase que está justo arriba del botón
    const frase = boton.previousElementSibling.innerText;
    
    // Usamos la API del navegador para copiar el texto
    navigator.clipboard.writeText(frase).then(() => {
        const textoOriginal = boton.innerText;
        boton.innerText = "¡Copiado! ✓";
        boton.style.backgroundColor = "#065f46";
        
        // Volver a poner el botón normal después de 2 segundos
        setTimeout(() => {
            boton.innerText = textoOriginal;
            boton.style.backgroundColor = "#334155";
        }, 2000);
    }).catch(err => {
        alert("No se pudo copiar automáticamente, pero puedes seleccionarla manualmente.");
    });
}

// 4. REACCIONES EN EL MURO ANÓNIMO
function reaccionar(boton) {
    // Un efecto simple para que el usuario sepa que interactuó
    boton.style.backgroundColor = '#38bdf8';
    boton.style.color = '#0f172a';
    boton.style.fontWeight = 'bold';
    
    // Simula que sumamos un apoyo
    if(!boton.innerText.includes('✓')) {
        boton.innerText = boton.innerText + " ✓";
    }
}

// 5. BOTÓN DE EMERGENCIA URGENTE
function mostrarEmergencia() {
    alert(
        "🚨 ESPACIO DE AUXILIO 🚨\n\n" +
        "Si sientes que la situación te supera o necesitas hablar con un profesional de inmediato, recuerda que hay personas listas para escucharte de forma gratuita y anónima:\n\n" +
        "📞 Psicólogos Sin Fronteras: 0424-292-5604\n" +
        "📞 Federación de Psicólogos: 0212-416-3116 / 3118\n\n" +
        "Tu vida importa mucho. Por favor, haz esa llamada o escríbeles."
    );
}
