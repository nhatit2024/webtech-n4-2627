/* Trang danh sách tour (lọc/sắp xếp) và Lịch khởi hành (lọc tháng + modal chi tiết) */
(function () {
  "use strict";

  function vnd(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function normalize(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }

  // =====================================================================
  // 1. tours.html
  // =====================================================================
  var tourGrid = document.getElementById("tourGrid");
  if (tourGrid) {
    var items = Array.prototype.slice.call(tourGrid.querySelectorAll(".tour-item"));
    var search = document.getElementById("tSearch");
    var cat = document.getElementById("tCat");
    var sort = document.getElementById("tSort");
    var count = document.getElementById("tourCount");
    var empty = document.getElementById("tourEmpty");
    var reset = document.getElementById("tReset");
    var emptyReset = document.getElementById("tourEmptyReset");

    function sortItems(list) {
      var mode = sort.value;
      return list.slice().sort(function (a, b) {
        if (mode === "price-desc") return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
        if (mode === "rating") return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
        if (mode === "name") return normalize(a.dataset.name).localeCompare(normalize(b.dataset.name));
        return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
      });
    }

    function apply() {
      var q = normalize(search.value.trim());
      var c = cat.value;
      items.forEach(function (item) {
        item.classList.remove("d-none");
      });
      var visible = items.filter(function (item) {
        var okCat = !c || item.dataset.cat === c;
        var okQ = !q || normalize(item.dataset.name).indexOf(q) !== -1;
        if (!(okCat && okQ)) item.classList.add("d-none");
        return okCat && okQ;
      });
      sortItems(visible).forEach(function (item) {
        tourGrid.appendChild(item);
      });
      items.forEach(function (item) {
        if (item.classList.contains("d-none")) tourGrid.appendChild(item);
      });
      count.textContent = "Hiển thị " + visible.length + " / " + items.length + " tour";
      if (empty) empty.classList.toggle("d-none", visible.length !== 0);
    }

    function resetAll() {
      search.value = "";
      cat.value = "";
      sort.value = "price-asc";
      apply();
    }

    search.addEventListener("input", apply);
    cat.addEventListener("change", apply);
    sort.addEventListener("change", apply);
    reset.addEventListener("click", resetAll);
    if (emptyReset) emptyReset.addEventListener("click", resetAll);
    apply();
  }

  // =====================================================================
  // 2. schedule.html
  // =====================================================================
  var scheduleBody = document.getElementById("scheduleBody");
  if (scheduleBody) {
    var rows = Array.prototype.slice.call(scheduleBody.querySelectorAll("tr"));
    var monthFilter = document.getElementById("monthFilter");
    var scheduleCount = document.getElementById("scheduleCount");
    var scheduleEmpty = document.getElementById("scheduleEmpty");
    var scheduleReset = document.getElementById("scheduleReset");
    var modalEl = document.getElementById("scheduleModal");
    var modal = modalEl && window.bootstrap ? new bootstrap.Modal(modalEl) : null;

    function filterSchedule() {
      var m = monthFilter.value;
      var shown = 0;
      rows.forEach(function (row) {
        var ok = !m || row.dataset.month === m;
        row.classList.toggle("d-none", !ok);
        if (ok) shown += 1;
      });
      scheduleCount.textContent = "Hiển thị " + shown + " / " + rows.length + " lịch khởi hành";
      if (scheduleEmpty) scheduleEmpty.classList.toggle("d-none", shown !== 0);
    }

    monthFilter.addEventListener("change", filterSchedule);
    if (scheduleReset) {
      scheduleReset.addEventListener("click", function () {
        monthFilter.value = "";
        filterSchedule();
      });
    }

    // Chi tiết lịch khởi hành: đọc dữ liệu từ chính dòng trong bảng
    scheduleBody.addEventListener("click", function (e) {
      var btn = e.target.closest(".btn-schedule-view");
      if (!btn || !modal) return;
      var row = btn.closest("tr");
      var cells = row.querySelectorAll("td");
      var tourName = cells[0].querySelector("strong").textContent;
      var dateText = cells[0].querySelector(".text-muted").textContent.trim();
      var monthText = cells[1].textContent.trim();
      var priceText = cells[2].textContent.trim();
      var statusText = cells[3].textContent.trim();

      var body = document.getElementById("scheduleModalBody");
      body.innerHTML = "";
      var info = [
        ["Tour", tourName],
        ["Ngày khởi hành", dateText],
        ["Tháng", monthText],
        ["Giá mỗi khách", priceText],
        ["Trạng thái", statusText]
      ];
      info.forEach(function (pair) {
        var li = document.createElement("li");
        var l = document.createElement("span");
        l.className = "label";
        l.textContent = pair[0];
        var v = document.createElement("span");
        v.className = "value";
        v.textContent = pair[1];
        li.appendChild(l);
        li.appendChild(v);
        body.appendChild(li);
      });
      document.getElementById("scheduleModalTitle").textContent = tourName;
      document.getElementById("scheduleModalBook").href = "booking.html";
      modal.show();
    });

    filterSchedule();
  }
})();
