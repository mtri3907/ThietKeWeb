// Các phần tử cần sử dụng
const nutMenu = document.getElementById("nutMenu");
const menuChinh = document.getElementById("menuChinh");
const cacLienKetMenu = document.querySelectorAll(".menuChinh a");
const cacNutLoc = document.querySelectorAll(".nutLoc");
const cacDuAn = document.querySelectorAll(".theDuAn");
const cacNutChiTiet = document.querySelectorAll(".nutChiTiet");
const lopPhu = document.getElementById("lopPhu");
const nutDong = document.getElementById("nutDong");
const nutDauTrang = document.getElementById("nutDauTrang");
const bieuMau = document.getElementById("bieuMauLienHe");

// 1. Mở và đóng menu trên điện thoại
nutMenu.addEventListener("click", function () {
    menuChinh.classList.toggle("dangMo");

    const menuDangMo = menuChinh.classList.contains("dangMo");
    nutMenu.setAttribute("aria-expanded", menuDangMo);
    nutMenu.setAttribute("aria-label", menuDangMo ? "Đóng menu" : "Mở menu");
});

cacLienKetMenu.forEach(function (lienKet) {
    lienKet.addEventListener("click", function () {
        menuChinh.classList.remove("dangMo");
        nutMenu.setAttribute("aria-expanded", "false");
        nutMenu.setAttribute("aria-label", "Mở menu");
    });
});

// 2. Lọc dự án theo nhóm
cacNutLoc.forEach(function (nut) {
    nut.addEventListener("click", function () {
        const loaiDuAn = nut.dataset.loai;

        cacNutLoc.forEach(function (nutLoc) {
            nutLoc.classList.remove("dangChon");
        });
        nut.classList.add("dangChon");

        cacDuAn.forEach(function (duAn) {
            if (loaiDuAn === "tatCa" || duAn.dataset.nhom === loaiDuAn) {
                duAn.classList.remove("anDuAn");
            } else {
                duAn.classList.add("anDuAn");
            }
        });
    });
});

// Nội dung chi tiết của từng dự án
const noiDungDuAn = {
    duAnMot: {
        tieuDe: "Website giới thiệu sản phẩm",
        moTa: "Mục tiêu: xây dựng một website giới thiệu và trình bày danh sách sản phẩm. Người xem có thể quan sát thông tin sản phẩm qua các khu vực được sắp xếp rõ ràng.",
        chucNang: "Chức năng chính: hiển thị danh sách sản phẩm, bố cục tương thích với nhiều kích thước màn hình và các hiệu ứng tương tác cơ bản.",
        dongGop: "Vai trò: thiết kế cấu trúc HTML, định dạng giao diện bằng CSS và bổ sung tương tác bằng JavaScript.",
        ketQua: "Kết quả: hoàn thành giao diện website ở mức bài tập học phần."
    },
    duAnHai: {
        tieuDe: "Ứng dụng quản lý thư viện",
        moTa: "Mục tiêu: mô phỏng chương trình quản lý thông tin tài liệu và người dùng trong thư viện.",
        chucNang: "Chức năng chính: tổ chức các lớp đối tượng, lưu trữ thông tin và thể hiện mối quan hệ giữa các lớp.",
        dongGop: "Vai trò: phân tích yêu cầu và xây dựng một phần chương trình bằng Java theo hướng đối tượng.",
        ketQua: "Kết quả: thực hành kiến thức lớp, đối tượng, kế thừa và đóng gói."
    },
    duAnBa: {
        tieuDe: "Giao diện trang cá nhân",
        moTa: "Mục tiêu: thiết kế một trang portfolio để giới thiệu thông tin, kỹ năng và sản phẩm đã thực hiện.",
        chucNang: "Chức năng chính: điều hướng giữa các phần, lọc dự án và hiển thị nội dung chi tiết.",
        dongGop: "Vai trò: xây dựng bố cục giao diện, lựa chọn màu sắc và sắp xếp nội dung.",
        ketQua: "Kết quả: tạo bản giao diện mẫu có thể tiếp tục hoàn thiện."
    }
};

