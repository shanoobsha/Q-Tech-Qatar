$(function() {
    function slideMenu() {
        var activeState = $("#menu-container .menu-list").hasClass("active");
        $("#menu-container .menu-list").animate({ height: activeState ? "100vh" : "0%" ,}, 400);
        // $("#menu-container .menu-list").animate({ padding: : activeState ? "56%" : "0%" ,}, 400);
    }
    $("#menu-wrapper").click(function(event) {
        event.stopPropagation();
        $("#menu-wrapper").toggleClass("change");
        $("#hamburger-menu").toggleClass("open");
        // $( '.logo-holder' ).toggleClass( "active" );
        $("#menu-container .menu-list").toggleClass("active");
        slideMenu();
        

        if($('#menu-wrapper').hasClass('change')) {
            $('.logo-holder').addClass('active'); 
          }
          else {
            $('.logo-holder').removeClass('active'); 
          }

       
        $("body").toggleClass("overflow-hidden");
    });

    $(".search-container").click(function(event) {
        // // event.stopPropagation();
        // $("#menu-wrapper").removeClass("change");
        // $("#hamburger-menu").removeClass("open");
        $("#menu-container .menu-list").removeClass("active");
        slideMenu();
    });

    $(".menu-list").find(".accordion-toggle").click(function() {
        $(this).next().toggleClass("open").slideToggle("fast");
        $(this).toggleClass("active-tab").find(".menu-link").toggleClass("active");

        $(".menu-list .accordion-content").not($(this).next()).slideUp("fast").removeClass("open");
        $(".menu-list .accordion-toggle").not(jQuery(this)).removeClass("active-tab").find(".menu-link").removeClass("active");
    });
}); // jQuery load

/*****banner-slider *****/

$(document).ready(function(){
    $("#close-search").click(function(){
   
        $(".logo-holder").removeClass("active");

    });
 });






$(document).ready(function(){
    $(".search-container").click(function(){
       $("#menu-wrapper").removeClass("change");
        $("#hamburger-menu").removeClass("open");
        $( '.logo-holder' ).addClass( "active" );
        $("#menu-container .menu-list").removeClass("active");
        slideMenu();

    });
 });



$(document).ready(function() {

    var heroSlider = $('.hero_carosel');

    heroSlider.on('initialized.owl.carousel changed.owl.carousel', function(e) {
        if (!e.namespace) {
            return;
        }
        var carousel = e.relatedTarget;
        // $('.slider-counter').text(carousel.relative(carousel.current()) + 1 + '/' + carousel.items().length);
    }).owlCarousel({
        // animateOut: 'fadeOut',
        // animateIn: 'fadeIn',
        autoplay: true,
        autoplayTimeout: 6000,
        autoplaySpeed: 3000,
        loop: true,
        margin: 0,
        nav: false,
        dots: false,
        autoHeight: false,
        mouseDrag: true,
        items: 1,
        navText: [
            "<i class=' owl-direction'><</i>",
            "<i class='owl-direction'>></i>"
        ]
    });

    $(".owl-item.active .tag").addClass('animated fadeInUp delay-1');
    $(".owl-item.active h2").addClass('animated fadeInUp delay-2');
    $(".owl-item.active .carsl_cnt").addClass('animated fadeInUp delay-3');
    $(".owl-item.active .carsl_btn").addClass('animated fadeInUp delay-4');

    $(".hero_carosel").on('change.owl.carousel', function(event) {

        var item = event.item.index - 2;

        $('.tag').removeClass('animated fadeInUp delay-1');
        $('h2').removeClass('animated fadeInUp delay-2');
        $('.carsl_cnt').removeClass('animated fadeInUp delay-3');
        $('.carsl_btn').removeClass('animated fadeInUp delay-4');
        $('.owl-item').not('.cloned').eq(item).find('.tag').addClass('animated fadeInUp delay-1');
        $('.owl-item').not('.cloned').eq(item).find('h2').addClass('animated fadeInUp delay-2');
        $('.owl-item').not('.cloned').eq(item).find('.carsl_cnt').addClass('animated fadeInUp delay-3');
        $('.owl-item').not('.cloned').eq(item).find('.carsl_btn').addClass('animated fadeInUp delay-4');

    });

});

