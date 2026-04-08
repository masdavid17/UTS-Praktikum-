document.getElementById('loanForm').addEventListener('submit', function (e) {
    e.preventDefault();

    let valid = true;

    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const telepon = document.getElementById('telepon').value.trim();
    const kategori = document.getElementById('kategori').value;
    const member = document.querySelector('input[name="member"]:checked');
    const setuju = document.getElementById('setuju').checked;

    if (nama === '') {
        document.getElementById('namaError').textContent = 'Nama wajib diisi';
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        document.getElementById('emailError').textContent = 'Email wajib diisi';
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Format email tidak valid';
        valid = false;
    }

    if (telepon === '') {
        document.getElementById('teleponError').textContent = 'Nomor telepon wajib diisi';
        valid = false;
    } else if (parseInt(telepon) <= 0) {
        document.getElementById('teleponError').textContent = 'Nomor telepon harus bernilai positif';
        valid = false;
    }

    if (kategori === '') {
        document.getElementById('kategoriError').textContent = 'Kategori wajib dipilih';
        valid = false;
    }

    if (!member) {
        document.getElementById('memberError').textContent = 'Pilih jenis keanggotaan';
        valid = false;
    }

    if (!setuju) {
        document.getElementById('setujuError').textContent = 'Anda harus menyetujui syarat dan ketentuan';
        valid = false;
    }

    if (valid) {
        alert('Form berhasil dikirim!');
        document.getElementById('loanForm').reset();
    }
});

let books = [
    { title: 'Pemrograman Web Dasar' },
    { title: 'Belajar HTML dan CSS' },
    { title: 'JavaScript untuk Pemula' },
    { title: 'Desain UI/UX Modern' }
];

function renderBooks() {
    const bookList = document.getElementById('bookList');
    bookList.innerHTML = '';

    books.forEach((book, index) => {
        const card = document.createElement('div');
        card.classList.add('item-card');

        card.innerHTML = `
      <h3>${book.title}</h3>
      <button onclick="deleteBook(${index})">Hapus</button>
    `;

        bookList.appendChild(card);
    });
}

function addBook() {
    const newBookInput = document.getElementById('newBook');
    const title = newBookInput.value.trim();

    if (title !== '') {
        books.push({ title });
        newBookInput.value = '';
        renderBooks();
    }
}

function deleteBook(index) {
    books.splice(index, 1);
    renderBooks();
}

renderBooks();