(function ($) {
  "user strict";
  // Preloader Js
  $(window).on('load', function () {
    $('#overlayer').fadeOut(1000);
    var img = $('.bg_img');
    img.css('background-image', function () {
      var bg = ('url(' + $(this).data('background') + ')');
      return bg;
    });
  });
  $(document).ready(function () {
    // Nice Select
    $('.select-bar').niceSelect();
    // PoPuP 
    $('.popup').magnificPopup({
      disableOn: 700,
      type: 'iframe',
      mainClass: 'mfp-fade',
      removalDelay: 160,
      preloader: false,
      fixedContentPos: false,
      disableOn: 300
    });
    $("body").each(function () {
      $(this).find(".img-pop").magnificPopup({
        type: "image",
        gallery: {
          enabled: true
        }
      });
    })
    //Faq
    $('.faq--area .faq-title').on('click', function (e) {
      var element = $(this).parent('.faq--item');
      if (element.hasClass('open')) {
        element.removeClass('open');
        element.find('.faq-content').removeClass('open');
        element.find('.faq-content').slideUp(300, "swing");
      } else {
        element.addClass('open');
        element.children('.faq-content').slideDown(300, "swing");
        element.siblings('.faq--item').children('.faq-content').slideUp(300, "swing");
        element.siblings('.faq--item').removeClass('open');
        element.siblings('.faq--item').find('.faq-title').removeClass('open');
        element.siblings('.faq--item').find('.faq-content').slideUp(300, "swing");
      }
    });
    //Menu Dropdown Icon Adding
    $("ul>li>.submenu").parent("li").addClass("menu-item-has-children");
    // drop down menu width overflow problem fix
    $('.submenu').parent('li').hover(function () {
      var menu = $(this).find("ul");
      var menupos = $(menu).offset();
      if (menupos.left + menu.width() > $(window).width()) {
        var newpos = -$(menu).width();
        menu.css({
          left: newpos
        });
      }
    });
    $('.menu li a').on('click', function (e) {
      var element = $(this).parent('li');
      if (element.hasClass('open')) {
        element.removeClass('open');
        element.find('li').removeClass('open');
        element.find('ul').slideUp(300, "swing");
      } else {
        element.addClass('open');
        element.children('ul').slideDown(300, "swing");
        element.siblings('li').children('ul').slideUp(300, "swing");
        element.siblings('li').removeClass('open');
        element.siblings('li').find('li').removeClass('open');
        element.siblings('li').find('ul').slideUp(300, "swing");
      }
    })
    // Scroll To Top 
    var scrollTop = $(".scrollToTop");
    $(window).on('scroll', function () {
      if ($(this).scrollTop() < 500) {
        scrollTop.removeClass("active");
      } else {
        scrollTop.addClass("active");
      }
    });
    //Click event to scroll to top
    $('.scrollToTop').on('click', function () {
      $('html, body').animate({
        scrollTop: 0
      }, 500);
      return false;
    });
    //Header Bar
    $('.header-bar').on('click', function () {
      $(this).toggleClass('active');
      $('.overlay').toggleClass('active');
      $('.menu').toggleClass('active');
    })
    $('.overlay').on('click', function () {
      $(this).removeClass('active');
      $('.header-bar').removeClass('active');
      $('.menu').removeClass('active');
    })
    // Header Sticky Herevar prevScrollpos = window.pageYOffset;
    var scrollPosition = window.scrollY;
    if (scrollPosition >= 1) {
      $(".header-section").addClass('active');
    }
    var header = $(".header-section");
    $(window).on('scroll', function () {
      if ($(this).scrollTop() < 1) {
        header.removeClass("active");
      } else {
        header.addClass("active");
      }
    });
    $('.tab ul.tab-menu li').on('click', function (g) {
      var tab = $(this).closest('.tab'),
        index = $(this).closest('li').index();
      tab.find('li').siblings('li').removeClass('active');
      $(this).closest('li').addClass('active');
      tab.find('.tab-area').find('div.tab-item').not('div.tab-item:eq(' + index + ')').hide(10);
      tab.find('.tab-area').find('div.tab-item:eq(' + index + ')').fadeIn(10);
      g.preventDefault();
    });
  });
})(jQuery);

/* Shared IDC ad loader for the legacy theme. */
(function(){var l=document.createElement("link");l.rel="stylesheet";l.href="/assets/css/ad-manager.css";document.head.appendChild(l);var s=document.createElement("script");s.src="/assets/js/ad-manager.js";s.defer=true;document.body.appendChild(s);})();

/* Shared IDC navigation and ad loader for legacy static pages. */
(function(){
  var menu=document.querySelector(".header-section .header-wrapper > ul.menu");
  if(menu){
    menu.innerHTML='<li><a href="/">首页</a></li>'+
      '<li><a href="/providers/">IDC 服务商</a><ul class="submenu"><li><a href="/providers/">全部服务商</a></li><li><a href="/advertise/">品牌收录与广告合作</a></li></ul></li>'+
      '<li><a href="/products/">IDC 产品</a><ul class="submenu"><li><a href="/products/?category=VPS">VPS 主机</a></li><li><a href="/products/?category=Cloud">云服务器</a></li><li><a href="/products/?category=Dedicated">独立服务器</a></li></ul></li>'+
      '<li><a href="/hongkong-server-list.html">地区导航</a><ul class="submenu"><li><a href="/hongkong-server-list.html">香港</a></li><li><a href="/us/">美国</a></li><li><a href="/jp/">日本</a></li></ul></li>'+
      '<li><a href="/blog/">Blog</a></li><li><a href="/advertise/">广告合作</a></li>';
  }
  var logo=document.querySelector(".header-section .logo a");
  if(logo){logo.title="全球 IDC 服务商导航";logo.setAttribute("aria-label","全球 IDC 服务商导航首页");var img=logo.querySelector("img");if(img){img.alt="全球 IDC 服务商导航";img.title="全球 IDC 服务商导航";}}
  var l=document.createElement("link");l.rel="stylesheet";l.href="/assets/css/ad-manager.css";document.head.appendChild(l);
  var s=document.createElement("script");s.src="/assets/js/ad-manager.js";s.defer=true;document.body.appendChild(s);
})();
