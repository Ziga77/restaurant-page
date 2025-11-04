export const home = (() => {
  const image = document.createElement('img');
  const headline = document.createElement('p');
  const mainContainer = document.querySelector('#content');
  const homeBtn = document.querySelector('.home-btn');

  function displayHome() {
    image.src =
      'https://c8.alamy.com/comp/HETAXY/funny-restaurant-signs-or-a-boards-in-city-centre-liverpool-uk-HETAXY.jpg';
    image.style.width = '400px';

    headline.innerHTML = 'Only the best in town';

    mainContainer.appendChild(image);
    mainContainer.appendChild(headline);
  }

  displayHome();

  homeBtn.addEventListener('click', () => {
    mainContainer.innerHTML = '';

    displayHome();
  });
})();
