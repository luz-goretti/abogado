
function scrollToSection(id){
    document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('status').innerText = "Mensaje enviado (simulado). ¡Gracias por contactarnos!";
});
