/* Trang Đặt tour (booking.html) và Thanh toán (checkout.html) */
(function () {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^0\d{9}$/;

  function byId(id) {
    return document.getElementById(id);
  }

  function vnd(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function setError(fieldId, hasError) {
    var err = document.querySelector('[data-error-for="' + fieldId + '"]');
    if (err && err.parentElement) err.parentElement.classList.toggle("field-error", hasError);
    var input = byId(fieldId);
    if (input) input.setAttribute("aria-invalid", hasError ? "true" : "false");
  }

  function clearErrors(form) {
    form.querySelectorAll(".field-error").forEach(function (el) {
      el.classList.remove("field-error");
    });
  }

  function digitsOnly(s) {
    return (s || "").replace(/[\s.\-]/g, "");
  }

  function formatDate(iso) {
    if (!iso) return "Chưa chọn";
    var parts = iso.split("-");
    return parts.length === 3 ? parts[2] + "/" + parts[1] + "/" + parts[0] : iso;
  }

  // =====================================================================
  // 1. booking.html
  // =====================================================================
  var bookingForm = byId("bookingForm");
  if (bookingForm) {
    var bkTour = byId("bkTour");
    var bkDate = byId("bkDate");
    var bkAdults = byId("bkAdults");
    var bkChildren = byId("bkChildren");
    var bkName = byId("bkName");
    var bkPhone = byId("bkPhone");
    var bkEmail = byId("bkEmail");
    var bkNote = byId("bkNote");
    var bkAgree = byId("bkAgree");
    var modalEl = byId("bookingModal");
    var modal = modalEl && window.bootstrap ? bootstrap.Modal.getOrCreateInstance(modalEl) : null;

    function selectedPrice() {
      var opt = bkTour.options[bkTour.selectedIndex];
      return opt && opt.dataset.price ? Number(opt.dataset.price) : 0;
    }

    function clampInt(input, min, max, fallback) {
      var v = parseInt(input.value, 10);
      if (isNaN(v)) v = fallback;
      if (v < min) v = min;
      if (v > max) v = max;
      input.value = String(v);
      return v;
    }

    function updateSummary() {
      var price = selectedPrice();
      var adults = clampInt(bkAdults, 1, 15, 1);
      var children = clampInt(bkChildren, 0, 10, 0);
      var total = adults * price + children * price * 0.5;
      byId("sumTour").textContent = price ? bkTour.options[bkTour.selectedIndex].textContent.split(" — ")[0] : "Chưa chọn";
      byId("sumDate").textContent = formatDate(bkDate.value);
      byId("sumAdults").textContent = adults + " × " + vnd(price);
      byId("sumChildren").textContent = children + " × " + vnd(price * 0.5);
      byId("sumTotal").textContent = vnd(total);
      return { price: price, adults: adults, children: children, total: total };
    }

    // Nhận tham số từ tour-detail.html
    var params = new URLSearchParams(window.location.search);
    if (params.get("tour")) {
      var wanted = params.get("tour");
      var exists = Array.prototype.some.call(bkTour.options, function (o) {
        return o.value === wanted;
      });
      if (exists) bkTour.value = wanted;
    }
    if (params.get("adults")) bkAdults.value = params.get("adults");
    if (params.get("children")) bkChildren.value = params.get("children");
    if (params.get("date")) bkDate.value = params.get("date");

    [bkTour, bkDate, bkAdults, bkChildren].forEach(function (el) {
      el.addEventListener("change", updateSummary);
      el.addEventListener("input", updateSummary);
    });
    updateSummary();

    function validateBooking() {
      var name = bkName.value.trim();
      var phone = digitsOnly(bkPhone.value.trim());
      var email = bkEmail.value.trim();
      var note = bkNote.value.trim();
      var minDate = bkDate.getAttribute("min") || "2026-12-17";
      var results = {
        bkTour: bkTour.value !== "",
        bkDate: bkDate.value !== "" && bkDate.value >= minDate,
        bkAdults: Number(bkAdults.value) >= 1 && Number(bkAdults.value) <= 15,
        bkChildren: Number(bkChildren.value) >= 0 && Number(bkChildren.value) <= 10 && bkChildren.value !== "",
        bkName: name.length >= 2,
        bkPhone: PHONE_RE.test(phone),
        bkEmail: EMAIL_RE.test(email),
        bkNote: note.length <= 300,
        bkAgree: bkAgree.checked
      };
      var firstBad = null;
      Object.keys(results).forEach(function (id) {
        setError(id, !results[id]);
        if (!results[id] && !firstBad) firstBad = id;
      });
      return firstBad;
    }

    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = validateBooking();
      if (firstBad) {
        byId("bookingSuccess").classList.add("d-none");
        var el = byId(firstBad) || document.querySelector('[data-error-for="' + firstBad + '"]');
        if (el && el.focus) el.focus();
        return;
      }
      var sum = updateSummary();
      var body = byId("bookingModalBody");
      body.innerHTML = "";
      var rows = [
        ["Tour", bkTour.options[bkTour.selectedIndex].textContent.split(" — ")[0]],
        ["Ngày khởi hành", formatDate(bkDate.value)],
        ["Người lớn", sum.adults + " × " + vnd(sum.price)],
        ["Trẻ em (50%)", sum.children + " × " + vnd(sum.price * 0.5)],
        ["Họ tên", bkName.value.trim()],
        ["Điện thoại", bkPhone.value.trim()],
        ["Email", bkEmail.value.trim()],
        ["Tổng tiền", vnd(sum.total)]
      ];
      rows.forEach(function (r) {
        var li = document.createElement("li");
        var l = document.createElement("span");
        l.className = "label";
        l.textContent = r[0];
        var v = document.createElement("span");
        v.className = "value";
        v.textContent = r[1];
        li.appendChild(l);
        li.appendChild(v);
        body.appendChild(li);
      });
      if (modal) {
        modal.show();
      } else {
        showBookingSuccess();
      }
    });

    function showBookingSuccess() {
      var code = "MT" + String(Math.floor(1000 + Math.random() * 9000));
      var name = bkName.value.trim();
      var phone = bkPhone.value.trim();
      bookingForm.reset();
      clearErrors(bookingForm);
      updateSummary();
      byId("bookingSuccessText").textContent =
        "Đặt tour thành công (mô phỏng)! Mã đơn của bạn là " + code +
        ". Cảm ơn " + name + ", nhóm sẽ liên hệ qua số " + phone + ".";
      var box = byId("bookingSuccess");
      box.classList.remove("d-none");
      if (box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    var confirmBtn = byId("bookingConfirm");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", function () {
        if (modal) modal.hide();
        showBookingSuccess();
      });
    }

    ["bkTour", "bkDate", "bkAdults", "bkChildren", "bkName", "bkPhone", "bkEmail", "bkNote", "bkAgree"].forEach(function (id) {
      var el = byId(id);
      if (!el) return;
      var evt = el.tagName === "SELECT" || el.type === "checkbox" || el.type === "date" ? "change" : "input";
      el.addEventListener(evt, function () {
        setError(id, false);
      });
    });

    bookingForm.addEventListener("reset", function () {
      window.setTimeout(function () {
        clearErrors(bookingForm);
        updateSummary();
      }, 0);
    });
    var bookingResetBtn = bookingForm.querySelector('button[type="reset"]');
    if (bookingResetBtn) {
      bookingResetBtn.addEventListener("click", function () {
        byId("bookingSuccess").classList.add("d-none");
      });
    }
  }

  // =====================================================================
  // 2. checkout.html
  // =====================================================================
  var checkoutForm = byId("checkoutForm");
  if (checkoutForm) {
    function validateCheckout() {
      var name = byId("coName").value.trim();
      var email = byId("coEmail").value.trim();
      var phone = digitsOnly(byId("coPhone").value.trim());
      var payment = checkoutForm.querySelector('input[name="payment"]:checked');
      var agree = byId("coAgree").checked;

      var results = {
        coName: name.length >= 2,
        coEmail: EMAIL_RE.test(email),
        coPhone: PHONE_RE.test(phone),
        payment: !!payment,
        coAgree: agree
      };
      var firstBad = null;
      Object.keys(results).forEach(function (id) {
        setError(id, !results[id]);
        if (!results[id] && !firstBad) firstBad = id;
      });
      return firstBad;
    }

    checkoutForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = validateCheckout();
      var success = byId("checkoutSuccess");
      if (firstBad) {
        success.classList.add("d-none");
        var el = byId(firstBad) || document.querySelector('[data-error-for="' + firstBad + '"]');
        if (el && el.focus) el.focus();
        return;
      }
      var payment = checkoutForm.querySelector('input[name="payment"]:checked');
      var code = "GD" + String(Math.floor(10000 + Math.random() * 90000));
      byId("checkoutSuccessText").textContent =
        "Thanh toán thành công (mô phỏng)! Mã giao dịch " + code + " — hình thức: " + payment.value + ".";
      success.classList.remove("d-none");
      clearErrors(checkoutForm);
    });

    ["coName", "coEmail", "coPhone"].forEach(function (id) {
      byId(id).addEventListener("input", function () {
        setError(id, false);
      });
    });
    checkoutForm.querySelectorAll('input[name="payment"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        setError("payment", false);
      });
    });
    byId("coAgree").addEventListener("change", function () {
      setError("coAgree", false);
    });

    checkoutForm.addEventListener("reset", function () {
      clearErrors(checkoutForm);
      byId("checkoutSuccess").classList.add("d-none");
    });
  }
})();
