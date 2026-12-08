jQuery(function ($) {
  $(".tabs a").click(function (event) {
    event.preventDefault();
    $(this).addClass('active');
    const tabs = $(this).closest('.tabs');
    const tabFor = tabs.data('for');
    tabs.find('a').not($(this)).removeClass('active')
    const targetId = $(this).attr('href');
    const tartget = $(`${targetId}`);
    tartget.addClass('active');
    $(`${tabFor}`).find('.tab-content').not(tartget).removeClass('active')

    if ($("#breadcrumb").length) {
      const productTabToTop = $("#breadcrumb").offset().top;
      const productTabHeight = $("#site_header").height();
      const productTabNeedScroll = productTabToTop - productTabHeight - 20;
      $('body, html').animate({
        scrollTop: productTabNeedScroll
      })
    }
  });

  if ($("#product_cat_tab").length > 0) {
    const productTab = $("#product_cat_tab")
    const productTabToTop = productTab.offset().top;
    const productTabHeight = productTab.height();
    const productTabNeedScroll = productTabToTop + productTabHeight;
    $(window).scroll(function () {
      let topFixed = $("#site_header").height();
      if ($("#wpadminbar").length > 0) {
        topFixed = topFixed + $("#wpadminbar").height();
      }
      if ($(window).scrollTop() > productTabNeedScroll) {
        productTab.addClass('sticky');
        productTab.css({ top: topFixed })
      } else {
        productTab.removeClass('sticky');
        productTab.css({ top: 0 })
      }
    });
  }

  if ($(".gallery .gallery-item a").length > 0) {
    $(".gallery-icon").each(function () {
      const galleryId = $(this).closest(".gallery").attr("id");
      $(this).children("a").attr("data-fancybox", galleryId);
    });
  }

  $(".toggle-submenu").click(function () {
    $(this).next(".sub-menu").slideToggle();
  });
  $(".btn_menu").click(function () {
    $('body').toggleClass('open_menu')
  });
  if (!navigator.userAgent.match(/(iPhone|iPod|Android)/)) {
    // sticky
    const fitSidebar = $('#fix_sidebar');
    let fitSidebarOffsetTop = 90;
    if ($("#wpadminbar").length > 0) {
      fitSidebarOffsetTop += 40;
    }
    fitSidebar.fitSidebar({ wrapper: '#content-wrap', responsiveWidth: 769, offset_top: fitSidebarOffsetTop });

  }
  $(".btn_modal").click(function (e) {
    e.preventDefault();
    const target = $(this).attr('href');
    $(target).addClass('show');
  })
  $(".btn_ungtuyen").click(function (e) {
    e.preventDefault();
    $('#modal_ungtuyen').addClass('show');
  });
  $(".btn_search").click(function (e) {
    e.preventDefault();
    $('#modal_search').addClass('show');
  });
  $('.modal_close, .overlay').on('click', function () {
    $('.modal').removeClass('show');
  });
  if ($("#slider-thanh-tuu-chat-luong").length > 0) {
    new Swiper("#slider-thanh-tuu-chat-luong", {
      observer: true,
      observeParents: true,
      autoHeight: true,
      autoplay: {
        delay: 7000,
      },
      navigation: {
        nextEl: "#ttcl-next",
        prevEl: "#ttcl-prev",
      },
    });
  }
  if ($("#slider-thanh-tuu-trach-nhiem").length > 0) {
    new Swiper("#slider-thanh-tuu-trach-nhiem", {
      observer: true,
      observeParents: true,
      autoHeight: true,
      autoplay: {
        delay: 7000,
      },
      navigation: {
        nextEl: "#tttn-next",
        prevEl: "#tttn-prev",
      },
    });
  }
  var product_cats = [
    'duoc-pham',
    'duoc-my-pham-va-lam-dep',
    'thuc-pham-suc-khoe',
    'related',
  ];
  for (cat of product_cats) {
    if ($(`#slide_${cat}`).length > 0) {
      new Swiper(`#slide_${cat}`, {
        navigation: {
          nextEl: `.next_${cat}`,
          prevEl: `.prev_${cat}`,
        },
        autoplay: {
          delay: 7000,
        },
        slidesPerView: 1,
        breakpoints: {
          768: {
            slidesPerView: 4,
            spaceBetween: 10,

          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
        }
      });
    }
  }
  if ($("#slide_gallery").length > 0) {
    var gallery_thumb = new Swiper("#slide_gallery_thumb", {
      loop: false,
      spaceBetween: 10,
      slidesPerView: 3
    });
    new Swiper("#slide_gallery", {
      loop: true,
      slidesPerView: 1,
      autoplay: {
        delay: 7000,
      },
      thumbs: {
        swiper: gallery_thumb,
      },
    });
  }
  /* if ($(`#slide_voi_xa_hoi`).length > 0) {
    new Swiper(`#slide_voi_xa_hoi`, {
      observer: true,
      observeParents: true,
      navigation: {
        nextEl: `.next_voi_xa_hoi`,
        prevEl: `.prev_voi_xa_hoi`,
      },
      loop: true,
      autoplay: {
        delay: 5000,
      },
      slidesPerView: 1,
    });
  } */
  if ($(`#slide_hoatdong`).length > 0) {
    new Swiper(`#slide_hoatdong`, {
      navigation: {
        nextEl: `.next_hoatdong`,
        prevEl: `.prev_hoatdong`,
      },
      loop: true,
      autoplay: {
        delay: 7000,
      },
      observeParents: true,
      slidesPerView: 1,
    });
  }

  if ($(`#slide_featured`).length > 0) {
    new Swiper(`#slide_featured`, {
      navigation: {
        nextEl: `.next_featured`,
        prevEl: `.prev_featured`,
      },
      loop: true,
      autoplay: {
        delay: 7000,
      },
      observeParents: true,
      slidesPerView: 1,
    });
  }
  var blogs = [
    'tin-tuc-su-kien', 'chien-dich-quang-cao', 'thu-vien', 'tin_tuc', 'goc-suc-khoe',
  ];
  for (blog of blogs) {
    if ($(`#slide_${blog}`).length > 0) {
      new Swiper(`#slide_${blog}`, {
        navigation: {
          nextEl: `.next_${blog}`,
          prevEl: `.prev_${blog}`,
        },
        loop: true,
        autoplay: {
          delay: 7000,
        },
        observeParents: true,
        slidesPerView: 1,
        breakpoints: {
          768: {
            slidesPerView: 3,

          },
        }
      });
    }
  }
});