document.addEventListener("DOMContentLoaded", () => {
    // ================= 1. NAVEGACIÓN Y TRACKING DE AVANCE =================
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const progressBar = document.getElementById("app-progress");
    const menuItems = document.querySelectorAll(".menu-item");
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    updateUI();

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[index].classList.add("active");
        updateUI();
    }

    window.nextSlide = function() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            showSlide(currentSlide);
        }
    };

    window.prevSlide = function() {
        if (currentSlide > 0) {
            currentSlide--;
            showSlide(currentSlide);
        }
    };

    function updateUI() {
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;
        
        const progress = ((currentSlide) / (totalSlides - 1)) * 100;
        if(progressBar) progressBar.style.width = progress + "%";

        const currentSection = slides[currentSlide].getAttribute("data-section");
        
        menuItems.forEach(item => {
            item.classList.remove("active");
            if(item.getAttribute("data-target") === currentSection) {
                item.classList.add("active");
                item.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") window.nextSlide();
        else if (e.key === "ArrowLeft") window.prevSlide();
    });

    // ================= 2. EXPEDIENTES MODALS (CIBERACOSO) =================
    window.openModal = function(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.add('show'), 10);
    }
    
    window.closeModal = function(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.remove('show');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }

    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if(e.target === this) closeModal(this.id);
        });
    });

    // ================= 3. TRIBUNAL Y DECISIONES (OPCIÓN MÚLTIPLE) =================
    window.checkSim = function(btnElement, module, isCorrect, message) {
        const container = btnElement.closest('.simulator-box');
        const feedback = container.querySelector('.sim-feedback');
        feedback.classList.remove('hidden');
        
        if(isCorrect) {
            feedback.innerHTML = `<strong><i class="fas fa-check-circle"></i> Evaluación Correcta:</strong> <br>${message}`;
            feedback.className = "sim-feedback mt-2 success";
        } else {
            feedback.innerHTML = `<strong><i class="fas fa-times-circle"></i> Evaluación de Riesgo Incorrecta:</strong> <br>${message}`;
            feedback.className = "sim-feedback mt-2 error";
        }
    };

    window.checkDecision = function(element, isCorrect, message) {
        const container = element.closest('.slide-content');
        const feedback = container.querySelector('.sim-feedback');
        feedback.classList.remove('hidden');
        
        if(isCorrect) {
            feedback.innerHTML = `<strong><i class="fas fa-shield-virus text-cyan"></i> Protocolo Seguro:</strong> <br>${message}`;
            feedback.className = "sim-feedback mt-2 success";
        } else {
            feedback.innerHTML = `<strong><i class="fas fa-skull text-pink"></i> Peligro Máximo (Extorsión):</strong> <br>${message}`;
            feedback.className = "sim-feedback mt-2 error";
        }
    };

    // ================= 4. SIMULADOR PHISHING (SMS FRAUDULENTO) =================
    let phishFound = 0;
    window.checkPhishing = function(element, type) {
        if(element.classList.contains('clicked')) return;
        element.classList.add('clicked');
        
        const container = element.closest('.simulator-box');
        const feedback = container.querySelector('.sim-feedback');
        feedback.classList.remove('hidden');
        phishFound++;
        
        let insight = "";
        if(type === 'remitente') insight = "Remitente Desconocido. Las alertas oficiales de seguridad jamás provienen de números celulares convencionales.";
        if(type === 'urgencia') insight = "Urgencia Psicológica. El atacante te amenaza con perder la cuenta en minutos para forzarte a actuar por pánico, sin analizar la situación.";
        if(type === 'link') insight = "URL Falsificada. La dirección dice 'instar-gam' (con R). Si ingresas tus credenciales ahí, el atacante las captura en tiempo real.";
        
        let html = `<div style="margin-bottom: 0.8rem; border-left: 3px solid var(--neon-purple); padding-left: 1rem;"><strong><i class="fas fa-search text-purple"></i> Vulnerabilidad ${phishFound}/3 detectada:</strong> <br>${insight}</div>`;
        
        if(phishFound === 1) {
            feedback.innerHTML = html;
            feedback.className = "sim-feedback mt-2 success text-left mx-auto"; 
            feedback.style.maxWidth = "600px";
        } else {
            feedback.innerHTML += html;
            if(phishFound === 3) {
                feedback.innerHTML += `<div class="mt-2 text-cyan font-weight-bold text-center" style="font-size: 1.3rem;">¡Fraude Neutralizado! Identificaste los 3 vectores de Ingeniería Social.</div>`;
            }
        }
    };

    // ================= 5. ESCÁNER DE CHAT (GROOMING) =================
    window.checkChat = function(element, isFlag, message) {
        const container = element.closest('.slide-content');
        const feedback = container.querySelector('.sim-feedback');
        feedback.classList.remove('hidden');
        
        if(isFlag) {
            element.style.background = "rgba(255, 0, 85, 0.3)";
            element.style.borderColor = "var(--neon-pink)";
            feedback.innerHTML = `<strong><i class="fas fa-flag text-pink"></i> Táctica Expuesta:</strong> <br>${message}`;
            feedback.className = "sim-feedback mt-2 error"; 
            element.classList.add('flagged');
        } else {
            feedback.innerHTML = `<strong><i class="fas fa-info-circle text-cyan"></i> Interacción Normal:</strong> <br>${message}`;
            feedback.className = "sim-feedback mt-2 success";
        }
    };

    // ================= 6. CSI DIGITAL (CACERÍA METADATOS) =================
    let hotspotsFound = 0;
    window.revealHotspot = function(element, message) {
        if(element.classList.contains('found')) return;
        element.classList.add('found');
        
        const feedback = document.getElementById('csi-feedback');
        feedback.classList.remove('hidden');
        hotspotsFound++;
        
        let html = `<div style="margin-bottom: 1rem; padding-left: 1.5rem; border-left: 4px solid var(--neon-pink);"><strong><i class="fas fa-bullseye text-pink"></i> Falla de Seguridad ${hotspotsFound} detectada:</strong> <br>${message}</div>`;
        
        if(hotspotsFound === 1) {
            feedback.innerHTML = html;
            feedback.className = "sim-feedback mt-2 success"; 
        } else {
            feedback.innerHTML += html;
            if(hotspotsFound === 3) {
                feedback.innerHTML += `<div class="mt-2 text-cyan font-weight-bold text-center" style="font-size:1.4rem;"><i class="fas fa-shield-alt"></i> ¡Auditoría Exitosa! El entorno ha sido asegurado.</div>`;
            }
        }
    };

    // ================= 7. CHECKLIST DE BLINDAJE =================
    window.updateChecklist = function() {
        const checkboxes = document.querySelectorAll('.check-item input[type="checkbox"]');
        const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
        const total = checkboxes.length;
        
        const progress = (checkedCount / total) * 100;
        document.getElementById('checklist-progress').style.width = progress + '%';
        
        const statusText = document.getElementById('checklist-status');
        statusText.innerText = `${checkedCount}/${total} Protocolos de Seguridad Activos`;
        
        if(checkedCount === total) {
            statusText.innerHTML = `<i class="fas fa-shield-alt"></i> ¡Dispositivo Blindado al 100%! Máxima Seguridad Alcanzada.`;
            statusText.style.color = "var(--neon-green)";
            statusText.style.textShadow = "0 0 15px rgba(0,255,157,0.6)";
        } else {
            statusText.style.color = "var(--neon-cyan)";
            statusText.style.textShadow = "none";
        }
    };
});