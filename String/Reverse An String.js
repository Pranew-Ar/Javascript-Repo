function reverse(str){
    
    var res  = '';
    for ( var i = str.length-1; i >= 0; i--){
        var key = str[i];
       res = res+key
    }
    return res
}


var str = "Prateek";
var result = reverse(str)
console.log(result)

