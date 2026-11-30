const arr = [1, 2, 3, 4, 5, 3, 2];

function reverse(arr) {
    const resut = [];
    for (var i = arr.length - 1; i >= 0; i--) {
        console.log(arr[i]);
        resut.push(arr[i]);
    }
    return resut;
}

console.log(reverse(arr))