$(document).ready(function() {

    $(".owl-what").owlCarousel({

        autoplay: true,
        autoplayTimeout: 6000,
        autoplaySpeed: 3000,
        loop: true,
        margin: 10,
        nav: true,
        dots: false,
        autoHeight: false,
        mouseDrag: true,
        items: 3,
        navText: [
            "<i class=' owl-direction'><</i>",
            "<i class='owl-direction'>></i>"
        ],
        responsive: {
            0: {
                items: 1,
                nav: true
            },
            768: {
                items: 2,
                nav: false
            },
            992: {
                items: 3,
                nav: true,
                loop: false
            }
        }

    });

});



$(document).ready(function() {

    $("#slide-qc").owlCarousel({

        autoplay: true,
        autoplayTimeout: 6000,
        autoplaySpeed: 3000,
        loop: true,
        margin: 10,
        nav: false,
        dots: false,
        center: true,
        autoHeight: false,
        mouseDrag: true,
        items: 3,
        navText: [
            "<i class=' owl-direction'><</i>",
            "<i class='owl-direction'>></i>"
        ],
        responsive: {
            0: {
                items: 1,
       
            },
            768: {
                items: 2,
        
            },
            992: {
                items: 3,
             
            }
        }

    });

});






$(document).ready(function() {

    $(".owl-project").owlCarousel({

        autoplay: true,
        autoplayTimeout: 6000,
        autoplaySpeed: 3000,
        loop: true,
        margin: 10,
        nav: true,
        dots: false,
        autoHeight: false,
        mouseDrag: true,
        items: 3,
        responsive: {
            0: {
                items: 1,
                nav: true
            },
            768: {
                items: 2,
                nav: false
            },
            992: {
                items: 3,
                nav: true,
                loop: false
            }
        }

    });
    $(".owl-prev").html('<i class="fas fa-arrow-left"></i>');
    $(".owl-next").html('<i class="fas fa-arrow-right"></i>');

});

$(document).ready(function() {

    $(".owl-client").owlCarousel({

        autoplay: true,
        autoplayTimeout: 6000,
        autoplaySpeed: 3000,
        loop: true,
        margin: 20,
        nav: true,
        dots: false,
        autoHeight: false,
        mouseDrag: true,
        items: 5,
        responsive: {
            0: {
                items: 2,
                nav: true
            },
            768: {
                items: 3,
                nav: false
            },
            992: {
                items: 5,
                nav: true,
                loop: false
            }
        }

    });
    $(".owl-prev").html('<i class="fas fa-arrow-left"></i>');
    $(".owl-next").html('<i class="fas fa-arrow-right"></i>');

});

/* === Shrink Header on Scroll === */

var header = $('header');
var shrinkIt = header.height();

$(window).scroll(function() {
    var scroll = $(window).scrollTop();

    if (scroll >= shrinkIt) {
        header.addClass('fixed');
    } else {
        header.removeClass('fixed');
    }
});

/**************timeline***************/

