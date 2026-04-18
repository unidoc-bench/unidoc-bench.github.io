(function () {
  const p = document.getElementById("typing");
  if (!p) return;

  const strong = p.querySelector("strong");
  if (!strong) return;

  const full = strong.textContent.trim();
  strong.textContent = "";
  p.classList.add("typing-caret");

  const speed = 30;
  let i = 0;

  function typeNext() {
    if (i <= full.length) {
      strong.textContent = full.slice(0, i);
      i++;
      setTimeout(typeNext, speed);
    } else {
      setTimeout(function () {
        p.classList.remove("typing-caret");
      }, 600);
    }
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        io.disconnect();
        typeNext();
      }
    }, { threshold: 0.2 });
    io.observe(p);
  } else {
    typeNext();
  }
})();
