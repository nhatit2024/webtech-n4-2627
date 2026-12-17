/* Trang điểm đến: lọc theo tên, nhóm, sắp xếp và đọc tham số ?q=&cat= từ trang chủ */
(function () {
  "use strict";

  var grid = document.getElementById("destGrid");
  if (!grid) return;

  var items = Array.prototype.slice.call(grid.querySelectorAll(".dest-item"));
  var search = document.getElementById("fSearch");
  var cat = document.getElementById("fCat");
  var sort = document.getElementById("fSort");
  var count = document.getElementById("resultCount");
  var empty = document.getElementById("emptyState");
  var reset = document.getElementById("btnReset");
  var emptyReset = document.getElementById("btnEmptyReset");
  var originalOrder = items.slice();

  function normalize(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }

  function sortItems(list) {
    var mode = sort.value;
    return list.slice().sort(function (a, b) {
      if (mode === "rating") return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
      if (mode === "cost-asc") return parseFloat(a.dataset.cost) - parseFloat(b.dataset.cost);
      if (mode === "cost-desc") return parseFloat(b.dataset.cost) - parseFloat(a.dataset.cost);
      return normalize(a.dataset.name).localeCompare(normalize(b.dataset.name));
    });
  }

  function apply() {
    var q = normalize(search.value.trim());
    var c = cat.value;
    var shown = 0;
    var visible = [];

    originalOrder.forEach(function (item) {
      item.classList.remove("d-none");
    });

    items.forEach(function (item) {
      var okCat = !c || item.dataset.cat === c;
      var okQ = !q || normalize(item.dataset.name).indexOf(q) !== -1;
      if (okCat && okQ) {
        visible.push(item);
      } else {
        item.classList.add("d-none");
      }
    });

    var ordered = sortItems(visible);
    ordered.forEach(function (item) {
      grid.appendChild(item);
      shown += 1;
    });
    // Giữ các mục bị ẩn ở cuối lưới để lần lọc sau append lại đúng chỗ
    items.forEach(function (item) {
      if (item.classList.contains("d-none")) grid.appendChild(item);
    });

    count.textContent = "Hiển thị " + shown + " / " + items.length + " điểm đến";
    if (empty) empty.classList.toggle("d-none", shown !== 0);
  }

  function resetAll() {
    search.value = "";
    cat.value = "";
    sort.value = "name";
    apply();
  }

  // Đọc tham số truyền từ trang chủ
  var params = new URLSearchParams(window.location.search);
  if (params.get("q")) search.value = params.get("q");
  if (params.get("cat")) cat.value = params.get("cat");

  search.addEventListener("input", apply);
  cat.addEventListener("change", apply);
  sort.addEventListener("change", apply);
  reset.addEventListener("click", resetAll);
  if (emptyReset) emptyReset.addEventListener("click", resetAll);

  apply();
})();
