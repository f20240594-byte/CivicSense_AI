function animateVisitorCounter() {
  const el = document.getElementById('footer-visitor-count');
  if (!el) return;
  let count = 80000;
  const target = 88113;
  const step = Math.ceil((target - count) / 40);
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count.toLocaleString('en-IN');
    if (count >= target) clearInterval(timer);
  }, 30);
}
