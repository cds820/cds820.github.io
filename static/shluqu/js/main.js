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

/* Unified IDC site shell: use the exact shared navigation and footer system on legacy pages. */
(function(){
  function addStylesheet(href){
    if(!document.querySelector('link[rel="stylesheet"][href="'+href+'"]')){
      var link=document.createElement("link");link.rel="stylesheet";link.href=href;document.head.appendChild(link);
    }
  }
  addStylesheet("/assets/css/site.css");
  addStylesheet("/assets/css/blog.css");
  addStylesheet("/assets/css/legacy-unify.css");

  var oldHeader=document.querySelector("header.header-section");
  var oldFooter=document.querySelector("footer.footer-section");
  var newHeader=null;
  if(oldHeader){
    newHeader=document.createElement("div");
    newHeader.innerHTML='<a class="skip-link" href="#legacy-main">跳到主要内容</a>'+
      '<header class="site-header"><div class="container header-inner">'+
      '<a class="brand" href="/" aria-label="IDC 站长联盟推荐首页"><span class="brand-mark">IDC</span><span class="brand-copy"><strong>IDC 站长推荐</strong><small>VPS · CLOUD · HOSTING DEALS</small></span></a>'+
      '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" data-menu-toggle><span></span><span></span><span></span><b class="sr-only">打开导航菜单</b></button>'+
      '<nav class="primary-nav" id="primary-nav" aria-label="主导航">'+
      '<a href="/">首页</a><a href="/providers/">IDC 服务商</a><a href="/products/">IDC 产品</a>'+
      '<details class="nav-dropdown"><summary>产品分类</summary><div class="dropdown-panel"><a href="/products/#vps">VPS 主机</a><a href="/products/#cloud">云服务器</a><a href="/products/#dedicated">独立服务器</a><a href="/products/#hosting">虚拟主机</a><a href="/products/#colocation">机柜托管</a></div></details>'+
      '<details class="nav-dropdown"><summary>地区导航</summary><div class="dropdown-panel"><a href="/hongkong-server-list.html">香港</a><a href="/us/">美国</a><a href="/jp/">日本</a><a href="/china-cloud-server.html">中国大陆</a></div></details>'+
      '<a href="/blog/">Blog</a><a href="/guides/">专题资料库</a><a href="/advertise/">联盟合作</a><a class="nav-cta" href="/providers/">查找 IDC 服务商 ↗</a>'+
      '</nav></div></header>';
    var headerNode=newHeader.firstChild.nextSibling;
    oldHeader.parentNode.replaceChild(headerNode,oldHeader);
    var skip=newHeader.firstChild;
    document.body.insertBefore(skip,document.body.firstChild);
  }

  if(oldFooter){
    var footer=document.createElement("footer");
    footer.className="site-footer";
    footer.innerHTML='<div class="container footer-grid">'+
      '<div class="footer-brand"><a class="brand brand-light" href="/"><span class="brand-mark">IDC</span><span class="brand-copy"><strong>全球 IDC 导航</strong><small>HOSTING · CLOUD · DATA CENTER</small></span></a><p>面向站长、开发者、企业采购和 IDC 行业用户的服务商发现与比较平台，连接用户、服务商品牌与联盟推广资源。</p></div>'+
      '<div><h2>服务商目录</h2><a href="/providers/">全部 IDC 服务商</a><a href="/hongkong-server-list.html">香港服务器</a><a href="/us/">美国 VPS</a><a href="/jp/">日本 VPS</a></div>'+
      '<div><h2>内容中心</h2><a href="/blog/">Blog / 技术指南</a><a href="/guides/">专题资料库</a><a href="/bandwagonhost.html">搬瓦工介绍</a><a href="/hkvps.html">香港 VPS 汇总</a><a href="/sitemap.xml">XML Sitemap</a></div>'+
      '<div><h2>商务与说明</h2><a href="/advertise/">广告合作</a><a href="/about/">关于本站</a><a href="/about/#affiliate">联盟链接披露</a></div>'+
      '</div><div class="container footer-bottom"><span>© '+new Date().getFullYear()+' 全球 IDC 导航</span><span>服务商目录 · 联盟推荐 · 广告合作</span></div>';
    oldFooter.parentNode.replaceChild(footer,oldFooter);
  }

  var overlay=document.querySelector(".overlay");if(overlay)overlay.remove();
  var scrollTop=document.querySelector(".scrollToTop");if(scrollTop)scrollTop.remove();

  /* Give every legacy article a common content canvas while preserving its original markup and links. */
  var header=document.querySelector(".site-header");
  var footerNow=document.querySelector(".site-footer");
  if(header && footerNow && !document.querySelector(".legacy-content")){
    var main=document.createElement("main");main.id="legacy-main";main.className="legacy-content";
    var node=header.nextSibling;
    while(node && node!==footerNow){
      var next=node.nextSibling;
      if(node.nodeType===1 && node.tagName==="SCRIPT"){node=next;continue;}
      main.appendChild(node);
      node=next;
    }
    header.parentNode.insertBefore(main,footerNow);
  }

  var toggle=document.querySelector("[data-menu-toggle]");
  var nav=document.getElementById("primary-nav");
  if(toggle && nav){
    toggle.addEventListener("click",function(){
      var open=toggle.getAttribute("aria-expanded")==="true";
      toggle.setAttribute("aria-expanded",String(!open));
      nav.classList.toggle("is-open",!open);
    });
    nav.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click",function(){
        toggle.setAttribute("aria-expanded","false");
        nav.classList.remove("is-open");
      });
    });
  }
})();