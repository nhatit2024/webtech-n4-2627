/* Biểu mẫu Liên hệ (contact.html) và Góp ý (feedback.html): kiểm tra dữ liệu phía trình duyệt */
(function () {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^0\d{9}$/;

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
    form.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.setAttribute("aria-invalid", "false");
    });
  }

  function digitsOnly(s) {
    return (s || "").replace(/[\s.\-]/g, "");
  }

  // =====================================================================
  // 1. contact.html
  // =====================================================================
  var contactForm = byId("contactForm");
  if (contactForm) {
    var cMessage = byId("cMessage");
    var cCount = byId("cCount");

    function updateCount() {
      if (cMessage && cCount) cCount.textContent = String(cMessage.value.length);
    }
    cMessage.addEventListener("input", updateCount);
    updateCount();

    function validateContact() {
      var name = byId("cName").value.trim();
      var email = byId("cEmail").value.trim();
      var phone = digitsOnly(byId("cPhone").value.trim());
      var subject = byId("cSubject").value;
      var message = cMessage.value.trim();
      var agree = byId("cAgree").checked;

      var results = {
        cName: name.length >= 2,
        cEmail: EMAIL_RE.test(email),
        cPhone: phone === "" || PHONE_RE.test(phone),
        cSubject: subject !== "",
        cMessage: message.length >= 10,
        cAgree: agree
      };
      var firstBad = null;
      Object.keys(results).forEach(function (id) {
        setError(id, !results[id]);
        if (!results[id] && !firstBad) firstBad = id;
      });
      return firstBad;
    }

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = validateContact();
      var success = byId("contactSuccess");
      if (firstBad) {
        success.classList.add("d-none");
        var el = byId(firstBad) || document.querySelector('[data-error-for="' + firstBad + '"]');
        if (el && el.focus) el.focus();
        return;
      }
      var name = byId("cName").value.trim();
      var email = byId("cEmail").value.trim();
      contactForm.reset();
      updateCount();
      clearErrors(contactForm);
      byId("contactSuccessText").textContent =
        "Cảm ơn " + name + "! Tin nhắn đã được ghi nhận (mô phỏng). Nhóm sẽ phản hồi qua email " + email + ".";
      success.classList.remove("d-none");
    });

    // Xóa lỗi khi người dùng sửa trường tương ứng
    ["cName", "cEmail", "cPhone", "cSubject", "cMessage", "cAgree"].forEach(function (id) {
      var el = byId(id);
      if (!el) return;
      var evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, function () {
        setError(id, false);
      });
    });

    contactForm.addEventListener("reset", function () {
      clearErrors(contactForm);
      byId("contactSuccess").classList.add("d-none");
      window.setTimeout(updateCount, 0);
    });
  }

  // =====================================================================
  // 2. feedback.html
  // =====================================================================
  var feedbackForm = byId("feedbackForm");
  if (feedbackForm) {
    var stars = Array.prototype.slice.call(document.querySelectorAll(".star-btn"));
    var ratingInput = byId("fbRating");
    var starLabel = byId("starLabel");
    var STAR_LABELS = ["Chưa chọn", "Rất tệ", "Chưa hài lòng", "Bình thường", "Hài lòng", "Rất tốt"];
    var fbComment = byId("fbComment");
    var fbCount = byId("fbCount");
    var fbModalEl = byId("fbConfirmModal");
    var fbModal = fbModalEl && window.bootstrap ? bootstrap.Modal.getOrCreateInstance(fbModalEl) : null;

    function paintStars(value) {
      stars.forEach(function (s) {
        var on = Number(s.dataset.star) <= value;
        s.classList.toggle("active", on);
        s.setAttribute("aria-checked", Number(s.dataset.star) === value ? "true" : "false");
      });
      starLabel.textContent = STAR_LABELS[value] || STAR_LABELS[0];
    }

    stars.forEach(function (s) {
      s.addEventListener("click", function () {
        var value = Number(s.dataset.star);
        ratingInput.value = String(value);
        paintStars(value);
        setError("fbRating", false);
      });
    });

    function updateFbCount() {
      fbCount.textContent = String(fbComment.value.length);
    }
    fbComment.addEventListener("input", updateFbCount);
    updateFbCount();

    function collectFeedback() {
      return {
        rating: Number(ratingInput.value),
        name: byId("fbName").value.trim(),
        email: byId("fbEmail").value.trim(),
        topic: byId("fbTopic").value,
        topicText: byId("fbTopic").options[byId("fbTopic").selectedIndex].textContent,
        device: byId("fbDevice").value,
        comment: fbComment.value.trim(),
        isPublic: byId("fbPublic").checked
      };
    }

    function validateFeedback() {
      var data = collectFeedback();
      var results = {
        fbRating: data.rating >= 1 && data.rating <= 5,
        fbName: data.name.length >= 2,
        fbEmail: EMAIL_RE.test(data.email),
        fbTopic: data.topic !== "",
        fbComment: data.comment.length >= 15
      };
      var firstBad = null;
      Object.keys(results).forEach(function (id) {
        setError(id, !results[id]);
        if (!results[id] && !firstBad) firstBad = id;
      });
      return firstBad;
    }

    feedbackForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = validateFeedback();
      var success = byId("feedbackSuccess");
      if (firstBad) {
        success.classList.add("d-none");
        var el = byId(firstBad) || document.querySelector('[data-error-for="' + firstBad + '"]');
        if (el && el.focus) el.focus();
        return;
      }
      var data = collectFeedback();
      var summary = byId("fbSummary");
      summary.innerHTML = "";
      var rows = [
        ["Đánh giá", data.rating + " / 5 sao"],
        ["Họ tên", data.name],
        ["Email", data.email],
        ["Chủ đề", data.topicText],
        ["Nhận xét", data.comment]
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
        summary.appendChild(li);
      });
      if (fbModal) {
        fbModal.show();
      } else {
        success.classList.remove("d-none");
      }
    });

    var fbConfirmSend = byId("fbConfirmSend");
    if (fbConfirmSend) {
      fbConfirmSend.addEventListener("click", function () {
        if (fbModal) fbModal.hide();
        byId("feedbackSuccess").classList.remove("d-none");
        feedbackForm.reset();
        ratingInput.value = "0";
        paintStars(0);
        updateFbCount();
        clearErrors(feedbackForm);
      });
    }

    ["fbName", "fbEmail", "fbTopic", "fbComment"].forEach(function (id) {
      var el = byId(id);
      if (!el) return;
      var evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, function () {
        setError(id, false);
      });
    });

    byId("fbReset").addEventListener("click", function () {
      window.setTimeout(function () {
        ratingInput.value = "0";
        paintStars(0);
        updateFbCount();
        clearErrors(feedbackForm);
        byId("feedbackSuccess").classList.add("d-none");
      }, 0);
    });
  }
})();
