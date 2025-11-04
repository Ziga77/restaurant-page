export const menu = (() => {
  const mainContainer = document.querySelector('#content');
  const menuBtn = document.querySelector('.menu-btn');

  const foods = ['Ravioli', 'Carbonara', 'Pizza 4 stagioni', 'Pasta bolognese'];

  menuBtn.addEventListener('click', () => {
    mainContainer.innerHTML = '';

    for (let i = 0; i < foods.length; i++) {
      const menuItem = document.createElement('div');
      menuItem.textContent = `${foods[i]}`;

      mainContainer.appendChild(menuItem);
    }
  });
})();
