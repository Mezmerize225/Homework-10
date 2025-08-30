function longestWord(text) {

    const items = text.split(' ');

    let longestword = '';

    items.forEach( (element) => { 

        if ( element.length > longestword.length ) {

            longestword = element

        }

     } ) 

    console.log(longestword);

}

longestWord('I programming love JavaScript');
longestWord("Hello world from Georgia");