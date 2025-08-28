  const imgs = document.querySelectorAll('.header-slider ul img');
  const prev_btn = document.querySelector('.control_previous');
  const next_btn = document.querySelector('.control_next');

  let n =2;

  function changeslide() {
      imgs.forEach(img => img.style.display = 'none');
      imgs[n].style.display = 'block';
  }

  changeslide();

  if (prev_btn) {
    prev_btn.addEventListener('click', () => {
      n = (n > 0) ? n - 1 : imgs.length - 1;
      changeslide();
    });
  }
next_btn.addEventListener('click' ,(e)=>{
    if(n< imgs.length-1){
        n++;
    }else{
        n=0;
    }
    changeslide();
})

const scrollcontainer = document.querySelectorAll('.product');
for (const item of scrollcontainer) {
  item.addEventListener('wheel',(evt)=>{
    evt.preventDefault();
    item.scrollLeft += evt.deltaY;
  });
}
