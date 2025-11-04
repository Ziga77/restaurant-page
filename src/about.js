//Welcome to Restaurantino, a cozy corner of authentic Italian flavor. From creamy Carbonara and hearty Pasta Bolognese to our signature Ravioli and classic Pizza 4 Stagioni, every dish is crafted with passion and tradition. Sit back, savor, and let us bring a little taste of Italy to your table.

export const about = (() => {
  const mainContainer = document.querySelector('#content');
  const aboutBtn = document.querySelector('.about-btn');
  const aboutText = document.createElement('p');

  aboutBtn.addEventListener('click', () => {
    mainContainer.innerHTML = '';

    aboutText.textContent =
      'Welcome to Restaurantino, a cozy corner of authentic Italian flavor. From creamy Carbonara and hearty Pasta Bolognese to our signature Ravioli and classic Pizza 4 Stagioni, every dish is crafted with passion and tradition. Sit back, savor, and let us bring a little taste of Italy to your table.';

    mainContainer.appendChild(aboutText);
  });
})();
