/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')

    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
    const scrollDown = window.scrollY

  sections.forEach(current =>{
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')
        
        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
            sectionsClass.classList.add('active-link')
        }else{
            sectionsClass.classList.remove('active-link')
        }                                                    
    })
}
window.addEventListener('scroll', scrollActive)

/*===== TYPEWRITER EFFECT =====*/
const typewriterText = document.getElementById('typewriter');
const texts = ['Software Engineer', 'Problem Solver', 'Graphics Designer'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typewriterText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = 80;
    
    if (isDeleting) {
        typeSpeed /= 2;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 1000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typeSpeed = 200;
    }
    
    setTimeout(typeWriter, typeSpeed);
}


document.addEventListener('DOMContentLoaded', function() {
    setTimeout(typeWriter, 1000);
});

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,

});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.skills__data, .work__img, .contact__input',{interval: 200}); 

/*===== CONTACT FORM VALIDATION =====*/
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const successMessage = document.getElementById('successMessage');

    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    
    function validateName() {
        const name = nameInput.value.trim();
        if (name.length < 2 || name.length > 50) {
            nameInput.classList.add('is-invalid');
            nameInput.classList.remove('is-valid');
            return false;
        } else {
            nameInput.classList.add('is-valid');
            nameInput.classList.remove('is-invalid');
            return true;
        }
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        if (!emailRegex.test(email)) {
            emailInput.classList.add('is-invalid');
            emailInput.classList.remove('is-valid');
            return false;
        } else {
            emailInput.classList.add('is-valid');
            emailInput.classList.remove('is-invalid');
            return true;
        }
    }

    function validateMessage() {
        const message = messageInput.value.trim();
        if (message.length < 10 || message.length > 500) {
            messageInput.classList.add('is-invalid');
            messageInput.classList.remove('is-valid');
            return false;
        } else {
            messageInput.classList.add('is-valid');
            messageInput.classList.remove('is-invalid');
            return true;
        }
    }

    //  validation 
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', function() {
        if (nameInput.classList.contains('is-invalid')) {
            validateName();
        }
    });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function() {
        if (emailInput.classList.contains('is-invalid')) {
            validateEmail();
        }
    });

    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', function() {
        if (messageInput.classList.contains('is-invalid')) {
            validateMessage();
        }
    });

    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

       
        if (isNameValid && isEmailValid && isMessageValid) {
           
            contactForm.style.opacity = '0.7';
            
           
            setTimeout(function() {
            
                successMessage.style.display = 'block';
                
              
                contactForm.reset();
                
                
                nameInput.classList.remove('is-valid', 'is-invalid');
                emailInput.classList.remove('is-valid', 'is-invalid');
                messageInput.classList.remove('is-valid', 'is-invalid');
                
            
                contactForm.style.opacity = '1';
                
                
                setTimeout(function() {
                    successMessage.style.display = 'none';
                }, 5000);
            }, 1000);
        }
    });
}); 
