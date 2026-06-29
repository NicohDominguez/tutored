$(document).ready(function () {

  $(window).scroll(function () {
    if ($(this).scrollTop() > 20) {
      $('.navbar-tutorred').addClass('scrolled');
    } else {
      $('.navbar-tutorred').removeClass('scrolled');
    }
  });

  if ($('#searchInput').length > 0) {
    initAutocomplete();
  }

  $('#modoUrgente').change(function () {
    if ($(this).is(':checked')) {
      $('#urgentBanner').show();
      $('#resultCount').text('4');
    } else {
      $('#urgentBanner').hide();
      $('#resultCount').text('12');
    }
  });

  $('#applyFilters').click(function () {
    var cantidad = Math.floor(Math.random() * 10) + 3;
    $('#resultCount').text(cantidad);
    var boton = $(this);
    boton.text('Filtros aplicados');
    boton.css({ 'background': 'var(--green)', 'border-color': 'var(--green)' });
    setTimeout(function () {
      boton.text('Aplicar filtros');
      boton.css({ 'background': '', 'border-color': '' });
    }, 1800);
  });

  initCalendario();
  initTimeSlots();
  initModalidad();

  $('input[name="duration"]').change(function () {
    actualizarPrecio();
  });

  initFlujoreserva();

  if ($('#registrationForm').length > 0) {
    initFormularioRegistro();
  }

  initToggleRol();
  initFAQ();
  initPanelTabs();
  initEstrellas();

});

var MATERIAS = [
  'Algoritmos y Estructuras de Datos', 'Calculo I', 'Calculo II',
  'Algebra Lineal', 'Fisica I', 'Fisica II', 'Quimica General',
  'Base de Datos', 'Programacion Orientada a Objetos',
  'Redes de Computadoras', 'Sistemas Operativos', 'Estadistica',
  'Probabilidad y Estadistica', 'Analisis Matematico',
  'Programacion II', 'Arquitectura de Computadoras',
  'Economia General', 'Contabilidad', 'Ingles Tecnico',
  'Matematica Discreta', 'Ingenieria de Software'
];

function crearItemDropdown(materia) {
  var item = $('<div></div>').addClass('search-dropdown-item').text(materia);
  item.on('mousedown', function () {
    $('#searchInput').val(materia);
    $('#searchDropdown').hide();
  });
  return item;
}

function initAutocomplete() {
  $('#searchInput').on('input', function () {
    var busqueda = $(this).val().toLowerCase();
    $('#searchDropdown').empty();

    if (busqueda.length < 2) {
      $('#searchDropdown').hide();
      return;
    }

    var coincidencias = [];
    for (var i = 0; i < MATERIAS.length; i++) {
      if (MATERIAS[i].toLowerCase().indexOf(busqueda) !== -1) {
        coincidencias.push(MATERIAS[i]);
      }
    }

    if (coincidencias.length === 0) {
      $('#searchDropdown').hide();
      return;
    }

    var limite = coincidencias.length > 6 ? 6 : coincidencias.length;

    for (var j = 0; j < limite; j++) {
      $('#searchDropdown').append(crearItemDropdown(coincidencias[j]));
    }

    $('#searchDropdown').show();
  });

  $('#searchInput').on('blur', function () {
    setTimeout(function () {
      $('#searchDropdown').hide();
    }, 200);
  });
}

function initCalendario() {
  $('.calendar-day.available').click(function () {
    $('.calendar-day.available').removeClass('selected');
    $(this).addClass('selected');
    verificarPaso1();
    actualizarPrecio();
  });
}

function initTimeSlots() {
  $('.time-slot:not(.disabled)').click(function () {
    $('.time-slot').removeClass('selected');
    $(this).addClass('selected');
    verificarPaso1();
    actualizarPrecio();
  });
}

function verificarPaso1() {
  var hayDia = $('.calendar-day.selected').length > 0;
  var hayHorario = $('.time-slot.selected').length > 0;
  if (hayDia && hayHorario) {
    $('#continueBtn').removeAttr('disabled');
  } else {
    $('#continueBtn').attr('disabled', 'disabled');
  }
}

function initModalidad() {
  $('.modality-option').click(function () {
    $('.modality-option').removeClass('selected');
    $(this).addClass('selected');
  });
}

function actualizarPrecio() {
  var duracion = 1;
  if ($('input[name="duration"]:checked').length > 0) {
    duracion = parseInt($('input[name="duration"]:checked').val());
  }
  var total = 800 * duracion;
  $('#totalPrice').text('$' + total);
  $('#finalPrice').text('$' + total);
}

