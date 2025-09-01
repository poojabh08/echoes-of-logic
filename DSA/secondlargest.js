function secondlargest(arra) {
    let largest = -Infinity;
    let secLargest = -Infinity;
    for (let i = 0; i < arra.length; i++) {
        if (arra[i] > largest) {
            secLargest = largest
            largest = arra[i];
        }
        if (arra[i] > secLargest && arra[i] !== largest) {
            secLargest = arra[i];
        }
    }
    return secLargest;
}

const arra = [8, 4, 9, -1, 89, 89, 56, 11];
const i = secondlargest(arra);
console.log(i);