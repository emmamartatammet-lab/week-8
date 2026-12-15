const images = ['me.jpg', 'me2.jpg', 'me3.jpg'];
const targetImage = document.querySelector('.portrait');
const photoCarousel = document.querySelector('.photo-carousel');

let i = 0;

photoCarousel.addEventListener('click', () => {
    i++;

    if (i >= images.length) {
        i = 0;
    }

    targetImage.src = 'images/' + images[i];
});