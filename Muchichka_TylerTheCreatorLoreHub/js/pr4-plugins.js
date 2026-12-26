(function () {
  'use strict';

  if (window.AOS) {
    window.AOS.init({
      once: true,
      offset: 90,
      easing: 'ease-out-cubic',
      disable: function () {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      }
    });
  }

})();
