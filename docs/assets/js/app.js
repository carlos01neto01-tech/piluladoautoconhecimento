(function () {
  'use strict';

  var cta = document.getElementById('course-cta');
  var config = window.PILULA_CONFIG || {};
  var destination = String(config.inscricaoUrl || '').trim();

  if (/^https?:\/\//i.test(destination)) {
    cta.href = destination;
    cta.removeAttribute('aria-disabled');
    cta.removeAttribute('role');
    cta.removeAttribute('tabindex');
  } else {
    cta.addEventListener('click', function (event) { event.preventDefault(); });
  }

  function imageReady(image) {
    if (image.complete) return Promise.resolve();
    return new Promise(function (resolve) {
      image.addEventListener('load', resolve, { once: true });
      image.addEventListener('error', resolve, { once: true });
    });
  }

  var resources = Array.from(document.querySelectorAll('.scene img')).map(imageReady);
  if (document.fonts && document.fonts.ready) resources.push(document.fonts.ready);
  var timeout = new Promise(function (resolve) { setTimeout(resolve, 2200); });

  Promise.race([Promise.all(resources), timeout]).then(function () {
    clearTimeout(window.heroSafetyTimer);
    // A classe muda em uma única atualização, sem flashes entre os itens.
    document.documentElement.classList.replace('is-loading', 'is-ready');
    document.documentElement.classList.add('is-ready');
  });
}());
