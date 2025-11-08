(function ($) {
  "use strict";
  
  // SlideShow
  $('.owl-wrapper').owlCarousel({
    loop:true,
    margin:0,
    nav:false,
    dots: false,
    autoplay: true,
    items: 1,
    smartSpeed: 500,
    mouseDrag: false,
  });

  // Categories Slider
  var owlCate = $('.owl-cate').owlCarousel({
      margin:10,
      loop: false,
      nav:true,
      navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
      mouseDrag: false,
      responsive:{
          0:{
              items:2,
              margin:5,
            },
          576:{
              items:2,
          },
          900:{
              items:3,
          },
          1200:{
              items:4,
          },
          1400:{
              items:5,
          }
      }
  });

  function sliderItems() {
    document.querySelectorAll(".cate-item-inner").forEach((el) => {
      el.setAttribute("class", "cate-item-inner");
    });
    document.querySelectorAll(".owl-cate").forEach((el) => {
      let targetItem = el.querySelectorAll(".owl-item.active");
      if (targetItem.length > 1) {
        targetItem[0].querySelector(".cate-item-inner").classList.add("first");
        targetItem[targetItem.length - 1].querySelector(".cate-item-inner").classList.add("last");
      }
    });
  };

  sliderItems();

  window.addEventListener("click", sliderItems);

  owlCate.on('resized.owl.carousel', function() {
    sliderItems();
  });

})(jQuery);