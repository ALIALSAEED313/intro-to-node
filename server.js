console.log("Testing")


const colors = require('colors') //import the colors
//1. to install any package: npm install "Packagename"

const validator = require('validator') //import


console.log(colors.yellow("Hello this package works"))
console.log("Testing".green)



//Exercise q: 
//Write the following in your server.js const myEmail = 'zaid123@gmail.com'
//look for the validator package npm and
//Install it


function checkEmail() {
    const myEmail = 'zaid123@gmail.com'

    const check = validator.isEmail(myEmail)
    //Check if the myEmail variable contains a valid email or not and console.log() the result.

    if(check){

        console.log("Valid email!".green)

    } else {
        console.log("Invalid email!".red)
    }

}
checkEmail()

//exercise end


