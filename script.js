

    // =============================
    // 1. TABLEAU DES NIVEAUX
    // (plus besoin de mettre les lettres,
    //  juste le mot et les images !)
    // =============================
    const niveaux = [
        {
            mot: "FOI",
            images: [
                "oi/WhatsApp Image 2026-04-14 at 10.58.09 (1).jpeg",
                "oi/WhatsApp Image 2026-04-14 at 10.58.09.jpeg",
                "oi/WhatsApp Image 2026-04-14 at 10.58.10 (1).jpeg",
                "oi/WhatsApp Image 2026-04-14 at 10.58.10.jpeg"
            ]
        },
        {
            mot: "AMOUR",
            images: [
                "amour/WhatsApp Image 2026-04-14 at 08.20.23.jpeg",
                "amour/WhatsApp Image 2026-04-14 at 08.20.24.jpeg",
                "amour/WhatsApp Image 2026-04-14 at 08.20.26.jpeg",
                "amour/WhatsApp Image 2026-04-14 at 08.20.30.jpeg"
            ]
        },
        {
            mot: "FEU",
            images: [
                "feu/WhatsApp Image 2026-04-14 at 08.22.22.jpeg",
                "feu/WhatsApp Image 2026-04-14 at 08.22.23.jpeg",
                "feu/WhatsApp Image 2026-04-14 at 08.22.25.jpeg",
                "feu/WhatsApp Image 2026-04-14 at 08.22.26.jpeg"
            ]
        },
        {
            mot: "EAU",
            images: [
                "eau/WhatsApp Image 2026-04-14 at 08.24.41.jpeg",
                "eau/WhatsApp Image 2026-04-14 at 08.24.45.jpeg",
                "eau/WhatsApp Image 2026-04-14 at 08.24.50.jpeg",
                "eau/WhatsApp Image 2026-04-14 at 08.25.03.jpeg"
            ]
        },
        {
            mot: "SPORT",
            images: [
                "sport/WhatsApp Image 2026-04-14 at 08.30.56.jpeg",
                "sport/WhatsApp Image 2026-04-14 at 08.31.00.jpeg",
                "sport/WhatsApp Image 2026-04-14 at 08.31.02.jpeg",
                "sport/WhatsApp Image 2026-04-14 at 08.31.07.jpeg"
            ]
        },
        {
            mot: "MATHS",
            images: [
                "math/WhatsApp Image 2026-04-14 at 08.31.25.jpeg",
                "math/WhatsApp Image 2026-04-14 at 08.31.27.jpeg",
                "math/WhatsApp Image 2026-04-14 at 08.31.28.jpeg",
                "math/WhatsApp Image 2026-04-14 at 08.31.32.jpeg"
            ]
        },
        {
            mot: "PLAY",
            images: [
                "play/WhatsApp Image 2026-04-14 at 10.19.55 (1).jpeg",
                "play/WhatsApp Image 2026-04-14 at 10.19.55.jpeg",
                "play/WhatsApp Image 2026-04-14 at 10.19.56 (1).jpeg",
                "play/WhatsApp Image 2026-04-14 at 10.19.56.jpeg"
            ]
        },
        {
            mot: "ECOLE",
            images: [
                "ECOLE/WhatsApp Image 2026-04-14 at 10.21.02 (1).jpeg",
                "ECOLE/WhatsApp Image 2026-04-14 at 10.21.02 (2).jpeg",
                "ECOLE/WhatsApp Image 2026-04-14 at 10.21.02 (3).jpeg",
                "ECOLE/WhatsApp Image 2026-04-14 at 10.21.02.jpeg"
            ]
        },
        {
            mot: "HTML",
            images: [
                "codeh/WhatsApp Image 2026-04-14 at 10.26.59.jpeg",
                "codeh/WhatsApp Image 2026-04-14 at 10.27.00 (1).jpeg",
                "codeh/WhatsApp Image 2026-04-14 at 10.27.00 (2).jpeg",
                "codeh/WhatsApp Image 2026-04-14 at 10.27.00.jpeg"
            ]
        },
        {
            mot: "CSS",
            images: [
                "codec/WhatsApp Image 2026-04-14 at 10.30.11 (1).jpeg",
                "codec/WhatsApp Image 2026-04-14 at 10.30.11 (2).jpeg",
                "codec/WhatsApp Image 2026-04-14 at 10.30.11 (3).jpeg",
                "codec/WhatsApp Image 2026-04-14 at 10.30.11.jpeg"
            ]
        }
    ];


    // =============================
    // 2. FONCTION QUI GENERE LES LETTRES
    // Prend le mot et ajoute 3 lettres
    // aléatoires qui ne sont pas dans le mot
    // =============================
    function genererLettres(mot) {
        let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        // On commence avec les lettres du mot
        // split("") transforme "FOI" en ["F","O","I"]
        let lettres = mot.split("");

        // On ajoute des lettres aléatoires jusqu'à avoir +3 lettres
        while (lettres.length < mot.length + 3) {
            let lettre = alphabet[Math.floor(Math.random() * 26)];

            // On vérifie que la lettre n'est pas déjà dans le mot
            if (!mot.includes(lettre)) {
                lettres.push(lettre);
            }
        }

        // On mélange tout pour que les lettres du mot
        // ne soient pas toujours au début
        return lettres.sort(() => Math.random() - 0.5);
    }


    // =============================
    // 3. GENERATION AUTOMATIQUE DES NIVEAUX
    // =============================
    function genererNiveaux() {
        let game = document.getElementById("game");

        niveaux.forEach((niveau, index) => {
            let num = index + 1;

            let divLevel = document.createElement("div");
            divLevel.classList.add("level");
            divLevel.id = "level" + num;
            if (num !== 1) divLevel.style.display = "none";

            // HEADER
            divLevel.innerHTML = `
                <div class="header">
                    <div class="nom"><p>UTILISATEUR</p></div>
                    <div class="levels"><span> ${num}</span></div>
                    <div class="piece"><p class="coinDisplay">0 💰</p></div>
                </div>
            `;

            // IMAGES
            let divImages = document.createElement("div");
            divImages.classList.add("images");
            niveau.images.forEach(src => {
                let img = document.createElement("img");
                img.src = src;
                img.alt = "";
                divImages.appendChild(img);
            });
            divLevel.appendChild(divImages);

            // CASES DU MOT
            let divWord = document.createElement("div");
            divWord.classList.add("word");
            for (let i = 0; i < niveau.mot.length; i++) {
                let span = document.createElement("span");
                divWord.appendChild(span);
            }
            divLevel.appendChild(divWord);

            // BOUTONS LETTRES (générés aléatoirement !)
            let divLetters = document.createElement("div");
            divLetters.classList.add("letters");
            genererLettres(niveau.mot).forEach(lettre => {
                let btn = document.createElement("button");
                btn.textContent = lettre;
                btn.onclick = function() { addLetter(this, lettre); };
                divLetters.appendChild(btn);
            });
            divLevel.appendChild(divLetters);

            // BOUTONS VALIDER + SUPPRIMER
            let divBtns = document.createElement("div");
            divBtns.style.cssText = "display:flex; gap:12px; align-items:center;";

            let btnValider = document.createElement("button");
            btnValider.textContent = "Valider";
            btnValider.classList.add("verifier");
            btnValider.onclick = function() { checkWord(niveau.mot, num); };

            let btnSuppr = document.createElement("button");
            btnSuppr.textContent = "⌫";
            btnSuppr.classList.add("btn-delete");
            btnSuppr.onclick = function() { deleteLetter(this); };

            divBtns.appendChild(btnValider);
            divBtns.appendChild(btnSuppr);
            divLevel.appendChild(divBtns);

            // MESSAGE
            let p = document.createElement("p");
            p.classList.add("msg");
            p.id = "msg" + num;
            divLevel.appendChild(p);

            game.appendChild(divLevel);
        });
    }

    genererNiveaux();


    // =============================
    // 4. LOGIQUE DU JEU
    // =============================
    let pieces = 0;

    function updateCoins() {
        document.querySelectorAll(".coinDisplay").forEach(el => {
            el.textContent = pieces + " 💰";
        });
    }

    function addLetter(button, letter) {
        let level = button.closest(".level");
        let slots = level.querySelectorAll(".word span");

        for (let slot of slots) {
            if (slot.textContent === "") {
                slot.textContent = letter;
                button.disabled = true;
                break;
            }
        }
    }

    function deleteLetter(button) {
        let level = button.closest(".level");
        let slots = level.querySelectorAll(".word span");
        let buttons = level.querySelectorAll(".letters button");

        for (let i = slots.length - 1; i >= 0; i--) {
            if (slots[i].textContent !== "") {
                let letter = slots[i].textContent;
                slots[i].textContent = "";

                buttons.forEach(btn => {
                    if (btn.textContent === letter && btn.disabled) {
                        btn.disabled = false;
                    }
                });

                break;
            }
        }
    }

    function checkWord(correctWord, levelNum) {
        let level = document.getElementById("level" + levelNum);
        let slots = level.querySelectorAll(".word span");
        let word = "";

        slots.forEach(s => word += s.textContent);

        let msg = document.getElementById("msg" + levelNum);

        if (word === correctWord) {
            msg.textContent = "✅ Bravo !";
            pieces += 10;
            updateCoins();

            setTimeout(() => {
                level.style.display = "none";

                let next = document.getElementById("level" + (levelNum + 1));
                if (next) {
                    next.style.display = "flex";
                } else {
                    let endScreen = document.getElementById("endScreen");
                    endScreen.style.display = "flex";
                    document.getElementById("finalCoins").textContent = "Pièces totales : " + pieces + " 💰";
                }
            }, 1000);

        } else {
            msg.textContent = "❌ Mauvais mot";

            setTimeout(() => {
                slots.forEach(s => s.textContent = "");
                let buttons = level.querySelectorAll(".letters button");
                buttons.forEach(btn => btn.disabled = false);
                msg.textContent = "";
            }, 1000);
        }
    }

