const download = document.querySelector('.download');
const background = document.querySelector('.background');
const folderFront = document.querySelector('.folder-front');
const size = gsap.getProperty(download, '--size');

const playspeed = 1;

const keyframes = [
/*  0 */ 0.00,//s
/*  1 */ 0.20,//s
/*  2 */ 0.27,//s
/*  3 */ 0.35,//s
/*  4 */ 0.55,//s
/*  5 */ 2.00,//s
];

const timespan = (start, end) => ({
  delay: keyframes[start] * (1 / playspeed),
  duration: (keyframes[end] - keyframes[start]) * (1 / playspeed),
});

const handleClick = () => {
  const page = document.createElement('div');
  page.classList.add('page-2');
  download.insertBefore(page, folderFront);
  
  /* Page */
  // Fall
  gsap.fromTo(page, {
    '--ratio-page-2-offset': 1,
    '--ratio-page-2-height': 1,
  }, {
    '--ratio-page-2-offset': 0,
    ...timespan(0, 3),
    onComplete: () => {
      page.remove();
    },
  });
  // Fade in
  gsap.fromTo(page, {
    '--opacity-page-2': 0,
  }, {
    '--opacity-page-2': 1,
    ...timespan(0, 1),
  });
  // Height
  gsap.to(page, {
    '--ratio-page-2-height': 0.5,
    ...timespan(2, 3),
  });

  /* Pages */
  // Scale
  gsap.fromTo(download, {
    '--scale-pages': 1,
  }, {
    '--scale-pages': 0.8,
    ...timespan(3, 4),
  });
  gsap.to(download, {
    '--scale-pages': 1,
    ease: 'elastic',
    ...timespan(4, 5),
  });
  
  /* Folder */
  // Scale
  gsap.fromTo(download, {
    '--scale-folder': 1,
  }, {
    '--scale-folder': 1.12,
    ...timespan(3, 4),
  });
  gsap.to(download, {
    '--scale-folder': 1,
    ease: 'elastic',
    ...timespan(4, 5),
  });

  /* Background */
  // Scale
  gsap.fromTo(background, {
    scale: 1,
  }, {
    scale: 1.1,
    ease: 'sine.inOut',
    ...timespan(3, 4),
  });
  gsap.to(background, {
    scale: 1,
    ease: 'elastic',
    ...timespan(4, 5),
  });
};

download.addEventListener('click', handleClick);
handleClick();