// 3. Mở hộp thoại chi tiết dự án
cacNutChiTiet.forEach(function (nut) {
    nut.addEventListener("click", function () {
        const maDuAn = nut.dataset.duAn;
        const duAn = noiDungDuAn[maDuAn];

        document.getElementById("tieuDeHopThoai").textContent = duAn.tieuDe;
        document.getElementById("noiDungHopThoai").innerHTML = `
            <p>${duAn.moTa}</p>
            <p>${duAn.chucNang}</p>
            <p>${duAn.dongGop}</p>
            <p>${duAn.ketQua}</p>
        `;

        lopPhu.classList.add("dangMo");
        lopPhu.setAttribute("aria-hidden", "false");
        nutDong.focus();
    });
});

// Hàm đóng hộp thoại
function dongHopThoai() {
    lopPhu.classList.remove("dangMo");
    lopPhu.setAttribute("aria-hidden", "true");
}

nutDong.addEventListener("click", dongHopThoai);

lopPhu.addEventListener("click", function (suKien) {
    if (suKien.target === lopPhu) {
        dongHopThoai();
    }
});

// Đóng hộp thoại bằng phím Escape
document.addEventListener("keydown", function (suKien) {
    if (suKien.key === "Escape") {
        dongHopThoai();
        menuChinh.classList.remove("dangMo");
        nutMenu.setAttribute("aria-expanded", "false");
    }
});

// 4. Kiểm tra biểu mẫu liên hệ
bieuMau.addEventListener("submit", function (suKien) {
    suKien.preventDefault();

    const hoTen = document.getElementById("hoTen").value.trim();
    const email = document.getElementById("email").value.trim();
    const chuDe = document.getElementById("chuDe").value.trim();
    const noiDung = document.getElementById("noiDung").value.trim();

    const loiHoTen = document.getElementById("loiHoTen");
    const loiEmail = document.getElementById("loiEmail");
    const loiChuDe = document.getElementById("loiChuDe");
    const loiNoiDung = document.getElementById("loiNoiDung");
    const thongBaoGui = document.getElementById("thongBaoGui");

    loiHoTen.textContent = "";
    loiEmail.textContent = "";
    loiChuDe.textContent = "";
    loiNoiDung.textContent = "";
    thongBaoGui.textContent = "";

    let hopLe = true;
    const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (hoTen === "") {
        loiHoTen.textContent = "Vui lòng nhập họ và tên.";
        hopLe = false;
    }

    if (email === "") {
        loiEmail.textContent = "Vui lòng nhập email.";
        hopLe = false;
    } else if (!mauEmail.test(email)) {
        loiEmail.textContent = "Email chưa đúng định dạng.";
        hopLe = false;
    }

    if (chuDe.length < 5) {
        loiChuDe.textContent = "Chủ đề phải có ít nhất 5 ký tự.";
        hopLe = false;
    }

    if (noiDung.length < 20) {
        loiNoiDung.textContent = "Nội dung phải có ít nhất 20 ký tự.";
        hopLe = false;
    }

    if (hopLe) {
        thongBaoGui.textContent =
            "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
        bieuMau.reset();
    }
});

// 5. Nút về đầu trang
window.addEventListener("scroll", function () {
    if (window.scrollY > 350) {
        nutDauTrang.classList.add("hienNut");
    } else {
        nutDauTrang.classList.remove("hienNut");
    }
});

nutDauTrang.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 6. Chuyển giao diện sáng/tối và lưu lựa chọn
// Tạo nút giao diện bằng JavaScript để không làm rối phần HTML
const nutGiaoDien = document.createElement("button");
nutGiaoDien.type = "button";
nutGiaoDien.className = "nutGiaoDien";
nutGiaoDien.textContent = "🌙";
nutGiaoDien.setAttribute("aria-label", "Chuyển giao diện sáng tối");
menuChinh.appendChild(nutGiaoDien);

function capNhatNutGiaoDien() {
    nutGiaoDien.textContent = document.body.classList.contains("cheDoToi") ? "☀️" : "🌙";
}

if (localStorage.getItem("cheDoGiaoDien") === "toi") {
    document.body.classList.add("cheDoToi");
}
capNhatNutGiaoDien();

nutGiaoDien.addEventListener("click", function () {
    document.body.classList.toggle("cheDoToi");

    const dangDungCheDoToi = document.body.classList.contains("cheDoToi");
    localStorage.setItem("cheDoGiaoDien", dangDungCheDoToi ? "toi" : "sang");
    capNhatNutGiaoDien();
});

// 7. Tự động cập nhật năm ở chân trang
document.getElementById("namHienTai").textContent = new Date().getFullYear();
