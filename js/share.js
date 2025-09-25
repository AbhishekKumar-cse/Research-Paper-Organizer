// js/share.js
document.getElementById('share-library-btn').onclick = async function() {
  const resp = await fetch('/api/share', { method: 'POST' });
  const data = await resp.json();
  document.getElementById('readonly-link').value = window.location.origin + data.url;
  document.getElementById('share-modal').style.display = 'flex';
};

document.getElementById('copy-link-btn').onclick = function() {
  navigator.clipboard.writeText(document.getElementById('readonly-link').value);
  alert('Copied to clipboard!');
};

document.getElementById('close-modal-btn').onclick = function() {
  document.getElementById('share-modal').style.display = 'none';
};
