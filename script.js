// Barre de navigation responsive
const menuNav = document.querySelectorAll(".menu a");
const menuNavItem = document.querySelectorAll(".page");
menuNav.forEach(menu => {
    menu.addEventListener("click", function (e) {
        e.preventDefault();
        menuNav.forEach(nav => {
            nav.classList.remove("active");
        });
        menuNavItem.forEach(item => {
            item.classList.remove("active");
        });
        this.classList.add("active");
        const id = this.dataset.section;
        document.getElementById(id).classList.add("active");
    });
});

// Button de fermeture/ouverture responsive
const menuBtn = document.getElementById("menu-btn");
const menuItem = document.getElementById("menu");
menuBtn.addEventListener("click", function () {
    menuItem.classList.toggle("active");
    menuBtn.innerHTML = menuItem.classList.contains("active") ?
        '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    menuNav.forEach(menu => {
        menu.addEventListener("click", () => {
            menuItem.classList.remove("active");
            menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });
});

// Type de projet responsive
const projetType = document.querySelectorAll(".projet-type a");
const projetTypeItem = document.querySelectorAll(".projet-item");
projetType.forEach(type => {
    type.addEventListener("click", function(e) {
        e.preventDefault();
        projetType.forEach(types => {
            types.classList.remove("active");
        });
        this.classList.add("active");
        const projet = this.dataset.section;
        projetTypeItem.forEach(item => {
            if (projet === "all" || item.dataset.section === projet) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

// Voir mes projets et Me contacter
const projects = document.getElementById("btn-projets");
const contacts = document.querySelectorAll(".btn-contact");
projects.addEventListener("click", function(){
    document.querySelector('[data-section = "projets"]').click();
});
contacts.forEach(contact =>{
    contact.addEventListener("click", ()=>{
        document.querySelector('[data-section="contact"]').click();
    });
});

// Alert
const welcomeAlert = document.getElementById("welcome-alert");
const closeAlert = document.getElementById("close-alert");
closeAlert.addEventListener("click", () =>{
    welcomeAlert.classList.add("hide");
})

// Mes projets recents
const projetsAll = document.querySelectorAll(".projet-item");
const projetsRecents = document.getElementById("projet-recents");
projetsAll.forEach((projet, index) => {
    if (index < 3) {
        projetsRecents.appendChild(projet.cloneNode(true));
    }
});

// Formulaire de contact
const form = document.querySelector(".form-contact");
const formButon = document.getElementById("submit-btn");
const formMessage = document.getElementById("form-message");
form.addEventListener("submit", async function(e) {
    e.preventDefault();
    formButon.disabled = true;
    formButon.textContent = "Envoi...";
    const formData = new FormData(form);
    try {
        const reponse = await fetch(form.action, {
            method : "POST", body : formData, headers : {
                "Accept" : "application/json"
            }
        });
        if (reponse.ok) {
            formMessage.textContent = "✅ Message envoyé avec succès ! Merci pour votre message.";
            formMessage.className = "success";
            form.reset();
        } else {
            formMessage.textContent = "❌ Une erreur est survenue. Veuillez réessayer.";
            formMessage.className = "error";
        }
    }
    catch(error) {
        formMessage.textContent = "❌ Impossible d'envoyer le message. Vérifiez votre connexion.";
        formMessage.className ="error";
    }
    formButon.disabled = false;
    formButon.textContent = "Envoyer";
});