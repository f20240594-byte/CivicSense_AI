function isValidMobile(value) { return /^\d{10}$/.test(String(value || '').trim()); }
function isPresent(value) { return String(value || '').trim().length > 0; }
