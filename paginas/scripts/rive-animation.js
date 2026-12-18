document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("riveBox");
    const stage = canvas.closest(".box-stage");
    let trigger = null;

    const riveInstance = new rive.Rive({
        src: "./assets/untitled.riv",
        canvas: canvas,
        autoplay: true,
        stateMachines: "State Machine 1",
        onLoad: () => {
            // Ajusta a resolução do desenho ao tamanho real do canvas na tela
            riveInstance.resizeDrawingSurfaceToCanvas();
            const inputs = riveInstance.stateMachineInputs("State Machine 1");
            trigger = inputs.find(input => input.name === "Trigger 1") || null;
        }
    });

    window.addEventListener("resize", () => riveInstance.resizeDrawingSurfaceToCanvas());

    function openBox() {
        if (trigger) trigger.fire();
        stage.classList.add("opened");
    }

    canvas.addEventListener("click", openBox);
    // Acessível pelo teclado: Enter ou Espaço também abrem a caixinha
    canvas.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openBox();
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.sidebar a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: "smooth"
                });
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".parallax-image");
    const navDots = document.querySelectorAll(".nav-dot");

    function highlightCurrentSection() {
        let currentSection = null;

        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop - window.innerHeight / 3;
            const sectionBottom = sectionTop + section.clientHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSection = index;
            }
        });

        navDots.forEach((dot, index) => {
            dot.classList.remove("active");
            if (index === currentSection) {
                dot.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", highlightCurrentSection);
    highlightCurrentSection(); 
});



