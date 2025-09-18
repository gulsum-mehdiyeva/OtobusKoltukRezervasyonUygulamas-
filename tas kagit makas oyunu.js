let secimler = ["rock", "fire", "scissors", "water", "air", "sponge", "paper"];
let oyuncu=prompt("rock, fire, scissors, water, air, sponge, paper seçeneklerinden birini yazın:");
let rastgele= Math.floor(Math.random()*secimler.length);
let bilgisayar= secimler[rastgele];
function oyuncular (oyuncu, bilgisayar) {
let kazandinmi = false;
if (oyuncu===bilgisayar) {
    console.log(`Senin secimin ${oyuncu}. Bilgisayarin secimi ${bilgisayar}. Berabere!`);
    return;
} else if(!secimler.includes(oyuncu)){
 console.log(`Seciminiz uyqun degil.! Lutfen dogru secim yapiniz!`);
 return;
} else if (oyuncu==="water" && bilgisayar==="rock" ) {kazandinmi=true;}
else if (oyuncu==="water" && bilgisayar==="fire" ) {kazandinmi=true;}
else if (oyuncu==="water" && bilgisayar==="scissors" ) {kazandinmi=true;}
else if (oyuncu==="air" && bilgisayar==="fire" ) {kazandinmi=true;}
else if (oyuncu==="air" && bilgisayar==="rock" ) {kazandinmi=true;}
else if (oyuncu==="air" && bilgisayar==="water" ) {kazandinmi=true;}
else if (oyuncu==="fire" && bilgisayar==="scissors" ) {kazandinmi=true;}
else if (oyuncu==="fire" && bilgisayar==="paper" ) {kazandinmi=true;}
else if (oyuncu==="fire" && bilgisayar==="sponge" ) {kazandinmi=true;}
else if (oyuncu==="sponge" && bilgisayar==="paper" ) {kazandinmi=true;}
else if (oyuncu==="sponge" && bilgisayar==="air" ) {kazandinmi=true;}
else if (oyuncu==="sponge" && bilgisayar==="water" ) {kazandinmi=true;}
else if (oyuncu==="scissors" && bilgisayar==="paper" ) {kazandinmi=true;}
else if (oyuncu==="scissors" && bilgisayar==="air" ) {kazandinmi=true;}
else if(oyuncu==="scissors" && bilgisayar==="sponge" ) {kazandinmi=true;}
else if (oyuncu==="rock" && bilgisayar==="fire" ) {kazandinmi=true;}
else if (oyuncu==="rock" && bilgisayar==="scissors" ) {kazandinmi=true;}
else if (oyuncu==="rock" && bilgisayar==="sponge" ) {kazandinmi=true;}
else if (oyuncu==="paper" && bilgisayar==="rock" ) {kazandinmi=true;}
else if (oyuncu==="paper" && bilgisayar==="water" ) {kazandinmi=true;} 
else if (oyuncu==="paper" && bilgisayar==="air" ) {kazandinmi=true;}
if (kazandinmi) {
    console.log(`Senin secimin ${oyuncu}. Bilgisayarin secimi ${bilgisayar}. Kazandın!`);
} else {
    console.log(`Senin secimin ${oyuncu}. Bilgisayarin secimi ${bilgisayar}. Kaybettin!`);
}
}
oyuncular(oyuncu, bilgisayar);