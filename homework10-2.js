const getInitials = (text) => {

    const myInitials = text.split(' ');

    const newArr = myInitials.map(element => {
        
        return element[0];
    });

    console.log(newArr.toString().toUpperCase().replaceAll(',', ''));

    // console.log(myInitials);
}

getInitials("john doe");
getInitials("  alice   bob carter  ");
getInitials("Madonna");
getInitials("");