/*-------------------------------------------------------------------------------*
 * Script for onClick trigger functionality used by flag images
 * Script modified from original GTranslate plugin created by Edvard Ananyan at http://edo.webmaster.am
 * GTranslate Free Version is licensed under GNU/GPL license
 *-------------------------------------------------------------------------------*/

/* <![CDATA[ */
function GLTFireEvent(a, b) {

  try {
    if (document.createEvent) {
      var c = document.createEvent("HTMLEvents");
      c.initEvent(b, true, true);
      a.dispatchEvent(c)
    } else {
      var c = document.createEventObject();
      a.fireEvent('on' + b, c)
    }
  } catch (e) { }
}
function doGoogleLanguageTranslator(a) {
  if (a.value) a = a.value;
  if (a == '') return;
  var b = a.split('|')[1];
  var c;
  var d = document.getElementsByTagName('select');
  for (var i = 0; i < d.length; i++)
    if (d[i].className == 'goog-te-combo') c = d[i];
  if (document.getElementById('google_language_translator') == null || document.getElementById('google_language_translator').innerHTML.length == 0 || c.length == 0 || c.innerHTML.length == 0) {
    setTimeout(function () {
      doGoogleLanguageTranslator(a)
    }, 500)
  } else {
    c.value = b;
    GLTFireEvent(c, 'change');
  }
}
/* ]]> */

function readCookie(name) {
  var c = document.cookie.split('; '),
    cookies = {}, i, C;

  for (i = c.length - 1; i >= 0; i--) {
    C = c[i].split('=');
    cookies[C[0]] = C[1];
  }

  return cookies[name];
}
/* setMenuLanguage();
function setMenuLanguage() {
  console.log('googtrans', readCookie('googtrans'));
} */
jQuery(function ($) {
  var default_lang = "vi";
  $(window).scroll(function () {
    if ($(window).scrollTop() > 0) {
      $("body").addClass('header_fixed');
    } else {
      $("body").removeClass('header_fixed')
    }
  });
  $("#language a").click(function (event) {
    event.preventDefault();
    const translate_to = $(this).data('translate_to');
    /* if (translate_to == "vi") {
      restoreLanguage();
    } else { */
    doGoogleLanguageTranslator(default_lang + "|" + translate_to)
    /*  } */

    $("#language a").not($(this)).removeClass('active');
    $(this).addClass('active');
  });

  function restoreLanguage() {
    Object.keys(window.googleTranslator).forEach((k) => {
      if (typeof window.googleTranslator[k]?.restore === 'function') {
        window.googleTranslator[k].restore();
      }
    });
    document.cookie = "googtrans="
  }
});