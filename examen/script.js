document.getElementById('choisir').addEventListener('click', function() {
  window.location.href = 'choisir_reservation.html';
});

document.getElementById('mode_paiement').addEventListener('click', function() {
  window.location.href = 'mode_paiement.html';
});

document.getElementById('confirmer').addEventListener('click', function() {
  window.location.href = 'confirmation.html';
});

document.getElementById('annuler').addEventListener('click', function() {
  window.location.href = 'reservation.html';
});
function showImage(image) {
  console.log('showImage appelée avec image =', image);
  const imageContainer = document.getElementById('image-container');
  let imageName = '';
  switch (image) {
    case 'chambre':
      imageName = 'Chambre .JPG';
      break;
    case 'parking':
      imageName = 'Parking .JPG';
      break;
    case 'piscine':
      imageName = 'Piscine .JPG';
      break;
    case 'restaurant':
      imageName = 'Restaurant .JPG';
      break;
    case 'fitness':
      imageName = 'Salle de fitness.JPG';
      break;
  }
  console.log('imageName =', imageName);
  imageContainer.innerHTML = `
    <img src="images/${imageName}" alt="${image}">
    <button onclick="hideImage()">Quitter</button>
  `;
  console.log('imageContainer.innerHTML =', imageContainer.innerHTML);
}


function hideImage() {
  const imageContainer = document.getElementById('image-container');
  imageContainer.innerHTML = '';
}