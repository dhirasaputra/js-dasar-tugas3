function luasPersegi(sisi) {
    return sisi * sisi;
}

function luasPersegiPanjang(panjang, lebar) {
    return panjang * lebar;
}

function luasLingkaran(jariJari) {
    return (22 / 7) * jariJari * jariJari;
}

function luasSegitiga(alas, tinggi) {
    return (alas * tinggi) / 2;
}


function kelilingPersegi(sisi) {
    return 4 * sisi;
}

function kelilingPersegiPanjang(panjang, lebar) {
    return 2 * (panjang + lebar);
}

function kelilingLingkaran(jariJari) {
    return 2 * (22 / 7) * jariJari;
}

function kelilingSegitiga(sisi) {
    return 3 * sisi;
}

const sisi = 8;
const panjang = 9;
const lebar = 3;
const jariJari = 6;
const alas = 6;
const tinggi = 4;


console.log("===== MENGHITUNG LUAS DAN KELILING BANGUN DATAR =====");

console.log(">> Luas Bangun Datar <<");

console.log("Luas Persegi Dengan Sisi", sisi, "Adalah", luasPersegi(sisi));

console.log(
    "Luas Persegi Panjang Dengan Panjang",
    panjang,
    "Dan Lebar",
    lebar,
    "Adalah",
    luasPersegiPanjang(panjang, lebar)
);

console.log(
    "Luas Lingkaran Dengan Jari - jari",
    jariJari,
    "Adalah",
    luasLingkaran(jariJari).toFixed(2)
);

console.log(
    "Luas Segitiga Dengan Alas",
    alas,
    "Dan Tinggi",
    tinggi,
    "Adalah",
    luasSegitiga(alas, tinggi)
);
console.log("")
console.log(">> Keliling Bangun Datar <<");

console.log(
    "Keliling Persegi Dengan Sisi",
    sisi,
    "Adalah",
    kelilingPersegi(sisi)
);

console.log(
    "Keliling Persegi Panjang Dengan Panjang",
    panjang,
    "Dan Lebar",
    lebar,
    "Adalah",
    kelilingPersegiPanjang(panjang, lebar)
);

console.log(
    "Keliling Lingkaran Dengan Jari - jari",
    jariJari,
    "Adalah",
    kelilingLingkaran(jariJari).toFixed(2)
);

console.log(
    "Keliling Segitiga Dengan Sisi",
    alas,
    "Adalah",
    kelilingSegitiga(alas)
);