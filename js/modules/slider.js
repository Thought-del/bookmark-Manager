import { SELECTORS } from "./constants.js";

let slideBtns, slidesTrack;

function handleSlideBtnClick() {
  slideBtns.forEach(btn => {
    btn.setAttribute('aria-current', 'false');
    btn.setAttribute('aria-expanded', 'false');
  })

  this.setAttribute('aria-current', 'page');
  this.setAttribute('aria-expanded', 'true');
}

function handleSlide() {
  const targetId = this.getAttribute('aria-controls');
  const targetSlide = document.getElementById(targetId);

  if (!targetSlide) return;

  const slideNumber = parseInt(targetId.slice(-1));
  const gap = 28;
  const offset = (slideNumber - 1) * 100;

  slidesTrack.style.transform = `translateX(calc(-${offset}% - ${(slideNumber - 1) * gap}px))`;
}

export function initSlider() {
  slideBtns = SELECTORS.slideBtns;
  slidesTrack = SELECTORS.slidesTrack;

  if (!slideBtns?.length || !slidesTrack) return;

  slideBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      handleSlideBtnClick.call(btn);
      handleSlide.call(btn);
    });
  });
}