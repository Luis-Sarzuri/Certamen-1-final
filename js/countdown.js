// Configuración de la fecha del evento destacado (9 de septiembre de 2025 a las 11:00 hrs)
const eventDate = new Date('2025-09-10T01:54:50');

function updateCountdown() {  //FUNCION QUE ACTUALIZA EL CONTADOR
    const now = new Date();  //fecha y hora actual
    const timeRemaining = eventDate - now;  //calcula la diferencia en milisegundos
    
        // Si el evento ya comenzo, ocultar el contador y mostrar mensaje
    if (timeRemaining <= 0) { 
        // El evento ya comenzó
        document.getElementById('countdown').classList.add('d-none');  //oculta el contador
        document.getElementById('countdown-ended').classList.remove('d-none'); //muestra el mensaje de que el evento comenzo
        return; 
    }
    
    // Calcular días, horas, minutos y segundos
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24)); //milisegundos en un dia
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)); //milisegundos en una hora
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60)); //milisegundos en un minuto
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000); //milisegundos en un segundo
    
    // Actualizar el DOM
    document.getElementById('days').textContent = days.toString().padStart(2, '0'); //padStart para que siempre tenga 2 digitos
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');  //padStart para que siempre tenga 2 digitos
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');  //padStart para que siempre tenga 2 digitos
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');  //padStart para que siempre tenga 2 digitos
}

// Iniciar el countdown
updateCountdown(); //llama la funcion una vez al cargar la pagina
setInterval(updateCountdown, 1000);  //llama la funcion cada segundo (1000 milisegundos)

