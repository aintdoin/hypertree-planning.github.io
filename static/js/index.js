document.addEventListener('DOMContentLoaded', () => {
  if (typeof bulmaCarousel === 'undefined') {
    return;
  }

  bulmaCarousel.attach('.carousel', {
    slidesToScroll: 1,
    slidesToShow: 1,
    loop: true,
    infinite: true,
    autoplay: false,
    navigation: true,
    pagination: true,
  });
});
