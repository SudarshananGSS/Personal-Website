// Cookie-free click tracking with Plausible, if it has loaded.
document.addEventListener('click', function (e) {
  var link = e.target.closest('a');
  if (!link || !window.plausible) return;
  var href = link.getAttribute('href') || '';
  if (href.indexOf('mailto:') === 0) window.plausible('Email Click');
  else if (href.toLowerCase().slice(-4) === '.pdf') window.plausible('Resume Download');
  else if (href.indexOf('http') === 0) window.plausible('Outbound Click', { props: { href: href } });
});
