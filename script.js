// =========================================================
// El Cuidado del Medio Ambiente — comportamiento compartido
// =========================================================

// --- Menú de navegación móvil ---
document.addEventListener('DOMContentLoaded', function () {
  var botonMenu = document.querySelector('.boton-menu');
  var listaNav = document.querySelector('.nav-lista');

  if (botonMenu && listaNav) {
    botonMenu.addEventListener('click', function () {
      var abierto = listaNav.classList.toggle('abierto');
      botonMenu.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
  }

  // --- Cuestionario "¿Qué tan verde es tu rutina?" ---
  var formulario = document.getElementById('form-cuestionario');
  if (!formulario) return;

  var resultado = document.getElementById('resultado-cuestionario');

  // Respuestas predeterminadas según el puntaje total obtenido.
  var respuestas = [
    {
      max: 3,
      titulo: 'Apenas empiezas tu camino verde 🌱',
      texto: 'Cada gran cambio empieza con un primer paso. Prueba incorporar una sola acción nueva esta semana, como apagar los dispositivos que no uses o separar tus residuos reciclables.'
    },
    {
      max: 6,
      titulo: 'Vas por buen camino 🌿',
      texto: 'Ya tienes hábitos conscientes. Revisa la sección de Acciones Prácticas para sumar uno o dos hábitos más y aumentar tu impacto positivo.'
    },
    {
      max: 9,
      titulo: '¡Tu rutina es muy sostenible! 🌳',
      texto: 'Cuidas el agua, la energía y los residuos de forma consciente. Comparte tus hábitos con alguien más para multiplicar el impacto.'
    },
    {
      max: 12,
      titulo: 'Eres un referente ambiental 🌎',
      texto: 'Tu día a día refleja un compromiso ejemplar con el planeta. Considera involucrarte en iniciativas comunitarias o educativas de tu zona.'
    }
  ];

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    var datos = new FormData(formulario);
    var puntaje = 0;
    ['p1', 'p2', 'p3', 'p4'].forEach(function (nombre) {
      var valor = datos.get(nombre);
      if (valor) puntaje += parseInt(valor, 10);
    });

    var elegido = respuestas[respuestas.length - 1];
    for (var i = 0; i < respuestas.length; i++) {
      if (puntaje <= respuestas[i].max) { elegido = respuestas[i]; break; }
    }

    resultado.innerHTML = '<strong>' + elegido.titulo + '</strong><p style="margin:8px 0 0;color:inherit;">' + elegido.texto + '</p>';
    resultado.classList.add('visible');
    resultado.setAttribute('tabindex', '-1');
    resultado.focus();
  });
});
