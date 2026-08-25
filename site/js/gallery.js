
(function () {
    var items = Array.prototype.slice.call(document.querySelectorAll('.item img'));
    if (!items.length) return;
    var lb = document.getElementById('lightbox');
    var img = document.getElementById('lbImg');
    var counter = document.getElementById('lbCounter');
    var idx = 0;
    function show(i) {
        idx = (i + items.length) % items.length;
        img.src = items[idx].dataset.full;
        counter.textContent = (idx + 1) + ' / ' + items.length;
    }
    function open(i) { show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
    function close() { lb.hidden = true; img.src = ''; document.body.style.overflow = ''; }
    items.forEach(function (el, i) {
        el.addEventListener('click', function () { open(i); });
    });
    document.getElementById('lbPrev').addEventListener('click', function () { show(idx - 1); });
    document.getElementById('lbNext').addEventListener('click', function () { show(idx + 1); });
    document.getElementById('lbClose').addEventListener('click', close);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
        if (lb.hidden) return;
        if (e.key === 'ArrowLeft') show(idx - 1);
        else if (e.key === 'ArrowRight') show(idx + 1);
        else if (e.key === 'Escape') close();
    });
})();
