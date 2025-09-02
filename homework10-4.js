const wordFrequencyHeatmap = text => {

    let myArray2 = [];   
    text.split(' ').forEach(element => {

        const isElement = myArray2.find(item => {
            return item.word === element   
        } );
        
        if (isElement) {
            isElement.count += 1;
        } else {
            myArray2.push({word: element, count: 1});
        }
    } )

    console.log(myArray2);
}

wordFrequencyHeatmap("hello hello world world world javascript javascript javascript");
wordFrequencyHeatmap("one two two three three three four");