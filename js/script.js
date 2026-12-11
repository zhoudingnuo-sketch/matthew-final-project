// Open gallery photographs in a full-size dialog.
const viewer = document.getElementById('viewer');
if (viewer && typeof viewer.showModal === 'function') {
  document.querySelectorAll('.photo-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      const photo = document.getElementById('large-photo');
      photo.src = link.href;
      photo.alt = link.dataset.title;
      document.getElementById('photo-title').textContent = link.dataset.title;
      viewer.showModal();
    });
  });
  // Close with the button, Escape, or a click outside the dialog.
  document.getElementById('close-viewer').addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('click', function (event) { if (event.target === viewer) viewer.close(); });
}
