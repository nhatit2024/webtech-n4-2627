/* Trang chi tiết điểm đến, chi tiết tin tức và thư viện ảnh */
(function () {
  "use strict";

  function vnd(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function qs(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  // =====================================================================
  // 1. detail.html — nạp nội dung theo ?id=
  // =====================================================================
  var DEST_DETAILS = {
    "vinh-trang": {
      name: "Chùa Vĩnh Tràng", cat: "tam-linh", catLabel: "Tâm linh", rating: 4.8,
      img: "vinh-trang-main", alt: "Chùa Vĩnh Tràng nhìn từ sân chùa",
      excerpt: "Ngôi cổ tự hơn 170 năm tuổi với kiến trúc giao thoa Việt – Khmer – Hoa – Pháp, điểm đến tâm linh nổi tiếng nhất Mỹ Tho.",
      body: "Chùa Vĩnh Tràng tọa lạc ở phía tây thành phố Mỹ Tho, được xây dựng từ giữa thế kỷ 19 và trải qua nhiều lần trùng tu. Kiến trúc chùa kết hợp hài hòa giữa lối kiến trúc Việt Nam truyền thống với những nét Khmer, Hoa và Pháp: mái ngói nhiều tầng, hoa văn gốm sứ tinh xảo, khuôn viên rợp bóng cây xanh. Chánh điện thờ tượng Phật A Di Đà lớn cùng nhiều pho tượng gỗ quý; phía sau là vườn tháp và hồ sen thanh tịnh.",
      exp: ["Dâng hương, chiêm ngưỡng tượng Phật A Di Đà và các pho tượng gỗ quý.",
        "Dạo khuôn viên cây xanh, hồ sen và vườn tháp phía sau chùa.",
        "Chụp ảnh cổng tam quan nhiều tầng mang cảm hứng kiến trúc Á Đông.",
        "Kết hợp tham quan Thánh thất Cao Đài và phố bờ kè trong cùng buổi."],
      tips: "Chùa mở cửa miễn phí từ 6 giờ đến 18 giờ hằng ngày. Du khách nên ăn mặc lịch sự, giữ trật tự, không chụp ảnh ở khu vực có biển cấm và đặt hộp công đức tùy tâm.",
      address: "Đường Nguyễn Trung Trực, TP. Mỹ Tho", hours: "06:00 – 18:00", time: "1 – 1,5 giờ", cost: 0,
      gallery: ["vinh-trang-main", "vinh-trang-2", "vinh-trang-gate", "vinh-trang-kientruc"]
    },
    "thoi-son": {
      name: "Cù lao Thới Sơn", cat: "cu-lao", catLabel: "Cù lao", rating: 4.7,
      img: "thoi-son-canal", alt: "Rạch nhỏ ở cù lao Thới Sơn, Mỹ Tho",
      excerpt: "Cồn Rồng giữa sông Tiền với vườn trái cây, mật ong, kẹo dừa và những câu đờn ca tài tử bên rạch nhỏ.",
      body: "Cù lao Thới Sơn (còn gọi là cồn Rồng) nằm giữa sông Tiền, cách trung tâm Mỹ Tho vài phút đi thuyền. Nơi đây nổi tiếng với những vườn nhãn, chôm chôm, bưởi sai trĩu quả, nghề nuôi ong lấy mật, làng kẹo dừa và những con rạch nhỏ chỉ vừa một chiếc xuồng ba lá lách qua. Người dân hiếu khách thường mời du khách trà mật ong, trái cây theo mùa và biểu diễn đờn ca tài tử — loại hình nghệ thuật truyền thống của Nam Bộ.",
      exp: ["Lên thuyền dọc sông Tiền ngắm cù lao từ xa và nghe hướng dẫn viên kể chuyện sông nước.",
        "Ghé vườn nhãn, thưởng trà mật ong và nghe đờn ca tài tử.",
        "Chen qua rạch nhỏ bằng xuồng ba lá dưới tán dừa nước.",
        "Đạp xe vòng quanh cù lao, ghé lò kẹo dừa và dùng bữa trưa miền Tây."],
      tips: "Nên đi vào buổi sáng để tránh nắng gắt. Mang nón, kem chống nắng và áo dài tay; trẻ nhỏ cần mặc áo phao khi lên thuyền, xuồng.",
      address: "Xã đảo Thới Sơn, TP. Mỹ Tho", hours: "07:00 – 17:30", time: "Nửa ngày", cost: 120000,
      gallery: ["thoi-son-canal", "canal-2", "ben-tau", "song-bao-dinh"]
    },
    "bo-ke": {
      name: "Phố đi bộ Bờ kè sông Bảo Định", cat: "van-hoa", catLabel: "Văn hóa", rating: 4.5,
      img: "bo-ke-bao-dinh", alt: "Công viên bờ kè sông Bảo Định, Mỹ Tho",
      excerpt: "Công viên ven sông Bảo Định với hàng cây rợp mát, nơi người dân và du khách dạo mát, ngắm cầu Nguyễn Trãi lên đèn.",
      body: "Công viên bờ kè sông Bảo Định là điểm hẹn quen thuộc của người dân Mỹ Tho mỗi buổi chiều. Tuyến phố đi bộ ven sông có hàng cây xanh mát, ghế đá, sân chơi cho trẻ em và những quán cà phê nhỏ nhìn ra mặt nước. Khi thành phố lên đèn, cầu Nguyễn Trãi và mặt sông Bảo Định trở thành phông nền lung linh cho những bức ảnh dạo phố.",
      exp: ["Dạo bộ ven sông Bảo Định lúc chiều muộn, ngắm hoàng hôn buông xuống.",
        "Chụp ảnh cầu Nguyễn Trãi và cầu Quay khi lên đèn.",
        "Nhâm nhi cà phê hoặc nước mía tại các quán ven đường.",
        "Tham gia các hoạt động cộng đồng, nhảy dân vũ buổi tối nếu có."],
      tips: "Bờ kè mở cửa cả ngày và đông nhất từ 17 giờ đến 22 giờ. Nên giữ gìn vệ sinh chung, không xả rác xuống sông và cẩn thận khi đi cùng trẻ nhỏ ở khu vực sát mép nước.",
      address: "Ven sông Bảo Định, TP. Mỹ Tho", hours: "Mở cả ngày, đông nhất 17:00 – 22:00", time: "1 – 2 giờ", cost: 0,
      gallery: ["bo-ke-bao-dinh", "bo-ke-dem-sao", "bo-ke-hoang-sa", "cau-hung-vuong"]
    },
    "cho-dem": {
      name: "Chợ đêm Mỹ Tho", cat: "am-thuc", catLabel: "Ẩm thực", rating: 4.4,
      img: "cho-dem", alt: "Chợ đêm ăn uống ở Phường 1, Mỹ Tho",
      excerpt: "Thiên đường ăn vặt về đêm: hải sản nướng, bánh tráng, trái cây và đủ món ăn đường phố miền Tây.",
      body: "Khi màn đêm buông xuống, khu chợ đêm ở Phường 1 trở nên nhộn nhịp với hàng chục gian hàng ăn uống. Du khách có thể thử hải sản nướng, sườn nướng, bánh tráng nướng, ốc các loại, bánh xèo miền Tây và tráng miệng bằng trái cây theo mùa. Không khí chợ đêm hòa cùng mùi thơm của đồ nướng và tiếng cười nói tạo nên nét sinh hoạt đặc trưng của thành phố.",
      exp: ["Thưởng thức hải sản nướng, bánh tráng nướng và sườn nướng tại các gian hàng.",
        "Thử trái cây theo mùa và các loại nước mát miền Tây.",
        "Dạo khu chợ để mua quà lưu niệm, đặc sản mang về.",
        "Kết hợp đi bộ ra phố bờ kè sông Bảo Định gần đó."],
      tips: "Chợ đêm hoạt động từ khoảng 18 giờ đến 23 giờ. Nên mang tiền mặt mệnh giá nhỏ, hỏi giá trước khi mua và chọn quán đông khách để đảm bảo vệ sinh.",
      address: "Phường 1, TP. Mỹ Tho", hours: "18:00 – 23:00", time: "1 – 2 giờ", cost: 50000,
      gallery: ["cho-dem", "cho-my-tho", "bo-ke-dem-sao", "cau-quay"]
    },
    "ben-tau": {
      name: "Bến tàu du lịch Mỹ Tho", cat: "cu-lao", catLabel: "Cù lao", rating: 4.3,
      img: "ben-tau", alt: "Bến tàu du lịch Mỹ Tho",
      excerpt: "Điểm khởi hành của thuyền khám phá các cù lao trên sông Tiền, nơi nhịp du lịch miền Tây bắt đầu từ sáng sớm.",
      body: "Bến tàu du lịch Mỹ Tho nằm ven sông Tiền, là nơi tập trung các thuyền khách đi cù lao Thới Sơn và các cồn khác. Mỗi buổi sáng, bến tàu tấp nập du khách, thuyền gỗ nối đuôi nhau rời bến. Từ đây, hành trình khám phá miền sông nước bắt đầu bằng tiếng máy thuyền và gió mát thổi dọc mặt sông.",
      exp: ["Lên thuyền khám phá cù lao Thới Sơn và các cồn trên sông Tiền.",
        "Ngắm nhịp sống buổi sớm của người dân ven sông.",
        "Chụp ảnh toàn cảnh sông Tiền từ trên thuyền.",
        "Mua vé và chọn tuyến tour phù hợp ngay tại bến."],
      tips: "Nên có mặt tại bến trước giờ khởi hành 15 – 20 phút. Chọn thuyền có áo phao đầy đủ, nghe hướng dẫn an toàn và không đứng ở mũi thuyền khi thuyền đang chạy.",
      address: "Ven sông Tiền, TP. Mỹ Tho", hours: "07:00 – 17:00", time: "30 phút", cost: 0,
      gallery: ["ben-tau", "ben-pha-tan-long", "song-bao-dinh", "canal-2"]
    },
    "cau-quay": {
      name: "Cầu Quay Mỹ Tho", cat: "van-hoa", catLabel: "Văn hóa", rating: 4.4,
      img: "cau-quay", alt: "Cầu Quay Mỹ Tho bắc qua sông Bảo Định",
      excerpt: "Cây cầu xoay lịch sử bắc qua sông Bảo Định, chứng nhân của một thời Mỹ Tho thương cảng sầm uất.",
      body: "Cầu Quay bắc qua sông Bảo Định là một trong những dấu ấn lịch sử của Mỹ Tho. Trước đây cầu có cơ cấu xoay để tàu thuyền qua lại, phục vụ giao thông đường thủy trên tuyến sông Bảo Định. Ngày nay, cây cầu là điểm dừng chân thú vị cho du khách tìm hiểu lịch sử đô thị bên sông, đồng thời nối liền hai bờ với phố đi bộ và công viên ven sông.",
      exp: ["Tìm hiểu câu chuyện lịch sử về cây cầu xoay hơn trăm tuổi.",
        "Chụp ảnh cầu về đêm khi đèn điện phản chiếu xuống mặt sông.",
        "Kết hợp dạo công viên bờ kè sông Bảo Định.",
        "Ngắm dòng tàu thuyền qua lại trên sông Bảo Định."],
      tips: "Nên ghé cầu Quay vào chiều tối để ngắm cảnh lên đèn. Khi chụp ảnh trên cầu cần chú ý quan sát xe cộ qua lại và không đứng lấn ra lòng đường.",
      address: "Sông Bảo Định, TP. Mỹ Tho", hours: "Cả ngày", time: "20 – 30 phút", cost: 0,
      gallery: ["cau-quay", "bo-ke-bao-dinh", "cau-hung-vuong", "song-bao-dinh"]
    },
    "cao-dai": {
      name: "Thánh thất Cao Đài Mỹ Tho", cat: "tam-linh", catLabel: "Tâm linh", rating: 4.2,
      img: "cao-dai", alt: "Thánh thất Cao Đài tại Mỹ Tho",
      excerpt: "Ngôi thánh thất rực rỡ sắc màu, kiến trúc độc đáo của đạo Cao Đài giữa lòng thành phố.",
      body: "Thánh thất Cao Đài Mỹ Tho mang kiến trúc đặc trưng của đạo Cao Đài với màu sắc rực rỡ, mái cong và những họa tiết trang trí tinh xảo. Không gian bên trong trang nghiêm, bài trí theo nghi thức tôn giáo. Đây là điểm đến phù hợp cho du khách muốn tìm hiểu đời sống tâm linh đa dạng của người dân Nam Bộ.",
      exp: ["Chiêm ngưỡng kiến trúc và màu sắc đặc trưng của thánh thất.",
        "Tìm hiểu về nghi thức, giáo lý của đạo Cao Đài qua lời giới thiệu.",
        "Tham quan khuôn viên và thưởng thức không gian yên tĩnh.",
        "Kết hợp hành trình tâm linh cùng Chùa Vĩnh Tràng."],
      tips: "Không tham quan trong giờ hành lễ, giữ yên lặng và ăn mặc lịch sự khi bước vào thánh thất. Nên hỏi người trông coi nếu muốn chụp ảnh bên trong.",
      address: "TP. Mỹ Tho", hours: "06:00 – 18:00", time: "45 phút", cost: 0,
      gallery: ["cao-dai", "vinh-trang-main", "thu-khoa-huan", "cho-my-tho"]
    },
    "cho-my-tho": {
      name: "Chợ Mỹ Tho", cat: "am-thuc", catLabel: "Ẩm thực", rating: 4.3,
      img: "cho-my-tho", alt: "Chợ Mỹ Tho trên đường Lê Văn Duyệt",
      excerpt: "Khu chợ truyền thống lâu đời, nơi ngày mới bắt đầu bằng tô hủ tiếu Mỹ Tho nóng hổi và ly cà phê sữa đá.",
      body: "Chợ Mỹ Tho là khu chợ truyền thống lâu đời ở trung tâm thành phố, nhộn nhịp từ tờ mờ sáng. Đây là nơi bạn có thể thưởng thức tô hủ tiếu Mỹ Tho chính gốc với nước dùng trong, sợi bánh dai và thịt heo, tôm, trứng; sau đó ghé các sạp hàng mua trái cây, đặc sản miền Tây như kẹo dừa, bánh phồng, mật ong.",
      exp: ["Ăn sáng bằng tô hủ tiếu Mỹ Tho nóng hổi ở hàng quán trong chợ.",
        "Mua trái cây tươi và đặc sản miền Tây về làm quà.",
        "Quan sát nhịp buôn bán sớm của tiểu thương địa phương.",
        "Uống ly cà phê sữa đá bên góc chợ."],
      tips: "Chợ đông nhất từ 5 giờ đến 8 giờ sáng. Nên đi sớm để chọn món ngon, mang tiền mặt nhỏ và giữ đồ đạc cẩn thận ở nơi đông người.",
      address: "Đường Lê Văn Duyệt, TP. Mỹ Tho", hours: "05:00 – 18:00", time: "1 giờ", cost: 30000,
      gallery: ["cho-my-tho", "cho-dem", "cau-quay", "bo-ke-bao-dinh"]
    }
  };

  var detailHero = document.getElementById("detailHero");
  if (detailHero) {
    var detailGallery = document.getElementById("detailGallery");
    var detailModalEl = document.getElementById("imgModal");
    var detailModal = detailModalEl && window.bootstrap ? new bootstrap.Modal(detailModalEl) : null;

    function renderDetail(slug) {
      var d = DEST_DETAILS[slug] || DEST_DETAILS["vinh-trang"];
      detailHero.src = "assets/img/" + d.img + ".jpg";
      detailHero.alt = d.alt;
      document.getElementById("detailCat").textContent = d.catLabel;
      document.getElementById("detailRating").textContent = d.rating;
      document.getElementById("detailTitle").textContent = d.name;
      document.getElementById("detailExcerpt").textContent = d.excerpt;
      document.getElementById("detailIntro").textContent = d.excerpt;
      document.getElementById("detailBody").textContent = d.body;
      document.getElementById("detailTips").textContent = d.tips;
      document.getElementById("detailAddress").textContent = d.address;
      document.getElementById("detailHours").textContent = d.hours;
      document.getElementById("detailTime").textContent = d.time;
      document.getElementById("detailCost").textContent = d.cost === 0 ? "Miễn phí" : "Từ " + vnd(d.cost);
      document.title = d.name + " | Khám phá Mỹ Tho";

      var exp = document.getElementById("detailExperience");
      exp.innerHTML = "";
      d.exp.forEach(function (line) {
        var li = document.createElement("li");
        var icon = document.createElement("i");
        icon.className = "bi bi-check2-circle";
        var span = document.createElement("span");
        span.textContent = line;
        li.appendChild(icon);
        li.appendChild(span);
        exp.appendChild(li);
      });

      if (detailGallery) {
        detailGallery.innerHTML = "";
        d.gallery.forEach(function (slugImg, i) {
          var col = document.createElement("div");
          col.className = "col-6 col-md-3";
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "gallery-item thumb-btn";
          btn.dataset.img = "assets/img/" + slugImg + ".jpg";
          btn.dataset.caption = d.name + " — ảnh " + (i + 1);
          var img = document.createElement("img");
          img.src = "assets/img/" + slugImg + ".jpg";
          img.alt = d.name + " — ảnh " + (i + 1);
          img.loading = "lazy";
          btn.appendChild(img);
          col.appendChild(btn);
          detailGallery.appendChild(col);
        });
      }
    }

    renderDetail(qs("id") || "vinh-trang");

    // Tab nội dung
    var tabButtons = document.querySelectorAll("[data-tab]");
    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabButtons.forEach(function (b) {
          b.classList.remove("btn-primary", "active");
          b.classList.add("btn-outline-primary");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.remove("btn-outline-primary");
        btn.classList.add("btn-primary", "active");
        btn.setAttribute("aria-selected", "true");
        document.querySelectorAll(".tab-panel").forEach(function (p) {
          if (p.id.indexOf("tab-") === 0) p.classList.remove("show");
        });
        var panel = document.getElementById("tab-" + btn.dataset.tab);
        if (panel) panel.classList.add("show");
      });
    });

    // Modal ảnh (uỷ quyền sự kiện cho cả ảnh tĩnh lẫn ảnh vừa render)
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest(".thumb-btn");
      if (!trigger || !detailModal) return;
      document.getElementById("modalImg").src = trigger.dataset.img;
      document.getElementById("modalImg").alt = trigger.dataset.caption || "Hình ảnh";
      document.getElementById("imgModalLabel").textContent = trigger.dataset.caption || "Hình ảnh";
      detailModal.show();
    });
  }

  // =====================================================================
  // 2. news-detail.html — nạp bài viết theo ?slug=
  // =====================================================================
  var NEWS_DETAILS = {
    "my-tho-1-ngay": {
      title: "Kinh nghiệm du lịch Mỹ Tho 1 ngày từ TP.HCM", cat: "Kinh nghiệm", date: "12/11/2026", read: "5 phút",
      img: "hero-binh-minh", alt: "Bình minh trên sông Tiền, thành phố Mỹ Tho",
      body: [
        "Từ TP.HCM, bạn có thể đi xe khách hoặc xe máy theo Quốc lộ 1A hoặc cao tốc Trung Lương để đến Mỹ Tho chỉ trong khoảng 1,5 – 2 giờ. Nếu đi xe khách, bến xe Mỹ Tho nằm ngay trung tâm, thuận tiện cho việc di chuyển tiếp.",
        "Lịch trình gợi ý: 6 giờ sáng khởi hành, 8 giờ có mặt tại bến tàu du lịch Mỹ Tho để lên thuyền ra cù lao Thới Sơn. Buổi trưa dùng đặc sản miền Tây, chiều ghé Chùa Vĩnh Tràng và phố đi bộ bờ kè sông Bảo Định, tối khám phá chợ đêm trước khi trở về.",
        "Chi phí cho một ngày đi về khoảng 500.000 – 800.000 đồng mỗi người, tùy phương tiện và món ăn bạn chọn. Nên mang theo nón, áo chống nắng, nước uống và một chút tiền mặt để mua đặc sản."
      ],
      quote: "Miền Tây đẹp nhất không phải ở điểm đến, mà ở nhịp sống chậm rãi trên những con sông."
    },
    "mon-ngon-my-tho": {
      title: "5 món ngon phải thử khi đến Mỹ Tho", cat: "Ẩm thực", date: "28/10/2026", read: "4 phút",
      img: "cho-dem", alt: "Chợ đêm ăn uống ở Phường 1, Mỹ Tho",
      body: [
        "Hủ tiếu Mỹ Tho là món đầu tiên bất cứ du khách nào cũng nên thử: nước dùng trong ninh từ xương ống, sợi bánh làm từ gạo dai mềm, ăn kèm thịt heo, tôm, trứng cút, hẹ và giá. Quán ngon tập trung nhiều quanh khu vực chợ Mỹ Tho và các tuyến phố trung tâm, mở cửa từ sáng sớm.",
        "Buổi tối, chợ đêm ở Phường 1 là nơi hội tụ đủ món: bánh tráng nướng giòn rụm, sườn nướng than hồng, ốc hấp sả, bánh xèo miền Tây và trái cây theo mùa. Mỗi món đều có giá phải chăng, phù hợp để cả nhóm cùng thử.",
        "Nếu có dịp ghé cù lao Thới Sơn, đừng bỏ qua kẹo dừa làm tại lò và trà mật ong thơm dịu. Tráng miệng bằng trái cây vườn như nhãn, chôm chôm, bưởi sẽ là cái kết ngọt ngào cho hành trình ẩm thực."
      ],
      quote: "Một tô hủ tiếu nóng buổi sáng đủ để nhớ Mỹ Tho cả năm."
    },
    "chua-vinh-trang-kien-truc": {
      title: "Chùa Vĩnh Tràng – ngôi cổ tự giao thoa kiến trúc Đông Tây", cat: "Điểm đến", date: "15/10/2026", read: "5 phút",
      img: "vinh-trang-main", alt: "Chùa Vĩnh Tràng nhìn từ sân chùa",
      body: [
        "Được xây dựng từ giữa thế kỷ 19, Chùa Vĩnh Tràng là ngôi cổ tự nổi tiếng nhất Mỹ Tho và là điểm nhấn tâm linh của cả vùng. Trải qua hơn 170 năm và nhiều lần trùng tu, chùa vẫn giữ được nét cổ kính hòa cùng vẻ trang nghiêm, rực rỡ.",
        "Kiến trúc chùa pha trộn giữa truyền thống Việt Nam và những ảnh hưởng từ Khmer, Hoa, Pháp: mái ngói nhiều tầng, hoa văn gốm sứ tinh xảo, cổng tam quan đồ sộ. Chánh điện có tượng Phật A Di Đà lớn cùng nhiều pho tượng gỗ quý; phía sau là vườn tháp và hồ sen mang lại cảm giác thanh tịnh.",
        "Chùa mở cửa miễn phí hằng ngày từ 6 giờ đến 18 giờ. Du khách nên ăn mặc lịch sự, giữ trật tự và tôn trọng các biển chỉ dẫn trong khuôn viên chùa."
      ],
      quote: "Giữa lòng thành phố nhộn nhịp, Vĩnh Tràng vẫn giữ một khoảng lặng rất riêng."
    },
    "thoi-son-mua-trai-cay": {
      title: "Cù lao Thới Sơn mùa trái cây chín rộ", cat: "Điểm đến", date: "02/10/2026", read: "3 phút",
      img: "thoi-son-canal", alt: "Rạch nhỏ ở cù lao Thới Sơn, Mỹ Tho",
      body: [
        "Tháng 9 đến tháng 11 là thời điểm các vườn nhãn, chôm chôm trên cù lao Thới Sơn vào vụ. Những chuyến thuyền từ bến tàu Mỹ Tho đưa du khách len qua rạch nhỏ, dừng chân tại các vườn trái cây để tự tay hái và thưởng thức trái chín tại vườn.",
        "Cù lao Thới Sơn còn nổi tiếng với nghề nuôi ong lấy mật và làng kẹo dừa truyền thống. Ghé thăm một lò kẹo, bạn sẽ được xem quy trình nấu kẹo dừa thủ công và thưởng thức những viên kẹo nóng hổi vừa ra khuôn.",
        "Nên đi vào buổi sáng để tránh nắng và có thời gian đạp xe vòng quanh cù lao. Nhớ mang nón, kem chống nắng và áo dài tay."
      ],
      quote: "Mùa trái cây cù lao là lúc miền Tây đẹp nhất trong năm."
    },
    "bo-ke-mua-huong": {
      title: "Bờ kè sông Bảo Định – chốn hẹn chiều của người Mỹ Tho", cat: "Điểm đến", date: "20/09/2026", read: "4 phút",
      img: "bo-ke-bao-dinh", alt: "Công viên bờ kè sông Bảo Định, Mỹ Tho",
      body: [
        "Từ 17 giờ, công viên ven sông Bảo Định bắt đầu đông vui với người dạo mát, tập thể dục và du khách chụp ảnh lúc lên đèn. Hàng cây xanh, ghế đá và những quán nước nhỏ ven đường tạo nên không gian thư giãn giữa trung tâm thành phố.",
        "Tuyến phố đi bộ nối liền khu vực cầu Nguyễn Trãi và cầu Quay — cây cầu xoay lịch sử của Mỹ Tho. Buổi tối, đèn điện phản chiếu xuống mặt sông tạo thành khung cảnh rất đẹp để chụp ảnh.",
        "Đây cũng là điểm khởi hành hợp lý cho tour Mỹ Tho về đêm: dạo bờ kè, nghe kể chuyện về cầu Quay rồi ghé chợ đêm gần đó."
      ],
      quote: "Chiều Mỹ Tho dịu nhất là lúc gió thổi từ sông Bảo Định vào bờ."
    },
    "di-chuyen-my-tho": {
      title: "Đi Mỹ Tho bằng phương tiện gì cho tiết kiệm?", cat: "Kinh nghiệm", date: "08/09/2026", read: "4 phút",
      img: "cau-rach-mieu", alt: "Cầu Rạch Miễu nối Mỹ Tho với Bến Tre",
      body: [
        "Xe khách là lựa chọn phổ biến nhất: từ bến xe Miền Tây có nhiều tuyến đi Mỹ Tho với tần suất dày, giá vé tham khảo 100.000 – 140.000 đồng/lượt. Thời gian di chuyển khoảng 1,5 – 2 giờ.",
        "Với nhóm bạn hoặc gia đình, xe máy hoặc ô tô riêng theo cao tốc Trung Lương rồi Quốc lộ 60 là phương án linh hoạt, có thể chủ động dừng chân ngắm cảnh. Cung đường khoảng 70 km từ trung tâm TP.HCM.",
        "Nếu muốn kết hợp thêm Bến Tre, bạn có thể đi xe qua cầu Rạch Miễu hoặc chọn tour Mỹ Tho – Bến Tre trong ngày để không phải lo việc tìm đường."
      ],
      quote: "Đường đến Mỹ Tho dễ đi đến mức chỉ cần một buổi sáng là chạm mặt sông Tiền."
    }
  };

  var newsBody = document.getElementById("newsBody");
  if (newsBody) {
    function renderNews(slug) {
      var n = NEWS_DETAILS[slug] || NEWS_DETAILS["my-tho-1-ngay"];
      document.getElementById("newsHero").src = "assets/img/" + n.img + ".jpg";
      document.getElementById("newsHero").alt = n.alt;
      document.getElementById("newsCat").textContent = n.cat;
      document.getElementById("newsDate").textContent = n.date;
      document.getElementById("newsRead").textContent = n.read;
      document.getElementById("newsTitle").textContent = n.title;
      document.title = n.title + " | Khám phá Mỹ Tho";
      newsBody.innerHTML = "";
      n.body.forEach(function (p) {
        var el = document.createElement("p");
        el.textContent = p;
        newsBody.appendChild(el);
      });
      document.getElementById("newsQuote").innerHTML = "";
      if (n.quote) {
        var q = document.createElement("p");
        q.className = "fst-italic mb-0";
        q.style.fontFamily = "Lora, Georgia, serif";
        q.textContent = "“" + n.quote + "”";
        document.getElementById("newsQuote").appendChild(q);
      } else {
        document.getElementById("newsQuote").classList.add("d-none");
      }
      // Danh sách bài khác: bỏ bài hiện tại
      var more = document.getElementById("newsMore");
      if (more) {
        more.innerHTML = "";
        Object.keys(NEWS_DETAILS).forEach(function (key) {
          if (key === (slug in NEWS_DETAILS ? slug : "my-tho-1-ngay")) return;
          var a = document.createElement("a");
          a.className = "d-block mb-3";
          a.href = "news-detail.html?slug=" + key;
          a.textContent = NEWS_DETAILS[key].title;
          more.appendChild(a);
        });
      }
    }
    renderNews(qs("slug") || "my-tho-1-ngay");
  }

  // =====================================================================
  // 3. gallery.html — lọc theo chủ đề + lightbox
  // =====================================================================
  var galleryGrid = document.getElementById("galleryGrid");
  if (galleryGrid) {
    var galItems = Array.prototype.slice.call(galleryGrid.querySelectorAll(".gal-item"));
    var galButtons = Array.prototype.slice.call(document.querySelectorAll(".gal-filter"));
    var lightboxEl = document.getElementById("lightbox");
    var lightbox = lightboxEl && window.bootstrap ? new bootstrap.Modal(lightboxEl) : null;

    galButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        galButtons.forEach(function (b) {
          b.classList.remove("btn-primary");
          b.classList.add("btn-outline-primary");
        });
        btn.classList.remove("btn-outline-primary");
        btn.classList.add("btn-primary");
        var filter = btn.dataset.filter;
        galItems.forEach(function (item) {
          item.classList.toggle("d-none", !!filter && item.dataset.cat !== filter);
        });
      });
    });

    galleryGrid.addEventListener("click", function (e) {
      var trigger = e.target.closest(".gallery-item");
      if (!trigger || !lightbox) return;
      document.getElementById("lightboxImg").src = trigger.dataset.img;
      document.getElementById("lightboxImg").alt = trigger.dataset.caption || "Hình ảnh Mỹ Tho";
      document.getElementById("lightboxLabel").textContent = trigger.dataset.caption || "Hình ảnh";
      document.getElementById("lightboxCap").textContent = trigger.dataset.caption || "";
      lightbox.show();
    });
  }
})();
