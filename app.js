// 1-masala chala
// const n = 90
// let text;
// for (let i = 65; i <= n; i++) {
//     text = String.fromCharCode(i)
//     console.log(text);

// }

// 2-masala
// const berilgan = "D"
// const unicode = berilgan.charCodeAt()

// if (unicode >= 48 && unicode <= 57) {
//     console.log("digit");

// }else if (unicode >= 65 && unicode <= 90) {
//     console.log("lotin");

// } else if (unicode >= 97 && unicode <= 122 ) {
//     console.log("lotin");

// } else {
//     console.log(0);

// }

// 3-masala
// const satr = "Salom dunyo biz qadriga yetmiaz"  
// const hisob = satr.length - 1
// const index0 = satr.at(0)
// const index1 = satr[hisob]

// const start = index0.codePointAt()
// const end = index1.codePointAt()
// console.log(`boshidagi ${start} oxirgisi ${end}`);


// 4-masala
// const n = 34
// const belgi = "A"
// const res = belgi.repeat(n)
// console.log(res);

// 5-masala
// const satr = "Temur"
// const arr = satr.split("").reverse().join('')
// console.log(arr);

// 6-masala chala
// function getStringStars(satr, n) {  
//     const arr = satr.split("")

//     console.log();

// }
// getStringStars("salom")

// 7-masala
// const satr = "temur12334"
// let count = 0
// for (let i of satr) {
//     if (!isNaN(i))  {
//         count++
//     }
// }
// console.log(count);

// 8-masala
// const satr = "I am writing code"
// let count = 0
// for (let i of satr) {
//     const unicode = i.codePointAt()
//     if (unicode >= 97 && unicode <= 122) {
//         count++

//     }
// }
// console.log(count);

// 9-masala
// const satr = "I am writing code to js"
// const lower = satr.toLowerCase()
// console.log(lower);

// 26-masala
// const satr = "salom dunyo lar"
// const arr = satr.split(" ")
// for (let i = 0; i < arr.length; i++) {
//     const soz = arr[i]
//     arr[i] = soz[0].toUpperCase() + soz.slice(1)
// }
// const yangi = arr.join(" ")
// console.log(yangi);


// 27-masala
// const satr = [".", ",", ";", ":", "?", "!", "-", "'", '"', "(", ")",]
// for (let i in satr) {
//     console.log(i);
    
// }