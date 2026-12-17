let str = "programming";
let obj = {};

for (let char of str) {
    if (obj[char]) {
        obj[char]++;
    } else {
        obj[char] = 1;
    }
}

for (let char in obj) {
    if (obj[char] > 1) {
        console.log(char + " : " + obj[char]);
    }
}