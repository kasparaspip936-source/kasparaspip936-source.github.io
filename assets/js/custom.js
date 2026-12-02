

document.addEventListener("DOMContentLoaded", () => {
    const nameInput = document.getElementById("UserName");
    const surnameInput = document.getElementById("UserNameS");
    const emailInput = document.getElementById("UserEmail");
    const telInput = document.getElementById("UserTelNr");
    const adrInput = document.getElementById("UserAdr");
    const submitBtn = document.getElementById("submitBtn");

    // Leidžiamos tik lietuviškos ir lotyniškos raidės bei tarpas/brūkšnelis (dvigubiems vardams)
    const nameRegex = /^[a-zA-ZąčęėįšųūžĄČĘĖĮŠŲŪŽ\s-]+$/;
    // Standartinis el. pašto formatas
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Pagalbinė funkcija klaidoms rodyti / slėpti
    function setError(input, errorId, message) {
        const errorEl = document.getElementById(errorId);
        if (message) {
            errorEl.textContent = message;
            input.classList.add("input-invalid");
            input.classList.remove("input-valid");
            return false;
        } else {
            errorEl.textContent = "";
            input.classList.remove("input-invalid");
            input.classList.add("input-valid");
            return true;
        }
    }

    // Automatinis telefono numerio formatavimas (+370 6xx xxxxx)
    telInput.addEventListener("input", (e) => {
        // Paliekame tik skaitmenis
        let digits = e.target.value.replace(/\D/g, "");

        // Jei vartotojas pradeda vesti "86..." arba "06...", pakeičiame į "3706..."
        if (digits.startsWith("86") || digits.startsWith("06")) {
            digits = "370" + digits.slice(1);
        } else if (digits.startsWith("6")) {
            digits = "370" + digits;
        }

        // Apribojame ilgį iki 11 skaitmenų (370 + 8 skaitmenys)
        digits = digits.slice(0, 11);

        // Suformatuojame su "+" ir tarpais: +370 6xx xxxxx
        let formatted = "";
        if (digits.length > 0) {
            formatted = "+" + digits.slice(0, 3);
        }
        if (digits.length > 3) {
            formatted += " " + digits.slice(3, 6);
        }
        if (digits.length > 6) {
            formatted += " " + digits.slice(6, 11);
        }

        e.target.value = formatted;
        validateForm();
    });

    // Visos formos tikrinimas realiu laiku
    function validateForm() {
        let isValid = true;

        // 1. Vardas
        const nameVal = nameInput.value.trim();
        if (nameVal === "") {
            isValid = setError(nameInput, "err-UserName", "") && false;
            nameInput.classList.remove("input-invalid", "input-valid");
        } else if (!nameRegex.test(nameVal)) {
            isValid = setError(nameInput, "err-UserName", "Vardas gali būti sudarytas tik iš raidžių.");
        } else {
            setError(nameInput, "err-UserName", "");
        }

        // 2. Pavardė
        const surnameVal = surnameInput.value.trim();
        if (surnameVal === "") {
            isValid = setError(surnameInput, "err-UserNameS", "") && false;
            surnameInput.classList.remove("input-invalid", "input-valid");
        } else if (!nameRegex.test(surnameVal)) {
            isValid = setError(surnameInput, "err-UserNameS", "Pavardė gali būti sudaryta tik iš raidžių.");
        } else {
            setError(surnameInput, "err-UserNameS", "");
        }

        // 3. El. paštas
        const emailVal = emailInput.value.trim();
        if (emailVal === "") {
            isValid = setError(emailInput, "err-UserEmail", "") && false;
            emailInput.classList.remove("input-invalid", "input-valid");
        } else if (!emailRegex.test(emailVal)) {
            isValid = setError(emailInput, "err-UserEmail", "Netinkamas el. pašto formatas (pvz., vardas@pastas.lt).");
        } else {
            setError(emailInput, "err-UserEmail", "");
        }

        // 4. Telefonas (turi būti 11 skaitmenų, t. y. 15 simbolių su tarpais ir "+")
        const telDigits = telInput.value.replace(/\D/g, "");
        if (telDigits.length === 0) {
            isValid = setError(telInput, "err-UserTelNr", "") && false;
            telInput.classList.remove("input-invalid", "input-valid");
        } else if (telDigits.length < 11) {
            isValid = setError(telInput, "err-UserTelNr", "Įveskite pilną telefono numerį (+370 6xx xxxxx).");
        } else {
            setError(telInput, "err-UserTelNr", "");
        }

        // 5. Adresas
        const adrVal = adrInput.value.trim();
        if (adrVal === "") {
            isValid = setError(adrInput, "err-UserAdr", "") && false;
            adrInput.classList.remove("input-invalid", "input-valid");
        } else if (adrVal.length < 4) {
            isValid = setError(adrInput, "err-UserAdr", "Įveskite pilną adresą.");
        } else {
            setError(adrInput, "err-UserAdr", "");
        }

        // Įjungiame arba išjungiame mygtuką "Siųsti"
        submitBtn.disabled = !isValid;
        return isValid;
    }

    // Prijungiame tikrinimą visiems tekstiniams laukams
    [nameInput, surnameInput, emailInput, adrInput].forEach(input => {
        input.addEventListener("input", validateForm);
    });

    // Padarome validateForm pasiekiamą išorėje (kad veiktų išvalius formą)
    window.triggerValidation = validateForm;
});

