let str = prompt("Nhập vào các ký tự bao gồm dấu (-):");

let arr = str.split();

console.log(arr);

for(let i = 0; i < arr.length; i++) {
    if (arr[i] === '-') {
        arr[i] = '_';
    }
}
console.log(arr);