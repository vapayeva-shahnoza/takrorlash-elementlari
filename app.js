// // takrorlash operatorlari
// // while - davomida
// let num = 10;
// while(num > 0) {
//     console.log(num)
//     num = num - 1 // infinity
// }
let num = 10
do {
    console.log(num)
    num = num -1
} while(num > 0)

    const arr = [1, 2, 3, 4, 5]
    // for - array elementlari va index muhim bo'lganda

    for(let i = 0; i < arr.length; i++) {
        console.log(i) // array indexlari
        console.log(arr[i]) // array elementlari
    }

    // for of - index muhim bo'lmaganda
    for (key of arr) {
        console.log (key) //array elementlari
    }
