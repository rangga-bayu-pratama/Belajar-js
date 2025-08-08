//  tipe data ada 2 tipe primitif dan non primitif

// tipe data primitif (nomor(numbers), tulisan(strings), salah benar(bolea), tidak di jelaskan(undefined), tipe data kosong(null)

// tipe datra non primitif (object, arrays)

// tipe data tulisan (string)
let nama
nama = "Ayam goreng enak dimakan pakai nasi dibarengi sambal terasi dan lalapan"
console.log("berikut adalah total text : " + nama.length)

// berikut adalah sintak untuk mengambil variabel
console.log(nama.slice (0,3))

// berikut adalah sintak untuk mengganti kalimat
let kalimat = "saya suka ayam goreng"
console.log(kalimat.replace("ayam goreng", "Telor"))

// berikut adalah sintak untuk membuat huruf kapital
let a = "ayam"
console.log(a.toLocaleUpperCase())

// berikut adalah sintak untuk membuat huruf kecil
let b = 'MACAN'
console.log(b.toLowerCase())

// berikut adalah sintak untuk menghapus jarak di awal dan di akhir
let c = '       bebek dan kodok'
console.log(c.trim())

// merubah text menjadi array
let d = 'ayam-kodok-bebek-macan'
console.log(d.split("-"))

// template literal
let e ="Rangga"
let umur = 1000;
let text = 'nama saya ' +  e  +' umur saya ' + umur
console.log(text)

// latihan 
let kata = "ngoding sederhana"
let kata2 = "dan juga menyenangkan"
// 1 ambil kata ngoding
// 2 ambil kata hana di kata sederhana 
// 3 gabungkan kata dan kata2 jadi satu baris
// 4 buat huruf besar semua kata

console.log(kata.slice (0,7))
console.log(kata.slice (13,17))
let textt= kata +' '+ kata2
console.log(textt)
let p = 'ngoding sederhana dan juga menyenangkan'
console.log(p.toLocaleUpperCase())
