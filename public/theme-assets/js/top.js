
var myFullpage = new fullpage('#fullpage', {
  responsiveWidth: 768,
  onLeave: function (origin, destination, direction, trigger) {
    if (origin.index == 5 && direction == 'down') {
      document.getElementById("mouse_scroll").classList = 'hide';
    } else {
      document.getElementById("mouse_scroll").classList = '';
    }
  },
});

new Swiper('#slider', {
  loop: true,
  autoplay: {
    delay: 7000,
  },
  lidesPerView: 1,
  navigation: {
    nextEl: '.slider_btn_next',
    prevEl: '.slider_btn_prev',
  },
  pagination: {
    el: ".slider_pagination",
  },

});
new Swiper('#slider_product', {
  loop: true,
  autoplay: {
    delay: 7000,
  },
  slidesPerView: 1,
  navigation: {
    nextEl: '.slider_product_next',
    prevEl: '.slider_product_prev',
  },
  breakpoints: {
    320: {
      ss: 1,
      spaceBetween: 0,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  }
});
new Swiper('#slider_news', {
  loop: true,
  autoplay: {
    delay: 7000,
  },
  slidesPerView: 2,
  navigation: {
    nextEl: '.slider_news_next',
    prevEl: '.slider_news_prev',
  },
  breakpoints: {
    320: {
      slidesPerView: 1,

    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
  }
});