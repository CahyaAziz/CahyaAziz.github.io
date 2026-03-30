/* 
Error karena
1. pada querySelector menggunakan '.banner-buttons' yang seharusnya '.banner-btn' agar sesuai dengan nama class button

Fix:
1. Ubah '.banner-buttons' menjadi '.banner-btn'
*/ 
const btnPesan = document.querySelector('.banner-btn');

btnPesan.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Promo aktif! Ongkir gratis untuk pesanan pertama Anda.');
});


/* 
Error karena
1. Tidak ada id yang bernama 'promo-heading' di HTML

Fix:
1. gunakan querySelector unduk mengakses class banner-text dan mengambil elemen h2 didalamnya
*/ 
const judulBanner = document.querySelector('.banner-text h2');

judulBanner.innerText = '🎉 Promo Spesial Hari Ini!';


/* 
Error karena
1. class seharusnya '.restaurant-card' (tanpa 's')
2. for loop menghitung dari 0 hingga total jumlah class, maka hasil akan lebih 1 karena pada saat i=0 masih dihitung

Fix:
1. perbaiki nama class
2. pada for loop gunakan < saja pada 'i < cards.length'
*/ 
const cards = document.querySelectorAll('.restaurant-card');

let total = 0;
for (let i = 0; i < cards.length; i++) {
total++;
}

console.log('Jumlah restoran: ' + total);


// Soal B1
const category = document.querySelectorAll('.category-item');

category.forEach(item => {

    item.addEventListener('click', () => {

        category.forEach(card => {
            card.classList.remove('active');
        });

        item.classList.add('active');
    });
});


// Soal B2
const search = document.querySelector('.search-input');

search.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();

    const restaurantCards = document.querySelectorAll('.restaurant-card');

    restaurantCards.forEach(card => {
        const title = card.querySelector('h3');
        
        const name = title.textContent.toLowerCase();

        if(name.includes(text)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    })
});


// Soal B3
const inputNama = document.getElementById('nama-reviewer');
const inputUlasan = document.getElementById('isi-ulasan');
const kirim = document.getElementById('btn-kirim-ulasan');
const pesanUlasan = document.getElementById('pesan-ulasan');

kirim.addEventListener('click', () => {
    const nama = inputNama.value.trim();
    const ulasan = inputUlasan.value.trim();

    if (nama === '') {
        pesanUlasan.textContent = 'Nama tidak boleh kosong!';
        pesanUlasan.style.color = '#ef4444';
    } else if (ulasan === '') {
        pesanUlasan.textContent = 'Ulasan tidak boleh kosong!';
        pesanUlasan.style.color = '#ef4444';
    } else if (ulasan.length < 10) {
        pesanUlasan.textContent = 'Ulasan terlalu singkat. Minimal 10 karakter.';
        pesanUlasan.style.color = '#f97316';
    } else {
        pesanUlasan.textContent = `Terima kasih, ${nama}! Ulasanmu telah dikirim.`;
        pesanUlasan.style.color = '#22c55e';
        
        inputNama.value = '';
        inputUlasan.value = '';
    }
});