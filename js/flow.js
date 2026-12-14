(function () {
  var base = document.currentScript.src.replace(/js\/flow\.js.*$/, '');
  var CUSTOMERS = {
    '201005299948': 'customers/customer-2.html',
    '201050933480': 'customers/customer-1.html'
  };
  function go(p) { location.href = base + p; }

  // Customers search page: number pre-filled, Enter / magnifier opens the customer
  var input = document.querySelector('input.search-field');
  if (input && /customers\/(index\.html)?$/.test(location.pathname)) {
    input.value = '201005299948';
    var search = function () {
      var t = CUSTOMERS[input.value.replace(/\s+/g, '')];
      if (t) go(t);
    };
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') search(); });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.bi-search')) search();
    });
  }

  // Buttons that move the flow forward
  var FLOW = {
    'new order': 'ordering/01-avengers.html',
    'start over': 'ordering/01-avengers.html',
    'place order': 'index.html'
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('button,a');
    if (!el) return;
    var t = (el.textContent || '').trim().toLowerCase();
    if (FLOW[t]) { e.preventDefault(); go(FLOW[t]); }
  });
  var style = document.createElement('style');
  style.textContent = 'button{cursor:pointer}';
  document.head.appendChild(style);
})();
