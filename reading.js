// reading.js - a week of reading
let sum = 0;
let bigDays = 0;
let readDays = 0; // days I actually read

for (let day = 1; day <=7; day++) {
    const pages = 10 + day;
    if (day === 4) {
        continue;
    }
    sum += pages;
    readDays++;
    if (pages > 13) {
        bigDays++;
    }
}

const average = sum / readDays;
let bookPages = 0;
let bookDays = 0;
while (bookPages < 200) {
    bookPages += 15 ;
    bookDays++;
}

console.log("სულ გვერდები:", sum);
console.log("13-ზე მეტგვერდიანი დღეები:", bigDays);
console.log("საშუალო:", average);
console.log("200-გვერდიანი წიგნისთვის საჭირო დღეები:", bookDays);