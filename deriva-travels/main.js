// main.js — Deriva Travels
// Programación para Internet — Universidad Anáhuac Querétaro

// FECHA Y HORA EN TIEMPO REAL (se actualiza cada segundo)
function mostrarFecha() {
  var ahora = new Date();

  var dias  = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  var meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio',
               'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

  var diaSemana = dias[ahora.getDay()];
  var dia       = ahora.getDate();
  var mes       = meses[ahora.getMonth()];
  var anio      = ahora.getFullYear();

  var horas    = ahora.getHours();
  var minutos  = ahora.getMinutes();
  var segundos = ahora.getSeconds();
  var ampm     = horas >= 12 ? 'pm' : 'am';

  horas    = horas % 12 || 12;
  minutos  = minutos  < 10 ? '0' + minutos  : minutos;
  segundos = segundos < 10 ? '0' + segundos : segundos;

  var cadena = diaSemana + ', ' + dia + ' de ' + mes + ' de ' + anio +
               '  |  ' + horas + ':' + minutos + ':' + segundos + ' ' + ampm;

  var el = document.getElementById('datetime-bar');
  if (el) {
    el.textContent = cadena;
  }
}

// INICIALIZACIÓN con jQuery
$(document).ready(function() {

  // Iniciar reloj
  mostrarFecha();
  setInterval(mostrarFecha, 1000);

  // bxSlider — solo si hay un slider en la página
  if ($('.galeria').length) {
    $('.galeria').bxSlider({
      auto:       true,       // Avance automático
      mode:       'fade',     // Transición tipo fade
      captions:   true,       // Mostrar títulos de imágenes
      slideWidth: 1000,       // Ancho del slide
      responsive: true,       // Adaptable al tamaño de ventana
      pager:      true,       // Puntos de paginación
      controls:   true,       // Flechas de control
      speed:      900,        // Velocidad de transición (ms)
      pause:      4500,       // Tiempo entre slides (ms)
      autoHover:  true        // Pausar al pasar el mouse
    });
  }

});
