function getSelectedComplaintCategory() {
  return document.querySelector('#screen-complaint .pill-group .pill.active')?.textContent.trim() || '';
}