// Mygtuko "Išvalyti" funkcija
function clearForm() {
    const form = document.getElementById("quizForm");
    form.reset(); // Išvalo visus input ir checkbox laukelius

    // Pašaliname visas klaidų žinutes ir spalvų rėmelius
    document.querySelectorAll(".error-msg").forEach(el => el.textContent = "");
    document.querySelectorAll("#quizForm input").forEach(input => {
        input.classList.remove("input-invalid", "input-valid");
    });

    // Išvalome rezultatų blokus
    document.getElementById("finalScore").textContent = "";
    document.getElementById("participantResult").innerHTML = "";

    // Vėl išjungiame mygtuką "Siųsti"
    document.getElementById("submitBtn").disabled = true;
}

// Mygtuko "Siųsti" funkcija
function checkAnswer() {
    if (!window.triggerValidation()) {
        return;
    }

    const name = document.getElementById("UserName").value.trim();
    const nameS = document.getElementById("UserNameS").value.trim();
    const email = document.getElementById("UserEmail").value.trim();
    const telnr = document.getElementById("UserTelNr").value.trim();
    const adr = document.getElementById("UserAdr").value.trim();

    const correctAnswers = {
        q1: ["Rotorius", "Statorius"],
        q2: ["Gelžbetonis", "Plienas"],
        q3: ["Kondensatorius", "Akumuliatorius"]
    };

    let totalScore = 0;

    for (let question in correctAnswers) {
        const selected = Array.from(
            document.querySelectorAll(`input[name="${question}"]:checked`)
        ).map(input => input.value);

        const correct = correctAnswers[question];

        const isCorrect =
            selected.length === 2 &&
            correct.every(answer => selected.includes(answer));

        if (isCorrect) {
            totalScore += 10;
        } else if (selected.length === 1 && correct.includes(selected[0])) {
            totalScore += 5;
        }
    }

    const participant = {
        name: name,
        nameS: nameS,
        email: email,
        telnr: telnr,
        adr: adr,
        score: totalScore,
        date: new Date().toLocaleString()
    };

    let participants = JSON.parse(localStorage.getItem("participants") || "[]");
    participants.push(participant);
    localStorage.setItem("participants", JSON.stringify(participants));

    document.getElementById("finalScore").textContent =
        name + ", tavo rezultatas: " + totalScore + " / 30 taškų!";

    const resultBox = document.getElementById("participantResult");
    if (resultBox) {
        resultBox.innerHTML = `
            <div class="result-card">
                <p>Vardas: ${participant.name}</p>
                <p>Pavardė: ${participant.nameS}</p>
                <p>El. paštas: <a href="mailto:${participant.email}">${participant.email}</a></p>
                <p>Tel. Numeris: ${participant.telnr}</p>
                <p>Adresas: ${participant.adr}</p>
            </div>
        `;
    }

    console.log("Išsaugoti dalyviai:", participants);
}


const pradiniaiSkills = [
    { pavadinimas: "AutoCAD projektavimas", busena: "Atlikta", taskai: 120 },
    { pavadinimas: "Python programavimas", busena: "Atlikta", taskai: 112 },
    { pavadinimas: "Elektros darbai", busena: "Mokomasi", taskai: 93 },
    { pavadinimas: "MATLAB", busena: "Mokomasi", taskai: 65 },
    { pavadinimas: "PCB projektavimas", busena: "Planuojama", taskai: 23 },
    { pavadinimas: "Puslapių kūrimas", busena: "Planuojama", taskai: 35 }
];

const STORAGE_KEY = "mano_igudziai_data";

// 2. Užkrauname išsaugotus duomenis iš localStorage (jei yra)
function uzkrautiSkills() {
    const issaugoti = localStorage.getItem(STORAGE_KEY);
    if (issaugoti) {
        try {
            return JSON.parse(issaugoti);
        } catch (e) {
            console.error("Klaida nuskaitant duomenis iš localStorage:", e);
        }
    }
    // Jei nieko neišsaugota, grąžiname pradinių duomenų kopiją
    return JSON.parse(JSON.stringify(pradiniaiSkills));
}