(function() {

    'use strict';

    // define variables
    var items = document.querySelectorAll(".timeline li");

    // check if an element is in viewport
    // http://stackoverflow.com/questions/123999/how-to-tell-if-a-dom-element-is-visible-in-the-current-viewport
    function isElementInViewport(el) {
        var rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    function callbackFunc() {
        for (var i = 0; i < items.length; i++) {
            if (isElementInViewport(items[i])) {
                items[i].classList.add("in-view");
            }
        }
    }

    // listen for events
    window.addEventListener("load", callbackFunc);
    window.addEventListener("resize", callbackFunc);
    window.addEventListener("scroll", callbackFunc);

})();


/****news-slider*********/

$( document ).ready(function() {
    
  $(".owl-news").owlCarousel({
  loop: true,
  autoplay: true,
  items: 1,
  nav: true,
  dots:false,
  autoplayHoverPause: true,
  animateOut: 'slideOutUp',
  animateIn: 'slideInUp',
  margin:10
});
  $(".owl-prev").html('<i class="fas fa-chevron-left"></i>');
    $(".owl-next").html('<i class="fas fa-chevron-right"></i>');
});

$(document).ready(function() {

    $(".owl-value").owlCarousel({

        autoplay: true,
        autoplayTimeout: 4000,
        autoplaySpeed: 3000,
        loop: true,
        margin: 0,
        dots: false,
        autoHeight: false,
        mouseDrag: true,
        nav:false,
        responsive: {
            0: {
                items: 1,
              
            },
            768: {
                items: 2,
              
            },
            992: {
                items: 4,
             
            }
        }

    });

});


/*********security********/

$(document).ready(function() {

    $(".owl-certificate").owlCarousel({

        autoplay: true,
        autoplayTimeout: 4000,
        autoplaySpeed: 3000,
        loop: true,
        margin: 0,
        dots: false,
        autoHeight: false,
        mouseDrag: true,
        nav:false,

      
        responsive: {
            0: {
                items: 1,
            },
            768: {
                items: 1,
            },
            992: {
                items: 1,
            }
        }

    });

});

/****expand***/
$('#btn1').on('click', function(){
  $('.content-qtec ul.qtec-1').toggleClass('-expanded');
  
  if ($('.content-qtec ul.qtec-1').hasClass('-expanded')) {
    $('#btn1').html('close');
  } else {
    $('#btn1').html('View All');
  }
});

$('#btn2').on('click', function(){
  $('.content-qtec ul.qtec-2').toggleClass('-expanded');
  
  if ($('.content-qtec ul.qtec-2').hasClass('-expanded')) {
    $('#btn2').html('close');
  } else {
    $('#btn2').html('View All');
  }
});

/****country****/


var telInput = $("#phone"),
  errorMsg = $("#error-msg"),
  validMsg = $("#valid-msg");

// initialise plugin
telInput.intlTelInput({

  allowExtensions: true,
  formatOnDisplay: true,
  autoFormat: true,
  autoHideDialCode: true,
  autoPlaceholder: true,
  defaultCountry: "auto",
  ipinfoToken: "yolo",

  nationalMode: false,
  numberType: "MOBILE",
  //onlyCountries: ['us', 'gb', 'ch', 'ca', 'do'],
  preferredCountries: ['sa', 'ae', 'qa','om','bh','kw','ma'],
  preventInvalidNumbers: true,
  separateDialCode: true,
  initialCountry: "auto",
  geoIpLookup: function(callback) {
  $.get("http://ipinfo.io", function() {}, "jsonp").always(function(resp) {
    var countryCode = (resp && resp.country) ? resp.country : "";
    callback(countryCode);
  });
},
   utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/11.0.9/js/utils.js"
});

var reset = function() {
  telInput.removeClass("error");
  errorMsg.addClass("hide");
  validMsg.addClass("hide");
};

// on blur: validate
telInput.blur(function() {
  reset();
  if ($.trim(telInput.val())) {
    if (telInput.intlTelInput("isValidNumber")) {
      validMsg.removeClass("hide");
    } else {
      telInput.addClass("error");
      errorMsg.removeClass("hide");
    }
  }
});

// on keyup / change flag: reset
telInput.on("keyup change", reset);




/****isotop*******/


// init Isotope
$(document).ready(function() {

var $grid = $('.grid').isotope({
  itemSelector: '.element-item',
  layoutMode: 'fitRows'
  

});


// filter functions
var filterFns = {
  // show if number is greater than 50
  numberGreaterThan50: function() {
    var number = $(this).find('.number').text();
    return parseInt( number, 10 ) > 50;
  },
  // show if name ends with -ium
  ium: function() {
    var name = $(this).find('.name').text();
    return name.match( /ium$/ );
  }
};
// bind filter button click
$('.filters-button-group').on( 'click', 'button', function() {
  var filterValue = $( this ).attr('data-filter');
  // use filterFn if matches value
  filterValue = filterFns[ filterValue ] || filterValue;
  $grid.isotope({ filter: filterValue });
});
// change is-checked class on buttons
$('.button-group').each( function( i, buttonGroup ) {
  var $buttonGroup = $( buttonGroup );
  $buttonGroup.on( 'click', 'button', function() {
    $buttonGroup.find('.is-checked').removeClass('is-checked');
    $( this ).addClass('is-checked');
  });
});
});

/*****scrolll*******/

/*****file-choose****/

$('#chooseFile').bind('change', function () {
  var filename = $("#chooseFile").val();
  if (/^\s*$/.test(filename)) {
    $(".file-upload").removeClass('active');
    $("#noFile").text("No file chosen..."); 
  }
  else {
    $(".file-upload").addClass('active');
    $("#noFile").text(filename.replace("C:\\fakepath\\", "")); 
  }
});

/*******loader*****/
