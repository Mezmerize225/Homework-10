const users = [
  { id: 1, name: 'Anna Ivanova', email: 'anna@example.com' },
  { id: 2, name: 'Andrew Smith', email: 'andrew@example.com' },
  { id: 3, name: 'Maria Garcia', email: 'maria@example.com' },
  { id: 4, name: null, email: 'no-name@example.com' }
];

const searchUsersByName = (users, element) => {
  let userName  = users.filter( isElement => isElement.name && isElement.name.toLowerCase().includes(element))

  // .indexOf(myElement => myElement.name > 1)
    
  console.log(userName)
}

searchUsersByName(users, 'an');