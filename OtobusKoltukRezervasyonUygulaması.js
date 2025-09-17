let seats = ["Boş","Boş","Boş","Boş","Boş","Boş","Boş","Boş","Boş","Boş"];
let sifre = [null,null,null,null,null,null,null,null,null,null];
let neYapmakIstiyorsun = Number(prompt("Rezervasyon yapmak için 1, iptal etmek için 2 girin:"));
if (neYapmakIstiyorsun === 1) {
    let kullanici = Number(prompt("Lütfen 1 ile 10 arasında bir koltuk seçiniz:"));
    let rakam = kullanici - 1;
    if (rakam >= 0 && rakam <= 9) {
        if (seats[rakam] === "Boş") {
            let sifreBelirle = Number(prompt("Bir sifre ekleyiniz:"));
            seats[rakam] = "Dolu";
            sifre[rakam] = sifreBelirle;
            alert(`Koltuk rezervasyonunuz yapıldı. Sizin şifreniz: ${sifreBelirle}`);
        } else {
            alert("Bu koltuk zaten dolu, lütfen başka bir koltuk seçiniz.");
        }
    } else {
        alert("Lütfen geçerli bir koltuk numarası giriniz (1-10 arasında).");
    }
}
else if(neYapmakIstiyorsun === 2) {
    let kullanici = Number(prompt("Lütfen iptal etmek istediğiniz koltuk numarasını giriniz (1-10 arasında):"));
    let rakam = kullanici - 1;
    if (rakam >= 0 && rakam <= 9) {
        if (seats[rakam] === "Dolu") {
            let sifreBelirle = Number(prompt("Lütfen şifrenizi giriniz:"));
            if (sifre[rakam] === sifreBelirle) {
                seats[rakam] = "Boş";
                sifre[rakam] = null;
                alert("Koltuk iptal edildi.");
            } else {
                alert("Hatalı şifre. Koltuk iptal edilemedi.");
            }
        } else {
            alert("Bu koltuk zaten boş.");
        }
    } else {
        alert("Lütfen geçerli bir koltuk numarası giriniz (1-10 arasında).");
    }
}