/* ==========================================================================
   CONECTA EMPLEO - Interactividad UX/UI y Human-AI Interaction
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const statusBanner = document.getElementById("status-banner");
  const statusText = document.getElementById("status-text");
  const closeStatusBtn = document.getElementById("close-status");

  function mostrarEstado(mensaje) {
    if (!statusBanner || !statusText) return;
    statusText.textContent = mensaje;
    statusBanner.classList.remove("hidden");
  }

  if (closeStatusBtn) {
    closeStatusBtn.addEventListener("click", () => {
      statusBanner.classList.add("hidden");
    });
  }

  // 1. Controles globales de accesibilidad (Texto grande y Alto contraste)
  const toggleFontBtn = document.getElementById("toggle-font");
  const toggleContrastBtn = document.getElementById("toggle-contrast");

  if (toggleFontBtn) {
    toggleFontBtn.addEventListener("click", () => {
      const activo = document.documentElement.classList.toggle("text-large");
      toggleFontBtn.setAttribute("aria-pressed", String(activo));
      mostrarEstado(activo ? "Tamaño de texto ampliado activado." : "Tamaño de texto estándar restaurado.");
    });
  }

  if (toggleContrastBtn) {
    toggleContrastBtn.addEventListener("click", () => {
      const activo = document.body.classList.toggle("high-contrast");
      toggleContrastBtn.setAttribute("aria-pressed", String(activo));
      mostrarEstado(activo ? "Modo de alto contraste activado." : "Modo de contraste estándar restaurado.");
    });
  }

  // 2. Postulación directa con confirmación clara (Nielsen H1: Visibilidad del estado)
  document.querySelectorAll(".btn-postular").forEach((btn) => {
    btn.addEventListener("click", () => {
      const puesto = btn.dataset.puesto || "la oportunidad";
      btn.textContent = "Postulación registrada";
      btn.disabled = true;
      mostrarEstado(`Confirmado: Tu postulación a "${puesto}" fue registrada correctamente. No necesitas enviarla de nuevo.`);
    });
  });

  // ==========================================================================
  // SEGMENTO 1: Estudiantes y Egresados (index.html)
  // ==========================================================================
  // Revelación progresiva: Glosario de términos técnicos
  document.querySelectorAll(".btn-glosario").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = btn.nextElementSibling;
      const abierto = !box.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(abierto));
    });
  });

  // Guardar oportunidad con alerta de fecha límite
  document.querySelectorAll(".btn-alerta").forEach((btn) => {
    btn.addEventListener("click", () => {
      const puesto = btn.dataset.puesto;
      const cierre = btn.dataset.cierre;
      btn.textContent = "Guardado con alerta";
      mostrarEstado(`Oportunidad "${puesto}" guardada. Te avisaremos 24 horas antes del cierre (en ${cierre}).`);
    });
  });

  // Filtro de oportunidades sin experiencia
  const btnFiltrarS1 = document.getElementById("btn-filtrar-s1");
  if (btnFiltrarS1) {
    btnFiltrarS1.addEventListener("click", () => {
      const texto = document.getElementById("search-s1").value.toLowerCase();
      const modalidad = document.getElementById("modalidad-s1").value;
      const nivel = document.getElementById("nivel-s1").value;
      let visibles = 0;

      document.querySelectorAll(".oferta-card").forEach((card) => {
        const matchTexto = card.dataset.titulo.toLowerCase().includes(texto);
        const matchMod = modalidad === "todas" || card.dataset.modalidad === modalidad;
        const matchNivel = nivel === "todos" || card.dataset.nivel === nivel;
        const mostrar = matchTexto && matchMod && matchNivel;
        card.style.display = mostrar ? "flex" : "none";
        if (mostrar) visibles++;
      });

      mostrarEstado(`Filtro aplicado: se muestran ${visibles} oportunidades acordes a tu nivel inicial.`);
    });
  }

  // Control humano sobre recomendaciones de IA (Segmento 1)
  const btnEditarIaS1 = document.getElementById("btn-editar-ia-s1");
  const panelEditS1 = document.getElementById("ai-criterios-edit");
  const btnGuardarMetaS1 = document.getElementById("btn-guardar-meta-s1");
  const btnDescartarIaS1 = document.getElementById("btn-descartar-ia-s1");

  if (btnEditarIaS1 && panelEditS1) {
    btnEditarIaS1.addEventListener("click", () => {
      panelEditS1.classList.toggle("hidden");
    });
  }

  if (btnGuardarMetaS1) {
    btnGuardarMetaS1.addEventListener("click", () => {
      const meta = document.getElementById("input-meta-s1").value;
      document.getElementById("curso-1-titulo").textContent = `1. Ruta Especializada: ${meta}`;
      panelEditS1.classList.add("hidden");
      mostrarEstado(`Criterios de IA actualizados según tu meta: "${meta}".`);
    });
  }

  if (btnDescartarIaS1) {
    btnDescartarIaS1.addEventListener("click", () => {
      const listaCursos = document.getElementById("ai-cursos-lista");
      const oculto = listaCursos.classList.toggle("hidden");
      btnDescartarIaS1.textContent = oculto ? "Restaurar sugerencia" : "Ocultar sugerencia";
      mostrarEstado(oculto ? "Sugerencia de IA ocultada por decisión del usuario." : "Sugerencia de IA restaurada.");
    });
  }

  // ==========================================================================
  // SEGMENTO 2: Profesionales con Experiencia (profesionales.html)
  // ==========================================================================
  const chkPrivacidad = document.getElementById("privacidad-cv");
  const estadoPrivacidad = document.getElementById("estado-privacidad");
  if (chkPrivacidad && estadoPrivacidad) {
    chkPrivacidad.addEventListener("change", () => {
      if (chkPrivacidad.checked) {
        estadoPrivacidad.textContent = "Modo protegido activo";
        estadoPrivacidad.className = "badge badge-success";
        mostrarEstado("Privacidad actualizada: solo las empresas donde postules verán tu CV.");
      } else {
        estadoPrivacidad.textContent = "Visible en directorio general";
        estadoPrivacidad.className = "badge badge-warning";
        mostrarEstado("Privacidad actualizada: reclutadores verificados pueden encontrar tu perfil.");
      }
    });
  }

  // Acreditar requisito manual (control humano frente a alerta IA)
  document.querySelectorAll(".btn-acreditar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const puesto = btn.dataset.puesto;
      btn.textContent = "Requisito acreditado";
      btn.className = "btn btn-accent btn-sm";
      mostrarEstado(`Has acreditado experiencia equivalente para "${puesto}". Ya puedes completar tu postulación.`);
    });
  });

  // Comparador dinámico lado a lado
  document.querySelectorAll(".chk-comparar").forEach((chk) => {
    chk.addEventListener("change", () => {
      const id = chk.value;
      const th = document.getElementById(`col-${id}`);
      const cells = document.querySelectorAll(`.cell-${id}`);
      const displayVal = chk.checked ? "" : "none";
      if (th) th.style.display = displayVal;
      cells.forEach((td) => (td.style.display = displayVal));
      mostrarEstado("Tabla comparativa actualizada según tu selección.");
    });
  });

  // ==========================================================================
  // SEGMENTO 3: Reconversión Laboral y Accesibilidad (reconversion.html)
  // ==========================================================================
  const btnVoz = document.getElementById("btn-voz-simulada");
  const txtExp = document.getElementById("texto-experiencia");
  if (btnVoz && txtExp) {
    btnVoz.addEventListener("click", () => {
      txtExp.value = "Tengo experiencia organizando almacenes, controlando facturas en computadora y atendiendo pedidos por teléfono.";
      mostrarEstado("Dictado por voz transcrito en pantalla. Revisa o edita el texto antes de analizar.");
    });
  }

  const btnTraducir = document.getElementById("btn-traducir-habilidades");
  if (btnTraducir) {
    btnTraducir.addEventListener("click", () => {
      mostrarEstado("Habilidades transferibles analizadas. Puedes quitar cualquier sector que no te interese.");
    });
  }

  document.querySelectorAll(".btn-quitar-sector").forEach((btn) => {
    btn.addEventListener("click", () => {
      const li = btn.parentElement;
      li.remove();
      mostrarEstado("Sector descartado de tus recomendaciones por control del usuario.");
    });
  });

  const btnLeerGuia = document.getElementById("btn-leer-guia");
  if (btnLeerGuia) {
    btnLeerGuia.addEventListener("click", () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(
          "Paso 1: escribe o dicta lo que sabes hacer. Paso 2: revisa los sectores sugeridos. Paso 3: confirma tu postulación con un solo botón."
        );
        msg.lang = "es-ES";
        window.speechSynthesis.speak(msg);
      }
      mostrarEstado("Reproduciendo guía de voz paso a paso...");
    });
  }

  const formReconv = document.getElementById("form-reconversion");
  if (formReconv) {
    formReconv.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre-s3").value;
      const sector = document.getElementById("sector-elegido-s3").value;
      mostrarEstado(`¡Listo, ${nombre}! Tu postulación en 1 paso para "${sector}" ha sido enviada con tus datos precargados.`);
    });
  }
});
