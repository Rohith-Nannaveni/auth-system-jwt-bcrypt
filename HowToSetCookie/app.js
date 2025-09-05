//How to set a cookie
//How to use bcrypt for password Encryption
//How to use bcrypt for password Decryption


// const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const express = require('express');
const app = express();
const port = 3000

// app.use(cookieParser());

// app.get("/" , function(req,res){
//     res.cookie("name","Rohith")
//     res.cookie("age",20)
//     res.send("Done! We set a cookie now");

// })

// app.get("/read" , function(req,res){
//     console.log(req.cookies)
//     res.send("Read page");

// })

app.get("/" , function(req,res){
    bcrypt.genSalt(12, function(err, salt) {
    bcrypt.hash("Heyeyeyeye", salt, function(err, hash) {// salt - the Random String generated , Hash - the result of applying the hashing algorithm to a password.  simply "password + salt = hash"
        console.log(hash) 

    });
});

})

app.listen(port, ()=>{
    console.log(`It's running on port ${port}`);
})