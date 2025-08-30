const generateSlug = ( element ) => {

    let mySlug = element.split(' ').filter(s => s).join(' ').toLowerCase().replaceAll(/[^0-9a-z' ']/gi, '').replaceAll(' ', '-');
    
    console.log(mySlug);

}

generateSlug("JavaScript Arrow Functions: A Complete Guide!");
generateSlug("  Hello,   World!! ");
generateSlug("Cafe Croissant");