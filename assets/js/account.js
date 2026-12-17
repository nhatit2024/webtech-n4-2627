/* Trang tài khoản: đăng ký, đăng nhập, đơn đặt tour, hồ sơ cá nhân */
(function () {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^0\d{9}$/;
  var USER_RE = /^[a-zA-Z0-9_]{4,20}$/;

  function byId(id) {
    return document.getElementById(id);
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

  // Hiện/ẩn mật khẩu cho mọi nút .toggle-pass
  document.querySelectorAll(".toggle-pass").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = byId(btn.dataset.target);
      if (!input) return;
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      var icon = btn.querySelector("i");
      if (icon) icon.className = show ? "bi bi-eye-slash" : "bi bi-eye";
      btn.setAttribute("aria-label", show ? "Ẩn mật khẩu" : "Hiện mật khẩu");
    });
  });

  // =====================================================================
  // 1. register.html
  // =====================================================================
  var registerForm = byId("registerForm");
  if (registerForm) {
    var rgPass = byId("rgPass");
    var bar = byId("passStrength");
    var barText = byId("passStrengthText");

    function passwordScore(p) {
      var score = 0;
      if (p.length >= 8) score += 1;
      if (p.length >= 10) score += 1;
      if (/[a-z]/.test(p) && /[A-Z]/.test(p)) score += 1;
      if (/\d/.test(p)) score += 1;
      if (/[^A-Za-z0-9]/.test(p)) score += 1;
      return Math.min(score, 5);
    }

    function paintStrength() {
      var score = passwordScore(rgPass.value);
      var pct = rgPass.value ? Math.max(score, 1) * 20 : 0;
      var labels = ["chưa nhập", "rất yếu", "yếu", "trung bình", "mạnh", "rất mạnh"];
      var colors = ["bg-danger", "bg-danger", "bg-warning", "bg-info", "bg-success", "bg-success"];
      bar.style.width = pct + "%";
      bar.className = "progress-bar " + (rgPass.value ? colors[score] : "bg-danger");
      barText.textContent = "Độ mạnh mật khẩu: " + labels[rgPass.value ? Math.max(score, 1) : 0];
    }

    rgPass.addEventListener("input", function () {
      paintStrength();
      setError("rgPass", false);
    });

    function validateRegister() {
      var name = byId("rgName").value.trim();
      var user = byId("rgUser").value.trim();
      var email = byId("rgEmail").value.trim();
      var birth = byId("rgBirth").value;
      var pass = rgPass.value;
      var confirm = byId("rgConfirm").value;
      var results = {
        rgName: name.length >= 2,
        rgUser: USER_RE.test(user),
        rgEmail: EMAIL_RE.test(email),
        rgBirth: birth === "" || birth <= "2010-12-31",
        rgPass: pass.length >= 8 && /[A-Za-z]/.test(pass) && /\d/.test(pass),
        rgConfirm: confirm !== "" && confirm === pass,
        rgAgree: byId("rgAgree").checked
      };
      var firstBad = null;
      Object.keys(results).forEach(function (id) {
        setError(id, !results[id]);
        if (!results[id] && !firstBad) firstBad = id;
      });
      return firstBad;
    }

    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = validateRegister();
      var success = byId("registerSuccess");
      if (firstBad) {
        success.classList.add("d-none");
        var el = byId(firstBad) || document.querySelector('[data-error-for="' + firstBad + '"]');
        if (el && el.focus) el.focus();
        return;
      }
      var username = byId("rgUser").value.trim();
      registerForm.reset();
      paintStrength();
      clearErrors(registerForm);
      byId("registerSuccessText").textContent =
        "Đăng ký thành công (mô phỏng) cho tài khoản " + username + "! Bạn có thể đăng nhập ngay.";
      success.classList.remove("d-none");
    });

    ["rgName", "rgUser", "rgEmail", "rgBirth", "rgConfirm", "rgAgree"].forEach(function (id) {
      var el = byId(id);
      if (!el) return;
      var evt = el.type === "checkbox" || el.type === "date" ? "change" : "input";
      el.addEventListener(evt, function () {
        setError(id, false);
      });
    });

    registerForm.addEventListener("reset", function () {
      window.setTimeout(function () {
        paintStrength();
        clearErrors(registerForm);
      }, 0);
    });
    var registerResetBtn = registerForm.querySelector('button[type="reset"]');
    if (registerResetBtn) {
      registerResetBtn.addEventListener("click", function () {
        byId("registerSuccess").classList.add("d-none");
      });
    }
    paintStrength();
  }

  // =====================================================================
  // 2. login.html
  // =====================================================================
  var loginForm = byId("loginForm");
  if (loginForm) {
    function validateLogin() {
      var account = byId("lgEmail").value.trim();
      var pass = byId("lgPass").value;
      var okAccount = account.indexOf("@") !== -1 ? EMAIL_RE.test(account) : account.length >= 4;
      var results = {
        lgEmail: okAccount,
        lgPass: pass.length >= 8
      };
      var firstBad = null;
      Object.keys(results).forEach(function (id) {
        setError(id, !results[id]);
        if (!results[id] && !firstBad) firstBad = id;
      });
      return firstBad;
    }

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = validateLogin();
      var success = byId("loginSuccess");
      var error = byId("loginError");
      if (firstBad) {
        success.classList.add("d-none");
        var el = byId(firstBad);
        if (el && el.focus) el.focus();
        return;
      }
      error.classList.add("d-none");
      byId("loginSuccessText").textContent =
        "Đăng nhập thành công (mô phỏng)! Chào " + byId("lgEmail").value.trim() + ", chúc bạn có chuyến đi vui vẻ.";
      success.classList.remove("d-none");
    });

    ["lgEmail", "lgPass"].forEach(function (id) {
      byId(id).addEventListener("input", function () {
        setError(id, false);
      });
    });
    loginForm.addEventListener("reset", function () {
      clearErrors(loginForm);
      byId("loginSuccess").classList.add("d-none");
    });

    var forgotBtn = byId("lgForgot");
    var forgotModalEl = byId("forgotModal");
    var forgotModal = forgotModalEl && window.bootstrap ? bootstrap.Modal.getOrCreateInstance(forgotModalEl) : null;
    if (forgotBtn && forgotModal) {
      forgotBtn.addEventListener("click", function () {
        var input = byId("forgotEmail");
        var typed = byId("lgEmail").value.trim();
        if (typed.indexOf("@") !== -1) input.value = typed;
        byId("forgotSuccess").classList.add("d-none");
        setError("forgotEmail", false);
        forgotModal.show();
      });
    }
    var forgotSend = byId("forgotSend");
    if (forgotSend) {
      forgotSend.addEventListener("click", function () {
        var input = byId("forgotEmail");
        if (!EMAIL_RE.test(input.value.trim())) {
          setError("forgotEmail", true);
          input.focus();
          return;
        }
        setError("forgotEmail", false);
        byId("forgotSuccess").classList.remove("d-none");
      });
    }
  }

  // =====================================================================
  // 3. my-bookings.html
  // =====================================================================
  var bookingsBody = byId("bookingsBody");
  if (bookingsBody) {
    var detailModalEl = byId("bookingDetailModal");
    var detailModal = detailModalEl && window.bootstrap ? bootstrap.Modal.getOrCreateInstance(detailModalEl) : null;
    var cancelModalEl = byId("cancelModal");
    var cancelModal = cancelModalEl && window.bootstrap ? bootstrap.Modal.getOrCreateInstance(cancelModalEl) : null;
    var cancelConfirm = byId("cancelConfirm");
    var pendingRow = null;

    function rowInfo(row) {
      var cells = row.querySelectorAll("td");
      return {
        code: cells[0].textContent.trim(),
        tour: cells[1].querySelector("strong").textContent.trim(),
        date: cells[1].querySelector(".text-muted").textContent.trim(),
        guests: cells[2].textContent.trim(),
        total: cells[3].textContent.trim(),
        status: cells[4].textContent.trim()
      };
    }

    bookingsBody.addEventListener("click", function (e) {
      var viewBtn = e.target.closest(".btn-view-booking");
      if (viewBtn) {
        var row = viewBtn.closest("tr");
        var info = rowInfo(row);
        var body = byId("bookingDetailBody");
        body.innerHTML = "";
        var rows = [
          ["Mã đơn", info.code],
          ["Tour", info.tour],
          ["Ngày khởi hành", info.date],
          ["Số khách", info.guests],
          ["Tổng tiền", info.total],
          ["Trạng thái", info.status]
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
        if (detailModal) detailModal.show();
        return;
      }

      var cancelBtn = e.target.closest(".btn-cancel-booking");
      if (cancelBtn && !cancelBtn.disabled) {
        pendingRow = cancelBtn.closest("tr");
        var code = pendingRow.querySelector("td").textContent.trim();
        byId("cancelText").textContent = "Bạn có chắc muốn hủy đơn " + code + " không?";
        if (cancelModal) cancelModal.show();
      }
    });

    if (cancelConfirm) {
      cancelConfirm.addEventListener("click", function () {
        if (pendingRow) {
          var badge = pendingRow.querySelector(".js-status");
          if (badge) {
            badge.textContent = "Đã hủy";
            badge.className = "stat-badge stat-off js-status";
          }
          pendingRow.dataset.status = "off";
          var btn = pendingRow.querySelector(".btn-cancel-booking");
          if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="bi bi-slash-circle"></i><span class="d-none d-xl-inline ms-1">Đã hủy</span>';
          }
        }
        pendingRow = null;
        if (cancelModal) cancelModal.hide();
      });
    }
  }

  // =====================================================================
  // 4. profile.html
  // =====================================================================
  var profileForm = byId("profileForm");
  if (profileForm) {
    var infoList = byId("profileInfo");
    var editToggle = byId("editToggle");
    var editCancel = byId("editCancel");
    var profileSuccess = byId("profileSuccess");

    function fieldValue(name) {
      var el = infoList.querySelector('[data-field="' + name + '"]');
      return el ? el.textContent.trim() : "";
    }

    function openEdit() {
      byId("pfName").value = fieldValue("name");
      byId("pfEmail").value = fieldValue("email");
      byId("pfPhone").value = fieldValue("phone");
      byId("pfAddress").value = fieldValue("address");
      infoList.classList.add("d-none");
      profileForm.classList.remove("d-none");
      profileSuccess.classList.add("d-none");
      editToggle.classList.add("d-none");
      clearErrors(profileForm);
    }

    function closeEdit() {
      profileForm.classList.add("d-none");
      infoList.classList.remove("d-none");
      editToggle.classList.remove("d-none");
    }

    editToggle.addEventListener("click", openEdit);
    editCancel.addEventListener("click", closeEdit);

    profileForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = byId("pfName").value.trim();
      var email = byId("pfEmail").value.trim();
      var phone = byId("pfPhone").value.trim().replace(/[\s.\-]/g, "");
      var results = {
        pfName: name.length >= 2,
        pfEmail: EMAIL_RE.test(email),
        pfPhone: PHONE_RE.test(phone)
      };
      var firstBad = null;
      Object.keys(results).forEach(function (id) {
        setError(id, !results[id]);
        if (!results[id] && !firstBad) firstBad = id;
      });
      if (firstBad) return;

      infoList.querySelector('[data-field="name"]').textContent = name;
      infoList.querySelector('[data-field="email"]').textContent = email;
      infoList.querySelector('[data-field="phone"]').textContent = phone;
      infoList.querySelector('[data-field="address"]').textContent = byId("pfAddress").value.trim() || "Chưa cập nhật";
      var sideName = byId("sideName");
      if (sideName) sideName.textContent = name;
      closeEdit();
      profileSuccess.classList.remove("d-none");
    });

    ["pfName", "pfEmail", "pfPhone"].forEach(function (id) {
      byId(id).addEventListener("input", function () {
        setError(id, false);
      });
    });
  }
})();
