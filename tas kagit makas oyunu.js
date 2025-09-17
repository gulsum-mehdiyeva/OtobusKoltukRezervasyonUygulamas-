let secimler = ["rock", "fire", "scissors", "water", "air", "sponge", "paper"];
let oyuncu=prompt("rock, fire, scissors, water, air, sponge, paper seçeneklerinden birini yazın:");
let rastgele= Math.floor(Math.random()*secimler.length);
let bilgisayar= secimler[rastgele];
function oyuncular (oyuncu, bilgisayar) {
let yener= {
 "rock": ["fire", "scissors", "sponge"],
"fire": ["scissors", "paper", "sponge"],
"scissors": ["sponge", "paper", "air"],
"sponge": ["paper", "air", "water"],
"paper": ["air", "rock", "water"],
"air": ["fire", "rock", "water"],
"water": ["rock", "fire", "scissors"]
}
if (oyuncu===bilgisayar) {
    console.log(`Senin secimin ${oyuncu}. Bilgisayarin secimi ${bilgisayar}. Berabere!`);
} else if (yener[oyuncu].includes(bilgisayar)) {
    console.log(`Senin secimin ${oyuncu}. Bilgisayarin secimi ${bilgisayar}. Kazandın!`);
} else {
    console.log(`Senin secimin ${oyuncu}. Bilgisayarin secimi ${bilgisayar}. Kaybettin!`);
}
}
oyuncular(oyuncu, bilgisayar);