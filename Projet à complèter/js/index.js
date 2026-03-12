
// Dark mode : Créer le code pour ajouter un dark mode au site SkillFacile
const btnDark = document.getElementById("darkmode")
const logo = document.getElementById("logo")

let isActive = false

btnDark.addEventListener('click', ()=>{
    if (isActive===false){
        logo.src = "img/logo-blanc.png"
        document.body.classList.add("darkmondeon")
        isActive= true
        btnDark.textContent = "Désactiver le darkmode"
    } else{
        logo.src = "img/logo-noir.png"
        document.body.classList.remove("darkmondeon")
        isActive = false
        btnDark.textContent = "Activer le darkmode"
    }
})
// Menu responsive : vous devez créer un menu responsive qui s'ouvre et se ferme, tel que représenté sur la vidéo de présentation. Petit bonus : faire la fermeture au scroll et la fermeture lorsqu'une modale s'ouvre
const menu = document.querySelector(".hidden")
var burgerMenu = document.querySelector(".burger_menu")
let menuON = false
burgerMenu.addEventListener('click', ()=>{
    if(menuON === false){
        menu.className = "active"
        menuON = true        
    } else{
        menu.classList.remove("active")
        menuON = false
    }

})
document.addEventListener('scroll', () =>{
    if (menuON === true){
        menu.classList.remove("active")
        menuON = false
        
    }
}, {passive: true })

// modale inscription newsletter : Pour la modale de newsletter, vous devez utiliser les creatElement pour créer tous les éléments qui la compose. Bonus : Mettre en place un message lorsque l'utilisateur s'inscrit.
const newsletterBtn = document.querySelector('#newsletter')
const divAdmin = document.querySelector('#admin')
const templateNews = `<dialog><i class="fa-solid fa-xmark" ></i>
    <form action=""><input type="email" name="" id="" placeholder="Entrez votre email"><input id="submit" type="submit" value="Recevoir la newsletter"></input></form>
</dialog>`
newsletterBtn.addEventListener("click", ()=>{
    menu.classList.remove("active")
    menuON = false
    divAdmin.insertAdjacentHTML("afterbegin", templateNews)
    const newsModal = document.querySelector('dialog') 
    newsModal.showModal()

    const btnClose = document.querySelector('.fa-xmark')

    btnClose.addEventListener('click', ()=>{
        newsModal.close()
        newsModal.remove()
    })

    const subNews = document.querySelector('#submit')
    const newsDialog = document.querySelector('dialog')
    subNews.addEventListener('click', ()=>{
        newsDialog.innerHTML = `<i class="fa-solid fa-xmark" ></i><h2 class="subtitle">félicitation pour votre inscription à la newsletter<h2>`
        const btnClose = document.querySelector('.fa-xmark')
        btnClose.addEventListener('click', ()=>{
            newsModal.close()
            newsModal.remove()
    })
    })
})

// Modale contact : Créer la modale de contact en utilisant la balise dialogue. Pour cette partie là, vous ne devez pas utiliser de creatElement. Bonus : Mettre en place un message lorsque l'utilisateur
const contactBtn = document.querySelector("#contact-button")
const templateContact = `                <dialog id ="contactForm"><h3 class="subtitle">Contactez-nous</h3> <i class="fa-solid fa-xmark" ></i>
                <form action="#" method="post">
                    <input id="name" type="text" placeholder="Votre nom et prénom">
                    <input id="phone" type="tel" placeholder="Votre numéro de téléphone">
                    <input id="company" type="text" placeholder="Le nom de votre entreprise">
                    <input id="mail" type="email" placeholder="Votre adresse mail">
                    <select>
                        <option value="Je veux des renseignements concernant l'accompagnement perso">Je veux des renseignements concernant l'accompagnement perso</option>
                        <option value="Je veux des renseignements concernant l'accompagnement small group">Je veux des renseignements concernant l'accompagnement small group</option>
                        <option value="Je veux des renseignements concernant la formation digitale">Je veux des renseignements concernant la formation digitale</option>
                        <option value="Je veux des renseignements concernant le coaching digital">Je veux des renseignements concernant le coaching digital</option>
                        <option value="J'ai une autre demande">J'ai une autre demande</option>
                    </select>
                    <textarea cols="30" rows="10" placeholder="Précisez votre demande afin de faciliter l'échange lorsqu'un de nos conseillers vous appellera"></textarea>
                    <label for="RGPD"><input id="RGPD" type="checkbox" required="required">  En soumettant ce formulaire, j'accepte que les informations saisies soient transmises par mail à l'équipe de SkillFacile dans le but d'être recontacté concernant la demande effectuée. Je comprends que j'ai un droit de modification, d'accès et de suppression de mes informations personnelles.</label>
                    <input id="submit" type="submit" value="Envoyer la demande">                    
                </form></dialog>`

contactBtn.addEventListener('click', ()=>{
        menu.classList.remove("active")
        menuON = false
    document.body.insertAdjacentHTML('afterbegin', templateContact)
    const contact = document.querySelector("dialog")
    contact.showModal()
    const btnCloseContact = document.querySelector('.fa-xmark')
    btnCloseContact.addEventListener('click', ()=>{
        contact.remove()
        contact.close()
    })
    const subForm = document.querySelector('#submit')
    subForm.addEventListener('click', ()=>{
        
        const contactDialog = document.querySelector("dialog")
        contactDialog.innerHTML = `<h3 class="subtitle">Contactez-nous</h3> <i class="fa-solid fa-xmark" ></i><p>Votre message a bien été envoyé</p>`
        const btnCloseContact = document.querySelector('.fa-xmark')
        btnCloseContact.addEventListener('click', ()=>{
        contact.remove()
        contact.close()
    })
    })
})


// Bonus supplémentaire : Fermer le menu responsive a l'ouverture de la modale