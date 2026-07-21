const branchData = {
  davao: {
    title: 'Davao Main Office',
    address: '3rd Flr K.S Building, 5th Street Sta. Ana Avenue, Brgy 13-B Poblacion, Davao City',
    phone: '(0917) 884-9996',
    email: 'info@akanan.com'
  },
  manila: {
    title: 'Manila Branch',
    address: 'Rm. 214, 2nd Floor Gedisco Centre, A. Mabini St., Ermita, Manila',
    phone: '(0917) 713-0945',
    email: 'manila@akanan.com'
  },
  gensan: {
    title: 'General Santos City Branch',
    address: '#66 G/F Door D, Patridge Building, J. Catolico Avenue, General Santos City',
    phone: '(0917) 719-1111',
    email: 'gensan@akanan.com'
  },
  nueva: {
    title: 'Nueva Vizcaya Branch',
    address: '3rd Floor, Tam-an Bldg., J.P. Rizal Avenue, Solano, Nueva Vizcaya',
    phone: '(0917) 777-2222',
    email: 'nuevavizcaya@akanan.com'
  }
};

const buttons = document.querySelectorAll('.branch-button');
const title = document.getElementById('branch-title');
const address = document.getElementById('branch-address');
const phone = document.getElementById('branch-phone');
const email = document.getElementById('branch-email');

function updateBranch(key) {
  const info = branchData[key];
  if (!info || !title || !address || !phone || !email) return;

  title.textContent = info.title;
  address.textContent = info.address;
  phone.textContent = info.phone;
  email.textContent = info.email;

  buttons.forEach((button) => {
    button.classList.toggle('active', button.dataset.branch === key);
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => updateBranch(button.dataset.branch));
});

updateBranch('davao');
