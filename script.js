        const typedSuffix = document.querySelector("#typed-suffix");
        const phrases = [" con curiosidad.", " creando paso a paso.", " con ganas de aportar."];
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            typedSuffix.textContent = phrases[0];
        } else {
            let phraseIndex = 0;
            let characterIndex = 0;
            let deleting = false;
            const typeNextCharacter = () => {
                const phrase = phrases[phraseIndex];
                typedSuffix.textContent = phrase.slice(0, characterIndex);
                if (!deleting && characterIndex < phrase.length) {
                    characterIndex += 1;
                    window.setTimeout(typeNextCharacter, 68);
                } else if (!deleting) {
                    deleting = true;
                    window.setTimeout(typeNextCharacter, 1450);
                } else if (characterIndex > 0) {
                    characterIndex -= 1;
                    window.setTimeout(typeNextCharacter, 32);
                } else {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    window.setTimeout(typeNextCharacter, 260);
                }
            };
            typeNextCharacter();
        }

        const revealItems = document.querySelectorAll(".reveal");
        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver((entries, currentObserver) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        currentObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });
            revealItems.forEach((item) => observer.observe(item));
        } else {
            revealItems.forEach((item) => item.classList.add("is-visible"));
        }
