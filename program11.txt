// Filename - Welcome.js

const welcome = {
    sayHello: function () {
        console.log("Hello GeekforGeeks user");
    },

    currTime: new Date().toLocaleDateString(),
    companyName: "Nipstec Limited"
}

module.exports = welcome



// Filename - app.js

const local = require("./welcome.js");
local.sayHello();
console.log(local.currTime);
console.log(local.companyName);