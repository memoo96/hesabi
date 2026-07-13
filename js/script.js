var width = $(window).width();

$(document).ready(function () {

      // Slider 
      $('.responsive').slick({
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: false,
                    autoplay: true,
                    prevArrow: false,
                    nextArrow: false
                }
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    infinite: true,
                    dots: false,
                    autoplay: true,
                    prevArrow: false,
                    nextArrow: false
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    autoplay: true,
                    dots: false,
                    prevArrow: false,
                    nextArrow: false
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    autoplay: true,
                    dots: true,
                    prevArrow: false,
                    nextArrow: false
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    autoplay: true,
                    dots: true,
                    prevArrow: false,
                    nextArrow: false
                }
            }
            // You can unslick at a given breakpoint now by adding:
            // settings: "unslick"
            // instead of a settings object
        ]
    });

    $('.dropdown-menu a.dropdown-toggle').on('click', function(e) {
        if (!$(this).next().hasClass('show')) {
          $(this).parents('.dropdown-menu').first().find('.show').removeClass('show');
        }
        var $subMenu = $(this).next('.dropdown-menu');
        $subMenu.toggleClass('show');
      
      
        $(this).parents('li.nav-item.dropdown.show').on('hidden.bs.dropdown', function(e) {
          $('.dropdown-submenu .show').removeClass('show');
        });
      
      
        return false;
    });


    $('[data-toggle="tooltip"]').tooltip();   

   
    // Scroll top
    var scrollButton = $(".scroll_top");
    $(window).scroll(function () {
        $(this).scrollTop() > 500 ? scrollButton.show() : scrollButton.hide();
    });

    scrollButton.click(function () {
        $("html,body").animate({ scrollTop: 0 }, 1000);
    });



    /* icon of navbar Links slidToggle When Click On It */
    $('header img.icon').click(function () {
        $('header nav .NavbarUL').animate({width:'toggle'},500);
        $('header nav').css({
            'height':'100vh',
            'padding-top':'30px'
        });
        $(this).css('display', 'none');
        $('header img.icon_close').css('display', 'block');
    });
    $('header img.icon_close').click(function () {
        $('header nav .NavbarUL').animate({width:'toggle'},0);
        $('header nav').css({
            'height':'unset',
            'padding-top':'0'
        });
        $(this).css('display', 'none');
        $('header img.icon').css('display', 'block');
    });



    $(window).resize(function(){
        if ($(this).width() != width) {
            if($(this).width() > 991){
                $('header nav .NavbarUL').css('display','block');
                $('header img.icon_close').css('display', 'none');
                $('header img.icon').css('display', 'none');
                $('header nav').css({
                    'height':'unset',
                    'padding':'10px'
                });
            }
            else {
                $('header nav .NavbarUL').css('display','none');
                $('header img.icon_close').css('display', 'none');
                $('header img.icon').css('display', 'block');
                $('header nav').css({
                    'height':'unset',
                    'padding':'0'
                });
            }
            width = $(window).width();
        }
    });

    $(document).on("click", function (event) {
        if ($(this).width() <= 991) {
            var $trigger = $("header");
            if ($trigger !== event.target && !$trigger.has(event.target).length) {
                $('header nav .NavbarUL').hide();
                $('header nav').css({
                    'height':'unset',
                    'padding-top':'0'
                });
                $('header img.icon_close').css('display', 'none');
                $('header img.icon').css('display', 'block');
            }
        }
    });


    // $(window).scroll(function(){
    // if ($(document).width() <= 991) {
    //     if($('header nav .NavbarUL').slideDown()) {
    //         // $('header nav').css({
    //         //     'height':'0',
    //         //     'overflow':'hidden'
    //         // });
    //         $('header img.icon_close').css('display', 'none');
    //         $('header img.icon').css('display', 'block');
    //     }
    // }})



    $('.fa-star').click(function(){
        $('.fa-star').toggleClass('active');
    })

    $(".Product .product_img img,.card_Product .slider_img,#Services .service_img img").on("error", function(){
        $(this).attr('src', 'images/NoImage.png');
    });

    $("input.switch_1").change(function(){
        if(this.checked) {
            $("#Alternative_number").show(400);
        }
        else {
            $("#Alternative_number").hide(400);
        }
    });

    $('#Chat .msg_card_body').scrollTop($(this).height());
});




