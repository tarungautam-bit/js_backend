const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


const email = 'tgat@tm.com';

console.log(emailRegex.test(email))