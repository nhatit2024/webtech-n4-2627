/* Trang FAQ: mở/thu gọn câu trả lời bằng uỷ quyền sự kiện + lọc theo từ khóa */
(function () {
  "use strict";

  var list = document.getElementById("faqList");
  if (!list) return;

  var search = document.getElementById("faqSearch");
  var empty = document.getElementById("faqEmpty");
  var clear = document.getElementById("faqClear");
  var items = Array.prototype.slice.call(list.querySelectorAll(".faq-item"));

  function normalize(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }

  // Uỷ quyền sự kiện: một listener duy nhất cho toàn bộ danh sách
  list.addEventListener("click", function (e) {
    var btn = e.target.closest(".faq-question");
    if (!btn) return;
    var item = btn.closest(".faq-item");
    var isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  function filter() {
    var q = normalize(search.value.trim());
    var shown = 0;
    items.forEach(function (item) {
      var text = normalize(item.dataset.q + " " + item.textContent);
      var ok = !q || text.indexOf(q) !== -1;
      item.classList.toggle("d-none", !ok);
      if (ok) shown += 1;
    });
    if (empty) empty.classList.toggle("d-none", shown !== 0);
  }

  search.addEventListener("input", filter);
  if (clear) {
    clear.addEventListener("click", function () {
      search.value = "";
      filter();
      search.focus();
    });
  }

  // Mở sẵn câu hỏi đầu tiên để minh họa
  if (items.length) {
    items[0].classList.add("open");
    var firstBtn = items[0].querySelector(".faq-question");
    if (firstBtn) firstBtn.setAttribute("aria-expanded", "true");
  }
})();
