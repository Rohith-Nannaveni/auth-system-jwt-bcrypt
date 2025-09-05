//How to encrypt and decrypt password using bcrypt

const bcrypt = require('bcrypt')
const express =require('express')

const app = express();
const port = 3000;

    // salt - the Random String generated , Hash - the result of applying the hashing algorithm to a password.  simply "password + salt = hash"
// app.get("/" , function(req,res){
//     bcrypt.genSalt(12, function(err, salt) {
//     bcrypt.hash("alloalllaoollao", salt, function(err, hash) {
//         console.log(hash) 
//         });
//     });
// });

// hash = "$2b$12$8U7RH.WEaxj.J3B3/70H0OzdqGtsrfN.4I0rc3Rf/r28u3vT/PRy2"
// password - Heyeyeyeye


// /* Now bcrypt compare it */

app.get("/", function(req,res){
    bcrypt.compare("alloalllaoollao","$2b$12$x7v.cvOhlxCok/b3XE/yZ.IcNixQF4wkC8RFV8RJurAiv7hmPeoOO", function(err, result) {
        if(result){
            console.log("Correct password");
        }
        else{
            console.log("Incorrect password")
        }
    }); 
});

app.listen(port, ()=>{
    console.log(`It's running on port ${port}`);
})