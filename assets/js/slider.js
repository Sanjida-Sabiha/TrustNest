
  /* Testimonial JS */
  document.addEventListener('DOMContentLoaded', function (){
    const swiper = new Swiper('.unique', {
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
      navigation: {
          nextEl: '#slider-previous-unique',
          prevEl: '#slider-next-unique',
      },
      pagination: {
        el: '.pagination',
        clickable: true,
      },
    });
  });






  function togglePricing() {
    const isChecked = document.querySelector('input[type="checkbox"]').checked;
    const price1 = document.getElementById("price1");
    const price2 = document.getElementById("price2");
    const price3 = document.getElementById("price3");
    const price4 = document.getElementById("price4");

    if (isChecked) {
        // Show monthly values
        price1.innerHTML = "$59";
        price2.innerHTML = "$99";
        price3.innerHTML = "$79";
        price4.innerHTML = "$149";
    } else {
        // Show yearly values
        price1.innerHTML = "$189";
        price2.innerHTML = "$299";
        price3.innerHTML = "$199";
        price4.innerHTML = "$349";
    }
    
}

  

  

