// 1. diskon bertingkat + membership
function hitungtotal(totalbelanja, ismember ) {
    let diskon = 0; 

    if (totalbelanja >= 5000000) {
        diskon = 0.2;
    } else if(totalbelanja >= 300000) {
        diskon = 0.1;
    }

    if (ismember) {
        diskon += 0.5;
    }

    let totalbayar = totalbelanja - (totalbelanja * diskon)
    console.log(totalbayar)
}

hitungtotal(500000, true)

//2. validasi login sederhana
function login(username, password) {
    if (username !== 'admin') {
        console.log('password salah!')
    }
    else if (password !== 'admin123') {
        console.log('password salah!')
    }
    else {
        console.log('selamat datang admin!')
    }
}

login('admin', 'admin123')

//3. tahun kabisat
function cekkabisat(tahun) {
    if (tahun % 400 === 0) {
        console.log('kabisat')
    }
    else if (tahun % 100 === 0) {
        console.log('bukan kabisat')
    }
    else if (tahun % 4 === 0) {
        console.log('kabisat')
    }
    else{
        console.log('bukan kabisat')
    }
}

cekkabisat(2024)