const arr = [1,2,3,4,5,6,7];

//push
Array.prototype.customPush = function (...items) {
    for (let i = 0; i < items.length; i++){
        this.length++;
        this[this.length - 1] = items[i];
    }
}

//slice
Array.prototype.customSlice = function (start,end) {
    let slicedArr = [];
    for (let i=start; i<end; i++){
        slicedArr.customPush(this[i]);
    }
    return slicedArr;
}


//shift 
Array.prototype.customShift = function () {
    if (this.length === 0){return undefined};
    return this[0];
}

//unshift
Array.prototype.customUnshift = function(...items) { 
    for (let i = 0; i < items.length; i++) {
        this.length++;
        this[i] = items[i];
    }
    return this.length;
}


//pop 
Array.prototype.customPop = function (index){
    if (this.length === 0){return undefined}
    return this[this.length - 1];
}


//join 
Array.prototype.customJoin = function (separator){
    let joinedArr = "";
    if (separator === undefined){separator = ","}
    for (let i = 0; i < this.length; i++) {
        if (i === this.length - 1){joinedArr += this[i]; break; } 
        joinedArr += this[i] + separator;
    }
    return joinedArr;
}


//includes
Array.prototype.customIncludes = function (searchElement, index){
    if (index === undefined){index = 0}
    for (let i = index; i < this.length; i++) {
        if (this[i] === searchElement){
            return true;
        }
    }    
    return false;
}
