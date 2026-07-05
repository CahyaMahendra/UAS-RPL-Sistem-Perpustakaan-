/*==========================================
  PERPUSTAKAAN DIGITAL
  Author : Cahya Mahendra
==========================================*/

/*==========================================
 TOAST NOTIFICATION
==========================================*/

function getToastContainer() {

    let container = document.getElementById("toastContainer");

    if (!container) {

        container = document.createElement("div");
        container.className = "toast-container";
        container.id = "toastContainer";
        document.body.appendChild(container);

    }

    return container;

}

const TOAST_ICON = {

    success: "fa-solid fa-circle-check",
    warning: "fa-solid fa-triangle-exclamation",
    danger: "fa-solid fa-circle-xmark",
    info: "fa-solid fa-circle-info"

};

const TOAST_TITLE = {

    success: "Berhasil",
    warning: "Perhatian",
    danger: "Gagal",
    info: "Informasi"

};

function showToast(message, type = "info", title = null) {

    const container = getToastContainer();

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;

    toast.innerHTML = `
        <i class="${TOAST_ICON[type] || TOAST_ICON.info} toast-icon"></i>
        <div class="toast-body">
            <div class="toast-title">${title || TOAST_TITLE[type] || TOAST_TITLE.info}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close"><i class="fa-solid fa-xmark"></i></button>
    `;

    container.appendChild(toast);

    requestAnimationFrame(function () {
        toast.classList.add("show");
    });

    function removeToast() {

        toast.classList.remove("show");
        toast.classList.add("hide");

        setTimeout(function () {
            toast.remove();
        }, 350);

    }

    const timer = setTimeout(removeToast, 3500);

    toast.querySelector(".toast-close").addEventListener("click", function () {
        clearTimeout(timer);
        removeToast();
    });

}

/*==========================================
 LOGIN
==========================================*/

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (username === "admin" && password === "12345") {

            localStorage.setItem("login", "true");

            showToast("Selamat datang kembali!", "success", "Login Berhasil");

            setTimeout(function () {
                window.location.href = "index.html";
            }, 900);

        } else {

            showToast("Username atau password yang kamu masukkan salah.", "danger", "Login Gagal");

        }

    });

}

/*==========================================
 CEK LOGIN
==========================================*/

if (window.location.pathname.includes("index") ||
    window.location.pathname.includes("detail") ||
    window.location.pathname.includes("history") ||
    window.location.pathname.includes("account")) {

    if (localStorage.getItem("login") !== "true") {

        window.location.href = "login.html";

    }

}

/*==========================================
 LOGOUT
==========================================*/

function logout() {

    if (confirm("Yakin ingin logout?")) {

        localStorage.removeItem("login");

        showToast("Kamu telah keluar dari akun.", "info", "Logout Berhasil");

        setTimeout(function () {
            window.location.href = "login.html";
        }, 700);

    }

}

/*==========================================
 SEARCH BUKU
==========================================*/

const searchInput = document.querySelector(".search-box input");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let keyword = this.value.toUpperCase();

        let card = document.querySelectorAll(".book-card");

        card.forEach(function (item) {

            let judul = item.querySelector("h3").innerText.toUpperCase();

            if (judul.indexOf(keyword) > -1) {

                item.style.display = "";

            } else {

                item.style.display = "none";

            }

        });

    });

}

/*==========================================
 FILTER KATEGORI
==========================================*/

const kategori = document.querySelector(".search-box select");

if (kategori) {

    kategori.addEventListener("change", function () {

        let pilih = this.value;

        let buku = document.querySelectorAll(".book-card");

        buku.forEach(function (card) {

            let nama = card.querySelector("h3").innerText;

            if (pilih === "Semua Kategori") {

                card.style.display = "";

            }

            else if (pilih === "Pemrograman") {

                card.style.display =
                    (nama.includes("Algoritma") ||
                        nama.includes("JavaScript")) ? "" : "none";

            }

            else if (pilih === "Database") {

                card.style.display =
                    nama.includes("Basis") ? "" : "none";

            }

            else if (pilih === "UI/UX") {

                card.style.display =
                    nama.includes("HTML") ? "" : "none";

            }

        });

    });

}

/*==========================================
 MENU AKSI (DROPDOWN)
==========================================*/

const aksiBtn = document.getElementById("aksiBtn");
const aksiMenu = document.getElementById("aksiMenu");
const aksiWrapper = document.querySelector(".aksi-wrapper");
const statusBuku = document.getElementById("statusBuku");

function getBookStatus() {
    return JSON.parse(localStorage.getItem("bookStatus")) || {};
}

function setBookStatus(judul, status) {
    let bookStatus = getBookStatus();
    bookStatus[judul] = status;
    localStorage.setItem("bookStatus", JSON.stringify(bookStatus));
}

