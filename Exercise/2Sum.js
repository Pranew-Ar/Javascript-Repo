var arr = [1,2,3,4,5]
var target = 7;

function twosum(arr,target){
const result = [];
for (var i = 0; i < arr.length; i++){
    for(var j = i +1; j < arr.length; j++){
       
        if(arr[i] + arr[j] === target){
         result.push([arr[i],arr[j]]);
            console.log(arr[i] + " & "+ arr[j] + " = " +target)
            
        }
    }
}
return result;
}
console.log(twosum(arr,target))