// 3. Išsaugome dabartinį sąrašą į localStorage
function issaugotiSkills() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
}

let skills = uzkrautiSkills();

function gautiLygioInfo(taskai) {
    if (taskai <= 40) {
        return {
            lygis: "1 lygis (Pradedantysis)",
            procentai: (taskai / 40) * 100,
            likoText: `Iki 2 lygio liko: ${41 - taskai} tšk.`,
            klase: "level-1"
        };
    } else if (taskai <= 80) {
        return {
            lygis: "2 lygis (Praktikantas)",
            procentai: ((taskai - 40) / 40) * 100,
            likoText: `Iki 3 lygio liko: ${81 - taskai} tšk.`,
            klase: "level-2"
        };
    } else if (taskai <= 100) {
        return {
            lygis: "3 lygis (Specialistas)",
            procentai: ((taskai - 80) / 20) * 100,
            likoText: `Iki 4 lygio liko: ${101 - taskai} tšk.`,
            klase: "level-3"
        };
    } else {
        return {
            lygis: "4 lygis (Profesionalas)",
            procentai: 100,
            likoText: "Pasiektas aukščiausias lygis!",
            klase: "level-4"
        };
    }
}

function atnaujintiLentele() {
    const visoIgudziu = skills.length;
    const atliktuIgudziu = skills.filter(skill => skill.busena === "Atlikta").length;
    const procentas = visoIgudziu > 0 
        ? Math.round((atliktuIgudziu / visoIgudziu) * 100) 
        : 0;

    const visoEl = document.getElementById("viso-igudziu");
    const atliktuEl = document.getElementById("atliktu-igudziu");
    const procentasEl = document.getElementById("atliktu-procentas");

    if (visoEl && atliktuEl && procentasEl) {
        visoEl.textContent = visoIgudziu;
        atliktuEl.textContent = atliktuIgudziu;
        procentasEl.textContent = `${procentas}%`;
    }
}

const grupes = ["Atlikta", "Mokomasi", "Planuojama"];
const container = document.getElementById("skills-container");

function atvaizduotiSkills() {
    if (!container) return;
    container.innerHTML = "";

    // Atnaujiname statistikos lentelę
    atnaujintiLentele();

    // Apskaičiuojame bendrus taškus tik iš "Atlikta" kategorijos
    const bendriTaskai = skills
        .filter(skill => skill.busena === "Atlikta")
        .reduce((suma, skill) => suma + skill.taskai, 0);

    // Sukuriame bendrų taškų suvestinę
    const suvestine = document.createElement("div");
    suvestine.classList.add("total-points-box");
    suvestine.innerHTML = `<h2>Bendri surinkti taškai: <span>${bendriTaskai}</span> tšk.</h2>`;
    container.appendChild(suvestine);

    // Generuojame kategorijas ir korteles
    grupes.forEach(busena => {
        const grupesSkills = skills.filter(skill => skill.busena === busena);

        const grupe = document.createElement("div");
        grupe.classList.add("skill-group");

        grupe.innerHTML = `
            <h2>${busena} (${grupesSkills.length})</h2>
            <div class="skills-grid"></div>
        `;

        const grid = grupe.querySelector(".skills-grid");

        grupesSkills.forEach(skill => {
            const lygioInfo = gautiLygioInfo(skill.taskai);

            const card = document.createElement("div");
            card.classList.add("skill-card");

            card.innerHTML = `
                <h3>${skill.pavadinimas}</h3>
                <p>Taškai: <strong>${skill.taskai}</strong> (${lygioInfo.lygis})</p>
                <p class="next-level-info">${lygioInfo.likoText}</p>

                <div class="progress-bar">
                    <div class="progress ${lygioInfo.klase}"
                         style="width: ${lygioInfo.procentai}%">
                    </div>
                </div>

                <div class="status-buttons">
                    ${grupes.map(btnBusena => `
                        <button 
                            type="button"
                            class="status-btn ${skill.busena === btnBusena ? 'active' : ''}" 
                            data-busena="${btnBusena}">
                            ${btnBusena}
                        </button>
                    `).join("")}
                </div>
            `;

            const buttons = card.querySelectorAll(".status-btn");
            buttons.forEach(btn => {
                btn.addEventListener("click", () => {
                    const naujaBusena = btn.getAttribute("data-busena");
                    if (skill.busena !== naujaBusena) {
                        skill.busena = naujaBusena;
                        issaugotiSkills(); // 4. Išsaugome pakeitimą į localStorage
                        atvaizduotiSkills();
                    }
                });
            });

            grid.appendChild(card);
        });

        container.appendChild(grupe);
    });
}

// Paleidžiame kodą
atvaizduotiSkills();