import image1 from './image1.png';

import image2 from './image2.png';

const getImage = src => {
  const img = document.createElement('img');
  img.src = src;
  return img;
};

export const getImage1 = () => getImage(image1);

export const getImage2 = () => getImage(image2);
