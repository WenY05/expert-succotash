$(document).ready(function() {
  $('.dropdown').hover(
    function() {
      $(this).find('.dropdown-menu').stop().fadeIn(300);
    },
    function() {
      $(this).find('.dropdown-menu').stop().fadeOut(300);
    }
  );
  $('.menu-main a').click(function() {
    $('.menu-main li').removeClass('active');
    $(this).parent('li').addClass('active');
  });
  if ($('.carousel-section').length > 0) { 
    const $slides = $('.carousel-slide');
    const $prevBtn = $('.prev-btn');
    const $nextBtn = $('.next-btn');
    const $indicators = $('.carousel-indicators button');
    let currentIndex = 0;
    const slideCount = $slides.length;
    let autoPlayTimer;
    function switchSlide(index) {
      $slides.removeClass('active');
      $indicators.removeClass('active');
      $slides.eq(index).addClass('active');
      $indicators.eq(index).addClass('active');
      currentIndex = index;
    }
    $nextBtn.click(function() {
      currentIndex = (currentIndex + 1) % slideCount;
      switchSlide(currentIndex);
      resetAutoPlay();
    });
    $prevBtn.click(function() {
      currentIndex = (currentIndex - 1 + slideCount) % slideCount;
      switchSlide(currentIndex);
      resetAutoPlay();
    });
    $indicators.click(function() {
      currentIndex = $(this).data('index');
      switchSlide(currentIndex);
      resetAutoPlay();
    });
    function autoPlay() {
      autoPlayTimer = setInterval(function() {
        currentIndex = (currentIndex + 1) % slideCount;
        switchSlide(currentIndex);
      }, 2000);
    }
    function resetAutoPlay() {
      clearInterval(autoPlayTimer);
      autoPlay();
    }
    autoPlay();
  }
function updateTime() {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const weekArr = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const dateStr = `${now.getFullYear()}年${String(now.getMonth() + 1).padStart(2, '0')}月${String(now.getDate()).padStart(2, '0')}日 ${weekArr[now.getDay()]}`;
    
    const timeEl = document.querySelector('.current-time');
    const dateEl = document.querySelector('.current-date');
    if (timeEl) timeEl.textContent = timeStr;
    if (dateEl) dateEl.textContent = dateStr;
}
updateTime();
setInterval(updateTime, 1000);

});