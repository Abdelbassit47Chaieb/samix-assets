/* ═══════════════════════════════════════════════════
   SAMIX VIDEO CAROUSEL — carousel.js
   Hosted on GitHub → served via jsDelivr CDN

   Supports multiple .videoSwiper instances on the page.
   Each gets its own Swiper + independent pause behaviour.
   ═══════════════════════════════════════════════════ */

/* Lazy play: inject src only when thumbnail is clicked */
function playVid(frame, videoId) {
  var iframe  = frame.querySelector('iframe');
  var thumb   = frame.querySelector('.video-thumb');
  var overlay = frame.querySelector('.play-overlay');
  iframe.src  = 'https://www.youtube.com/embed/' + videoId
              + '?autoplay=1&rel=0&playsinline=1';
  iframe.classList.add('active');
  thumb.classList.add('hidden');
  overlay.classList.add('hidden');
}

/* Pause all active videos inside a given swiper container */
function pauseAll(container) {
  container.querySelectorAll('iframe.active').forEach(function(f) {
    f.src = '';
    f.classList.remove('active');
    var frame = f.closest('.video-frame');
    frame.querySelector('.video-thumb').classList.remove('hidden');
    frame.querySelector('.play-overlay').classList.remove('hidden');
  });
}

/* Init every .videoSwiper on the page independently */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.videoSwiper').forEach(function (el) {
    new Swiper(el, {
      slidesPerView: 1,
      spaceBetween: 16,
      loop: true,
      grabCursor: true,
      simulateTouch: true,
      allowTouchMove: true,
      touchStartPreventDefault: false,
      navigation: {
        nextEl: el.querySelector('.swiper-button-next'),
        prevEl: el.querySelector('.swiper-button-prev'),
      },
      pagination: {
        el: el.querySelector('.swiper-pagination'),
        clickable: true,
      },
      on: {
        slideChange: function () { pauseAll(el); }
      }
    });
  });
});
