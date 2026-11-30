var arr = [1, 2, 3, 4, 5, 4, 3, 2, 1, 4, 5, 3, 2, 5];

function unique(arr) {

    var result = {};

    for (var i = 0; i < arr.length; i++) {
        var key = arr[i];

        if (!result[key]) {
            result[key] = true;
        }

    }
    return result;
}

const result = unique(arr);


console.log(Object.keys(result))