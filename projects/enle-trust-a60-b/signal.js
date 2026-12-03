(function (root) {
  const SIG = {};
  SIG.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  SIG.lerp = (a, b, k) => a + (b - a) * k;
  SIG.eo = (x) => 1 - Math.pow(1 - SIG.clamp(x), 3);
  SIG.ei = (x) => { x = SIG.clamp(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  SIG.root = (P, cls, html) => {
    P.html.style.cssText = 'position:absolute;inset:0;overflow:hidden';
    const el = document.createElement('div');
    el.className = 'sig ' + cls;
    el.innerHTML = html;
    P.html.appendChild(el);
    return el;
  };
  SIG.q = (root, sel) => root.querySelector(sel);
  SIG.qa = (root, sel) => Array.from(root.querySelectorAll(sel));
  root.SIG = SIG;
})(window);
