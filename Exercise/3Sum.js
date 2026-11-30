var arr = [1, 2, 3, 4, 5]
var target = 11;


function threesum(arr, target) {
    const result = [];
    for (var i = 0; i < arr.length; i++) {
        for (var j = i + 1; j < arr.length; j++) {
            for (var k = i + 1; k < arr.length; k++) {
                if (arr[i] + arr[j] + arr[k] === target) {
                    console.log(arr[i] + " + " + arr[j] + " + " + arr[k] + " = " + target)
                    result.push([arr[i], arr[j], arr[k]]);
                }
            }
        }
    }
    return result;
}

console.log(threesum(arr, target))