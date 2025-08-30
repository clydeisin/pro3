;
(function($) {

    "use strict";

    var sticky_img = function() {
        var jQuerystickysec = jQuery('.split_texts').length;
        if (jQuerystickysec != '') {
            const split_texts = document.querySelector(".split_texts");
            ScrollTrigger.matchMedia({
                "(min-width: 992px)": function() {
                    gsap.to(".split_images", {
                        scrollTrigger: {
                            trigger: ".ht-img-split-scroller",
                            pin: ".split_images",
                            scrub: 0.5,
                            start: "top top",
                            end: () => "+=" + (split_texts.scrollHeight - window.innerHeight),
                            id: "ht-img-split-scroller"
                        }
                    });

                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: ".ht-img-split-scroller",
                            start: "top top",
                            end: "bottom",
                            pin: false,
                            scrub: true,
                            id: "img"
                        }
                    });
                    const split_images_blk = gsap.utils.toArray(".split-img-block");
                    split_images_blk.forEach((img, i) => {
                        if (split_images_blk[i + 1]) {
                            tl.to(img, {
                                opacity: 0
                            }, "+=0.2").to(
                                split_images_blk[i + 1], {
                                    opacity: 1
                                },
                                "<"
                            );
                        }
                    });
                    tl.to({}, {}, "+=0.2");
                }
            })

        };

    }
    ScrollTrigger.matchMedia({
        "(max-width: 1200px)": function() {
            ScrollTrigger.getAll().forEach(t => t.kill())
        }
    });
    jQuery(function() {
        sticky_img();
    });
    jQuery(window).on('elementor/frontend/init', function() {
        elementorFrontend.hooks.addAction('frontend/element_ready/ht-split-img.default', sticky_img);
    });

})(jQuery);