function initFlujoreserva() {
  if ($('#step1').length === 0) return;

  verificarPaso1();

  $('#continueBtn').click(function () {
    if ($('.calendar-day.selected').length === 0 || $('.time-slot.selected').length === 0) {
      mostrarAlerta('Selecciona una fecha y un horario para continuar.', 'warning');
      return;
    }
    llenarResumenPaso2();
    $('#step1').hide();
    $('#step2').show();
    actualizarBarraProgreso(2);
    $('html, body').animate({ scrollTop: 0 }, 400);
  });

  $('#backBtn2').click(function () {
    $('#step2').hide();
    $('#step1').show();
    actualizarBarraProgreso(1);
  });

  $('#continueBtn2').click(function () {
    $('#step2').hide();
    $('#step3').show();
    actualizarBarraProgreso(3);
    $('html, body').animate({ scrollTop: 0 }, 400);
  });

  $('#backBtn3').click(function () {
    $('#step3').hide();
    $('#step2').show();
    actualizarBarraProgreso(2);
  });

  $('#confirmBtn').click(function () {
    if ($('input[name="payMethod"]:checked').length === 0) {
      mostrarAlerta('Selecciona un metodo de pago para confirmar.', 'warning');
      return;
    }
    $('#step3').hide();
    $('#successSection').show();
    $('html, body').animate({ scrollTop: $('#successSection').offset().top - 80 }, 400);
  });
}

function llenarResumenPaso2() {
  var dia = $('.calendar-day.selected').attr('data-label');
  if (!dia) {
    dia = $('.calendar-day.selected').text();
  }
  var horario = $('.time-slot.selected').text();
  var modalidad = $('.modality-option.selected').attr('data-value');
  if (!modalidad) {
    modalidad = 'Online';
  }

  var duracion = 1;
  if ($('input[name="duration"]:checked').length > 0) {
    duracion = parseInt($('input[name="duration"]:checked').val());
  }
  var total = 800 * duracion;
  var textoDuracion = duracion + (duracion > 1 ? ' horas' : ' hora');

  $('#summaryTutor').text('Lucia Ramirez');
  $('#summaryDate').text(dia);
  $('#summaryTime').text(horario);
  $('#summaryModality').text(modalidad);
  $('#summaryDuration').text(textoDuracion);
  $('#summaryPrice').text('$' + total);
}

function actualizarBarraProgreso(paso) {
  for (var i = 1; i <= 3; i++) {
    var circulo = $('#circle' + i);
    var label = $('#label' + i);
    circulo.removeClass('active completed pending');
    label.removeClass('active completed');

    if (i < paso) {
      circulo.addClass('completed').html('<i class="bi bi-check-lg"></i>');
      label.addClass('completed');
    } else if (i === paso) {
      circulo.addClass('active').text(i);
      label.addClass('active');
    } else {
      circulo.addClass('pending').text(i);
    }
  }

  for (var j = 1; j <= 2; j++) {
    var linea = $('#connector' + j);
    if (j < paso) {
      linea.addClass('done');
    } else {
      linea.removeClass('done');
    }
  }
}

function mostrarAlerta(mensaje, tipo) {
  $('#bookingAlert').remove();
  var alerta = $('<div></div>')
    .attr('id', 'bookingAlert')
    .addClass('alert alert-' + tipo + ' alert-dismissible fade show mt-3')
    .html('<i class="bi bi-exclamation-triangle me-2"></i>' + mensaje +
          ' <button type="button" class="btn-close" onclick="$(\'#bookingAlert\').remove()"></button>');
  $('.booking-container').prepend(alerta);
  setTimeout(function () {
    $('#bookingAlert').remove();
  }, 5000);
}

function validarEmail(v) {
  if (v.indexOf('@') === -1) return false;
  var partes = v.split('@');
  if (partes.length !== 2) return false;
  if (partes[1].indexOf('.') === -1) return false;
  return v.length > 5;
}

