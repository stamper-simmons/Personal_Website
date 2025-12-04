// Navigation toggle
(function() {
  function initNavToggle() {
    var toggles = document.querySelectorAll('.nav-toggle');
    toggles.forEach(function(btn) {
      var targetId = btn.getAttribute('aria-controls');
      var nav = document.getElementById(targetId);
      btn.addEventListener('click', function() {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        if (nav) nav.classList.toggle('open');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavToggle);
  } else {
    initNavToggle();
  }
})();

const spines = document.querySelectorAll('.book-spine');

spines.forEach(spine => {
    spine.addEventListener('click', () => {
        // Remove 'active' from all other spines
        spines.forEach(s => s.classList.remove('active'));
        // Add 'active' to the clicked spine
        spine.classList.add('active');
        // You can add logic here to display content related to the selected book
        console.log(`Selected book: ${spine.id}`);
    });
});

