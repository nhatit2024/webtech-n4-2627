/* Trang chi tiết tour: nạp dữ liệu theo ?tour=, tab nội dung, tính tạm tính và chuyển sang đặt tour */
(function () {
  "use strict";

  var hero = document.getElementById("tourHero");
  if (!hero) return;

  function vnd(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function qs(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  var TOUR_DETAILS = {
    "cu-lao-thoi-son": {
      name: "Tour Cù lao Thới Sơn nửa ngày", cat: "Cù lao", price: 320000, duration: "4 giờ", rating: 4.8,
      img: "thoi-son-canal", alt: "Rạch nhỏ ở cù lao Thới Sơn, Mỹ Tho",
      excerpt: "Thuyền dọc sông Tiền, ghé cù lao Thới Sơn thưởng trà mật ong, nghe đờn ca tài tử và đạp xe qua vườn trái cây.",
      itinerary: [
        ["08:00 — Lên thuyền", "Tập trung tại bến tàu du lịch Mỹ Tho, thuyền rời bến dọc sông Tiền ra cù lao Thới Sơn."],
        ["09:00 — Vườn trái cây & mật ong", "Ghé vườn nhãn, uống trà mật ong, nghe đờn ca tài tử và tham quan lò kẹo dừa."],
        ["10:30 — Rạch nhỏ bằng xuồng", "Chen qua những con rạch thơ mộng của cù lao bằng xuồng ba lá."],
        ["11:30 — Xe đạp & ẩm thực", "Đạp xe vòng quanh cù lao, dùng bữa trưa miền Tây rồi thuyền đưa về bến."]
      ],
      includes: ["Thuyền tham quan và xuồng ba lá", "Vé thắng cảnh, trà mật ong, trái cây theo mùa", "Bữa trưa miền Tây", "Hướng dẫn viên suốt hành trình"],
      note: "Nên mặc áo dài tay, mang nón và kem chống nắng; trẻ dưới 5 tuổi miễn phí."
    },
    "vinh-trang-bo-ke": {
      name: "Tour Chùa Vĩnh Tràng – Bờ kè sông Bảo Định", cat: "Tâm linh", price: 250000, duration: "3 giờ", rating: 4.7,
      img: "vinh-trang-main", alt: "Chùa Vĩnh Tràng nhìn từ sân chùa",
      excerpt: "Tham quan ngôi cổ tự hơn 170 năm tuổi rồi dạo phố bờ kè sông Bảo Định lúc chiều muộn.",
      itinerary: [
        ["14:00 — Chùa Vĩnh Tràng", "Nghe thuyết minh về lịch sử ngôi chùa và chiêm ngưỡng tượng Phật A Di Đà."],
        ["15:30 — Cầu Quay Mỹ Tho", "Dừng chân chụp ảnh cây cầu xoay lịch sử bắc qua sông Bảo Định."],
        ["16:15 — Phố đi bộ bờ kè", "Dạo công viên ven sông, ngắm hoàng hôn và thưởng thức nước mát."]
      ],
      includes: ["Xe đưa đón trong thành phố", "Hướng dẫn viên thuyết minh", "Nước uống nhẹ"],
      note: "Trang phục lịch sự khi vào chùa; không chụp ảnh trong khu vực chánh điện có biển cấm."
    },
    "am-thuc-dem": {
      name: "Tour ẩm thực đêm Mỹ Tho", cat: "Ẩm thực", price: 390000, duration: "3 giờ", rating: 4.6,
      img: "cho-dem", alt: "Chợ đêm ăn uống ở Phường 1, Mỹ Tho",
      excerpt: "Đi bộ xuyên chợ đêm, thử 5 món ăn đặc trưng và nghe kể chuyện ẩm thực đất Tiền Giang.",
      itinerary: [
        ["18:00 — Khởi hành", "Gặp nhau tại khu vực chợ đêm, nhận phiếu ăn và bắt đầu tour."],
        ["18:30 — 5 điểm ăn uống", "Thử bánh tráng nướng, sườn nướng, ốc, bánh xèo và tráng miệng trái cây."],
        ["20:00 — Chợ đêm & bờ kè", "Dạo chợ đêm, rồi ra bờ kè sông Bảo Định ngắm cảnh về khuya."]
      ],
      includes: ["5 món ăn theo lịch trình", "Nước uống", "Hướng dẫn viên ẩm thực"],
      note: "Vui lòng báo trước nếu ăn chay hoặc dị ứng hải sản."
    },
    "xe-dap-lang-que": {
      name: "Tour xe đạp làng quê Mỹ Tho", cat: "Trải nghiệm", price: 280000, duration: "4 giờ", rating: 4.5,
      img: "canal-2", alt: "Thuyền trên rạch miền Tây ở Mỹ Tho",
      excerpt: "Đạp xe len lỏi đường quê, ghé vườn rau, lò bánh và những con rạch yên ả của vùng ven thành phố.",
      itinerary: [
        ["07:00 — Nhận xe", "Nhận xe đạp và nón bảo hiểm tại điểm hẹn, khởi hành vào đường quê."],
        ["08:00 — Làng quê ven sông", "Dừng chân tại vườn rau, trò chuyện cùng nông dân về nghề trồng rau."],
        ["09:30 — Bến đò & nghỉ chân", "Nghỉ bên rạch nhỏ, dùng trái cây và nước dừa tươi."],
        ["10:30 — Về lại thành phố", "Trả xe, tour kết thúc."]
      ],
      includes: ["Xe đạp và nón bảo hiểm", "Trái cây, nước uống", "Hướng dẫn viên dẫn đường"],
      note: "Cung đường khoảng 15 km, phù hợp người biết đi xe đạp; không dành cho trẻ dưới 10 tuổi đi một mình."
    },
    "my-tho-ben-tre": {
      name: "Tour Mỹ Tho – cầu Rạch Miễu – Bến Tre", cat: "Trải nghiệm", price: 520000, duration: "1 ngày", rating: 4.6,
      img: "cau-rach-mieu", alt: "Cầu Rạch Miễu nối Mỹ Tho với Bến Tre",
      excerpt: "Băng qua cầu Rạch Miễu, ghé xứ dừa Bến Tre trong hành trình một ngày từ Mỹ Tho.",
      itinerary: [
        ["07:30 — Khởi hành", "Xe đưa đoàn rời Mỹ Tho, hướng về cầu Rạch Miễu."],
        ["08:30 — Xứ dừa Bến Tre", "Tham quan lò kẹo dừa, thuyền rồng len qua rạch dừa nước."],
        ["11:30 — Bữa trưa", "Dùng cơm trưa miền Tây bên vườn dừa."],
        ["14:00 — Về Mỹ Tho", "Ghé chợ Mỹ Tho mua đặc sản trước khi kết thúc hành trình."]
      ],
      includes: ["Xe du lịch đời mới", "Thuyền rồng, tham quan vườn dừa", "Bữa trưa", "Hướng dẫn viên"],
      note: "Lịch trình có thể thay đổi nhẹ tùy thời tiết; nên mang giày thoải mái."
    },
    "binh-minh-song-tien": {
      name: "Tour sông Tiền bình minh bằng thuyền", cat: "Cù lao", price: 450000, duration: "3 giờ", rating: 4.9,
      img: "hero-binh-minh", alt: "Bình minh trên sông Tiền, thành phố Mỹ Tho",
      excerpt: "Xuất phát từ 5 giờ sáng, ngắm mặt trời mọc trên sông Tiền và chợ sớm của cư dân miền nước nổi.",
      itinerary: [
        ["05:00 — Lên thuyền", "Thuyền rời bến trong ánh bình minh đầu ngày."],
        ["05:45 — Đón bình minh", "Dừng giữa sông Tiền ngắm mặt trời lên, thưởng thức cà phê nóng trên thuyền."],
        ["06:45 — Chợ sớm ven sông", "Ghé khu vực buôn bán sớm của người dân ven sông rồi quay về bến."]
      ],
      includes: ["Thuyền riêng", "Cà phê, bánh nhẹ", "Hướng dẫn viên"],
      note: "Xuất phát sớm nên hẹn trước mặt bến; hoàn tiền 50% nếu trời mưa lớn liên tục."
    },
    "my-tho-ve-dem": {
      name: "Tour Mỹ Tho về đêm", cat: "Văn hóa", price: 300000, duration: "2,5 giờ", rating: 4.4,
      img: "bo-ke-dem-sao", alt: "Bầu trời đêm ở công viên bờ kè sông Bảo Định",
      excerpt: "Đi bộ phố đi bộ bờ kè, ngắm cầu Nguyễn Trãi lên đèn và ghé chợ đêm Mỹ Tho.",
      itinerary: [
        ["18:30 — Phố đi bộ bờ kè", "Dạo bước ven sông Bảo Định khi thành phố lên đèn."],
        ["19:30 — Cầu Quay & cầu Nguyễn Trãi", "Nghe kể chuyện về cây cầu xoay hơn trăm tuổi."],
        ["20:15 — Chợ đêm", "Tự do khám phá chợ đêm rồi tour kết thúc."]
      ],
      includes: ["Hướng dẫn viên", "Nước uống"],
      note: "Tour đi bộ khoảng 3 km; nên mang giày mềm."
    },
    "tam-linh-cao-dai": {
      name: "Tour tâm linh Vĩnh Tràng – Cao Đài", cat: "Tâm linh", price: 350000, duration: "4 giờ", rating: 4.5,
      img: "cao-dai", alt: "Thánh thất Cao Đài tại Mỹ Tho",
      excerpt: "Một buổi sáng tĩnh lặng giữa hai công trình tôn giáo đặc sắc: cổ tự Vĩnh Tràng và thánh thất Cao Đài.",
      itinerary: [
        ["07:30 — Chùa Vĩnh Tràng", "Dâng hương, nghe thuyết minh kiến trúc chùa."],
        ["09:00 — Thánh thất Cao Đài", "Tham quan thánh thất, tìm hiểu nghi thức đạo Cao Đài."],
        ["10:30 — Cà phê ven sông", "Nghỉ chân ngắm sông Tiền trước khi về."]
      ],
      includes: ["Xe đưa đón", "Hướng dẫn viên", "Nước uống"],
      note: "Không tham quan trong giờ hành lễ; giữ yên lặng và mặc trang phục lịch sự."
    }
  };

  var slug = qs("tour") && TOUR_DETAILS[qs("tour")] ? qs("tour") : "cu-lao-thoi-son";
  var tour = TOUR_DETAILS[slug];

  function renderTour() {
    hero.src = "assets/img/" + tour.img + ".jpg";
    hero.alt = tour.alt;
    document.getElementById("tourCat").textContent = tour.cat;
    document.getElementById("tourRating").textContent = tour.rating;
    document.getElementById("tourDuration").textContent = tour.duration;
    document.getElementById("tourTitle").textContent = tour.name;
    document.getElementById("tourExcerpt").textContent = tour.excerpt;
    document.getElementById("tourUnitPrice").textContent = vnd(tour.price);
    document.getElementById("tourNote").textContent = tour.note;
    document.title = tour.name + " | Khám phá Mỹ Tho";

    var ol = document.getElementById("tourItinerary");
    ol.innerHTML = "";
    tour.itinerary.forEach(function (step, i) {
      var li = document.createElement("li");
      li.className = "d-flex gap-3 mb-3";
      var badge = document.createElement("span");
      badge.className = "badge-soft flex-shrink-0";
      badge.textContent = String(i + 1);
      var box = document.createElement("div");
      var strong = document.createElement("strong");
      strong.textContent = step[0];
      var p = document.createElement("p");
      p.className = "mb-0 text-muted small";
      p.textContent = step[1];
      box.appendChild(strong);
      box.appendChild(p);
      li.appendChild(badge);
      li.appendChild(box);
      ol.appendChild(li);
    });

    var ul = document.getElementById("tourIncludes");
    ul.innerHTML = "";
    tour.includes.forEach(function (line) {
      var li = document.createElement("li");
      var icon = document.createElement("i");
      icon.className = "bi bi-check2-circle";
      var span = document.createElement("span");
      span.textContent = line;
      li.appendChild(icon);
      li.appendChild(span);
      ul.appendChild(li);
    });

    // Cập nhật khối "Tour liên quan" cho khớp tour đang xem
    var others = Object.keys(TOUR_DETAILS).filter(function (k) {
      return k !== slug;
    }).slice(0, 3);
    var otherWrap = document.getElementById("tourOthers");
    if (otherWrap) {
      otherWrap.innerHTML = "";
      others.forEach(function (k) {
        var t = TOUR_DETAILS[k];
        var col = document.createElement("div");
        col.className = "col-md-4";
        col.innerHTML =
          '<article class="card-mt h-100">' +
          '<div class="thumb-wrap"><a href="tour-detail.html?tour=' + k + '">' +
          '<img src="assets/img/' + t.img + '.jpg" alt="' + t.alt + '" loading="lazy" width="640" height="480"></a></div>' +
          '<div class="card-body"><h3 class="card-title h6"><a href="tour-detail.html?tour=' + k + '">' + t.name + "</a></h3>" +
          '<div class="d-flex justify-content-between align-items-center"><span class="price-text">' + vnd(t.price) +
          '</span><span class="small text-muted"><i class="bi bi-clock"></i> ' + t.duration + "</span></div></div></article>";
        otherWrap.appendChild(col);
      });
    }
  }

  var adultsInput = document.getElementById("tdAdults");
  var childrenInput = document.getElementById("tdChildren");
  var dateInput = document.getElementById("tdDate");
  var totalEl = document.getElementById("tdTotal");

  function clampInt(input, min, max, fallback) {
    var v = parseInt(input.value, 10);
    if (isNaN(v)) v = fallback;
    if (v < min) v = min;
    if (v > max) v = max;
    input.value = String(v);
    return v;
  }

  function updateTotal() {
    var adults = clampInt(adultsInput, 1, 15, 1);
    var children = clampInt(childrenInput, 0, 10, 0);
    var total = adults * tour.price + children * tour.price * 0.5;
    totalEl.textContent = vnd(total);
    return total;
  }

  adultsInput.addEventListener("input", updateTotal);
  childrenInput.addEventListener("input", updateTotal);
  updateTotal();

  // Tab nội dung tour
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tour-tab]"));
  tabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabs.forEach(function (b) {
        b.classList.remove("btn-primary", "active");
        b.classList.add("btn-outline-primary");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.remove("btn-outline-primary");
      btn.classList.add("btn-primary", "active");
      btn.setAttribute("aria-selected", "true");
      ["itinerary", "includes", "note"].forEach(function (key) {
        var panel = document.getElementById("tour-tab-" + key);
        if (panel) panel.classList.toggle("show", key === btn.dataset.tourTab);
      });
    });
  });

  document.getElementById("tdBook").addEventListener("click", function () {
    updateTotal();
    var params = new URLSearchParams({
      tour: slug,
      adults: adultsInput.value,
      children: childrenInput.value,
      date: dateInput.value
    });
    window.location.href = "booking.html?" + params.toString();
  });

  renderTour();
})();
