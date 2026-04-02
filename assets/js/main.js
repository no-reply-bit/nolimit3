new WOW().init();

$(document).ready(function () {

  $(".header-hum").click(function () {
    $('.header-hum__line').toggleClass('open');
    $('.sp-header-nav').toggleClass('open');
    $('.header-hum__wrap').toggleClass('open');

  });

  $(".main").click(function () {
    $('.header-hum__line').removeClass('open');
    $('.sp-header-nav').removeClass('open');
    $('.header-hum__wrap').removeClass('open');
  });

  $(".header-nav__link").click(function () {
    $('.header-hum__line').removeClass('open');
    $('.sp-header-nav').removeClass('open');
    $('.header-hum__wrap').removeClass('open');
  });
});

var scroll;
var winH = $(window).height();
var serviceTop = $('.service__deco').offset().top;
var companyTop = $('.company__deco').offset().top;
var conceptTop = $('.concept__deco').offset().top;
var bottomTop = $('.top-bottom').offset().top;

$(window).on('scroll', function(){
    scroll = $(window).scrollTop();
    if(scroll >= serviceTop - winH){
        $('.service__deco').addClass('animated');
    }
    if(scroll >= companyTop - winH){
        $('.company__deco').addClass('animated');
    }
    if(scroll >= conceptTop - winH){
      $('.concept__deco').addClass('animated');
    }

    if(scroll >= bottomTop - winH){
      $('.top-bottom').addClass('animated');
    }
    
});
width = 0;
$('.news__date').each(function(){
   tmp_width = $(this).width();
   if(tmp_width > width){
       width = tmp_width;
   }
});
$('.news__date').css('width',width+'px');


cateWidth = 0;
$('.news__cate').each(function(){
   tmp_width = $(this).innerWidth();
   if(tmp_width > cateWidth){
       cateWidth = tmp_width;
   }
});
$('.news__cate').css('width',cateWidth+'px');


$('body').imagesLoaded(function () {
  $('.progress').delay(1000).fadeOut(500);
  $(".progress__img").delay(1000).fadeOut(100);
});

$(function () {
  $('a[href^="#"]').click(function () {
    var width = window.innerWidth;
    var adjust = -90;
    if (width < 480) {
      adjust = -60;
    }
    var speed = 400;
    var href = $(this).attr("href");
    var target = $(href == "#" || href == "" ? 'html' : href);
    var position = target.offset().top + adjust;
    $('body,html').animate({
      scrollTop: position
    }, speed, 'swing');
    return false;
  });
});

!(function () {
  const viewport = document.querySelector('meta[name="viewport"]');
  function switchViewport() {
    const value =
      window.outerWidth > 360
        ? 'width=device-width,initial-scale=1'
        : 'width=360';
    if (viewport.getAttribute('content') !== value) {
      viewport.setAttribute('content', value);
    }
  }
  addEventListener('resize', switchViewport, false);
  switchViewport();
})();