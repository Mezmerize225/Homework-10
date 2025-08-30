const wordFrequencyHeatmap = text => {
let myArray2 = [];   
    const myArray = text.split(' ').forEach(element => {
        
        // if ( myArray2.find(item => {item !== element})) {
        //     myArray2.push({word: element, count: 1})
        // }
        
        return element
    } )

    console.log(myArray2);
    console.log(myArray);
}

wordFrequencyHeatmap("hello hello world world world javascript javascript javascript");