function refreshStatusTampilan(judul) {

    if (!statusBuku) return;

    const bookStatus = getBookStatus();
    const status = bookStatus[judul] || "Tersedia";

    const btnPinjam = document.getElementById("btnPinjam");
    const btnKembalikan = document.getElementById("btnKembalikan");

    if (status === "Dipinjam") {

        statusBuku.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> Dipinjam`;
        statusBuku.style.background = "#F4A300";

        if (btnPinjam) btnPinjam.disabled = true;
        if (btnKembalikan) btnKembalikan.disabled = false;

    } else {

        statusBuku.innerHTML = `<i class="fa-solid fa-circle-check"></i> Tersedia`;
        statusBuku.style.background = "#4CAF50";

        if (btnPinjam) btnPinjam.disabled = false;
        if (btnKembalikan) btnKembalikan.disabled = true;

    }

}

if (aksiBtn && aksiMenu && aksiWrapper) {

    const judulBuku = document.getElementById("btnPinjam").dataset.judul;

    refreshStatusTampilan(judulBuku);

    aksiBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        aksiWrapper.classList.toggle("open");
    });

    document.addEventListener("click", function (e) {
        if (!aksiWrapper.contains(e.target)) {
            aksiWrapper.classList.remove("open");
        }
    });

    /*==========================================
     PINJAM BUKU
    ==========================================*/

    const btnPinjam = document.getElementById("btnPinjam");

    if (btnPinjam) {

        btnPinjam.addEventListener("click", function () {

            const judul = this.dataset.judul;
            const bookStatus = getBookStatus();

            if (bookStatus[judul] === "Dipinjam") {

                showToast(`Buku "${judul}" sedang dipinjam dan belum bisa diajukan lagi.`, "warning", "Tidak Bisa Dipinjam");

            } else {

                let history = JSON.parse(localStorage.getItem("history")) || [];

                history.push({
                    judul: judul,
                    tanggal: new Date().toLocaleDateString("id-ID"),
                    status: "Dipinjam"
                });

                localStorage.setItem("history", JSON.stringify(history));

                setBookStatus(judul, "Dipinjam");
                refreshStatusTampilan(judul);

                showToast(`Buku "${judul}" berhasil diajukan untuk dipinjam.`, "success", "Peminjaman Berhasil");

            }

            aksiWrapper.classList.remove("open");

        });

    }

    /*==========================================
     KEMBALIKAN BUKU
    ==========================================*/

    const btnKembalikan = document.getElementById("btnKembalikan");

    if (btnKembalikan) {

        btnKembalikan.addEventListener("click", function () {

            const judul = this.dataset.judul;
            const bookStatus = getBookStatus();

            if (bookStatus[judul] !== "Dipinjam") {

                showToast(`Kamu belum meminjam buku "${judul}".`, "warning", "Belum Dipinjam");

            } else {

                let history = JSON.parse(localStorage.getItem("history")) || [];

                for (let i = history.length - 1; i >= 0; i--) {
                    if (history[i].judul === judul && history[i].status === "Dipinjam") {
                        history[i].status = "Dikembalikan";
                        break;
                    }
                }

                localStorage.setItem("history", JSON.stringify(history));

                setBookStatus(judul, "Tersedia");
                refreshStatusTampilan(judul);

                showToast(`Buku "${judul}" berhasil dikembalikan. Terima kasih!`, "success", "Pengembalian Berhasil");

            }

            aksiWrapper.classList.remove("open");

        });

    }

}

/*==========================================
 TAMPILKAN HISTORY
==========================================*/

const table = document.getElementById("historyTable");

if (table) {

    let data = JSON.parse(localStorage.getItem("history")) || [];

    if (data.length > 0) {

        let tbody = table.querySelector("tbody");

        data.forEach(function (item, index) {

            let badgeClass = "warning";

            if (item.status === "Dikembalikan") badgeClass = "success";
            else if (item.status === "Terlambat") badgeClass = "danger";

            tbody.innerHTML += `

            <tr>

                <td>${index + 5}</td>

                <td>${item.judul}</td>

                <td>${item.tanggal}</td>

                <td>-</td>

                <td><span class="badge ${badgeClass}">${item.status}</span></td>

            </tr>

            `;

        });

    }

}

/*==========================================
 SEARCH HISTORY
==========================================*/

function searchHistory() {

    let input = document.getElementById("searchHistory").value.toUpperCase();

    let tr = document.querySelectorAll("#historyTable tbody tr");

    tr.forEach(function (row) {

        let td = row.children[1].innerText.toUpperCase();

        row.style.display = td.includes(input) ? "" : "none";

    });

}

/*==========================================
 EDIT PROFIL
==========================================*/

const editBtn = document.querySelector(".edit-btn");

if (editBtn) {

    editBtn.addEventListener("click", function () {

        let nama = prompt("Masukkan Nama Baru");

        if (nama != null && nama != "") {

            document.querySelector(".profile-card h2").innerHTML = nama;

            document.querySelector("table tr:first-child td:last-child").innerHTML = nama;

            showToast("Nama profil kamu telah diperbarui.", "success", "Profil Diperbarui");

        }

    });

}

/*==========================================
 UBAH PASSWORD
==========================================*/

const passwordBtn = document.querySelector(".password-btn");

if (passwordBtn) {

    passwordBtn.addEventListener("click", function () {

        let pass = prompt("Masukkan Password Baru");

        if (pass) {

            showToast("Password kamu berhasil diubah (simulasi).", "success", "Password Diperbarui");

        }

    });

}

/*==========================================
 ANIMASI CARD
==========================================*/

document.querySelectorAll(".book-card").forEach(function (card) {

    card.addEventListener("mouseenter", function () {

        this.style.transform = "translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave", function () {

        this.style.transform = "";

    });

});

/*==========================================
 ANIMASI LOAD
==========================================*/

window.onload = function () {

    document.body.style.opacity = "0";

    document.body.style.transition = ".5s";

    setTimeout(function () {

        document.body.style.opacity = "1";

    }, 100);

};