function initFormularioRegistro() {
  $('#nombre').on('blur', function () {
    validarCampo($(this), function (v) {
      return v.trim().length >= 2 ? '' : 'El nombre debe tener al menos 2 caracteres.';
    });
  });

  $('#apellido').on('blur', function () {
    validarCampo($(this), function (v) {
      return v.trim().length >= 2 ? '' : 'El apellido debe tener al menos 2 caracteres.';
    });
  });

  $('#email').on('blur', function () {
    validarCampo($(this), function (v) {
      return validarEmail(v) ? '' : 'Ingresa un email valido.';
    });
  });

  $('#carrera').on('blur', function () {
    validarCampo($(this), function (v) {
      return v !== '' ? '' : 'Selecciona tu carrera.';
    });
  });

  $('#universidad').on('blur', function () {
    validarCampo($(this), function (v) {
      return v.trim().length >= 3 ? '' : 'Ingresa el nombre de tu universidad.';
    });
  });

  $('#password').on('blur', function () {
    validarCampo($(this), function (v) {
      return v.length >= 8 ? '' : 'La contrasena debe tener al menos 8 caracteres.';
    });
  });

  $('#confirmPassword').on('blur', function () {
    validarCampo($(this), function (v) {
      return v === $('#password').val() ? '' : 'Las contrasenas no coinciden.';
    });
  });

  $('#nombre, #apellido, #email, #universidad, #password, #confirmPassword').on('input', function () {
    if ($(this).hasClass('is-invalid')) {
      $(this).trigger('blur');
    }
  });

  $('#registrationForm').submit(function (e) {
    e.preventDefault();

    var formularioValido = true;

    if (!validarCampo($('#nombre'), function (v) { return v.trim().length >= 2 ? '' : 'El nombre debe tener al menos 2 caracteres.'; })) { formularioValido = false; }
    if (!validarCampo($('#apellido'), function (v) { return v.trim().length >= 2 ? '' : 'El apellido debe tener al menos 2 caracteres.'; })) { formularioValido = false; }
    if (!validarCampo($('#email'), function (v) { return validarEmail(v) ? '' : 'Ingresa un email valido.'; })) { formularioValido = false; }
    if (!validarCampo($('#carrera'), function (v) { return v !== '' ? '' : 'Selecciona tu carrera.'; })) { formularioValido = false; }
    if (!validarCampo($('#universidad'), function (v) { return v.trim().length >= 3 ? '' : 'Ingresa el nombre de tu universidad.'; })) { formularioValido = false; }
    if (!validarCampo($('#password'), function (v) { return v.length >= 8 ? '' : 'La contrasena debe tener al menos 8 caracteres.'; })) { formularioValido = false; }
    if (!validarCampo($('#confirmPassword'), function (v) { return v === $('#password').val() ? '' : 'Las contrasenas no coinciden.'; })) { formularioValido = false; }

    if (!$('#terminos').is(':checked')) {
      $('#terminos').addClass('is-invalid');
      formularioValido = false;
    } else {
      $('#terminos').removeClass('is-invalid').addClass('is-valid');
    }

    if (formularioValido) {
      $('#registrationForm').hide();
      $('#registerSuccess').show();
      $('html, body').animate({ scrollTop: $('#registerSuccess').offset().top - 80 }, 400);
    } else {
      var primerError = $('.is-invalid').first();
      if (primerError.length > 0) {
        $('html, body').animate({ scrollTop: primerError.offset().top - 100 }, 400);
        primerError.focus();
      }
    }
  });
}

function validarCampo(campo, regla) {
  var valor = campo.val();
  var error = regla(valor);
  var feedback = campo.next('.invalid-feedback');

  if (error !== '') {
    campo.addClass('is-invalid').removeClass('is-valid');
    if (feedback.length > 0) {
      feedback.text(error);
    }
    return false;
  } else {
    campo.removeClass('is-invalid').addClass('is-valid');
    return true;
  }
}

function initToggleRol() {
  $('#roleStudent').click(function () {
    $(this).addClass('active');
    $('#roleTutor').removeClass('active');
    $('#tutorFields').hide();
    $('#roleValue').val('estudiante');
  });

  $('#roleTutor').click(function () {
    $(this).addClass('active');
    $('#roleStudent').removeClass('active');
    $('#tutorFields').show();
    $('#roleValue').val('tutor');
  });
}

function initFAQ() {
  $('.faq-question').click(function () {
    var respuesta = $(this).next('.faq-answer');
    var icono = $(this).find('.faq-icon');
    var estaAbierta = respuesta.hasClass('open');

    $('.faq-answer').removeClass('open');
    $('.faq-icon').text('+');

    if (!estaAbierta) {
      respuesta.addClass('open');
      icono.text('-');
    }
  });
}

function initPanelTabs() {
  $('.panel-nav-item[data-tab]').click(function (e) {
    e.preventDefault();
    $('.panel-nav-item').removeClass('active');
    $(this).addClass('active');

    var tabId = $(this).attr('data-tab');
    $('.panel-tab-content').hide();
    $('#' + tabId).show();
  });
}

function initEstrellas() {
  var valorSeleccionado = 0;
  var estrellas = $('.star-rating-input .star');

  estrellas.hover(
    function () {
      var indice = estrellas.index($(this));
      estrellas.each(function (i) {
        $(this).css('color', i <= indice ? '#C47D00' : '#CCCCCC');
      });
    },
    function () {
      estrellas.each(function (i) {
        $(this).css('color', i < valorSeleccionado ? '#C47D00' : '#CCCCCC');
      });
    }
  );

  estrellas.click(function () {
    valorSeleccionado = estrellas.index($(this)) + 1;
    $('#ratingValue').val(valorSeleccionado);
    estrellas.each(function (i) {
      $(this).css('color', i < valorSeleccionado ? '#C47D00' : '#CCCCCC');
    });
  });
}
