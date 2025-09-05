/* JWT is of 3 parts 1)Decoded header 2) Data (for decryption) 3) Signature*/

const express = require('express')
const app = express();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const port = 3000;

app.use(cookieParser())

app.get("/" , function(req,res){
    
    let token = jwt.sign({email: "Rohith@gmail.com"}, "secret");
    res.cookie("token" , token)
    res.send("done")
});


app.get("/read" , function(req,res){
    let data = jwt.verify(req.cookies.token,"secret");
    console.log(data)
    res.send("Done")
});

app.listen(port,() => {
    console.log(`Its running on port ${port}`)
})



/* Real-World Flow Example
Here's how it all works together:

User Registration: Password is hashed with bcrypt and stored
User Login: Password is verified, JWT token is issued
API Requests: Client sends token in Authorization header
Token Verification: Server validates token and extracts user info
Authorization Check: Server checks if user has required permissions

 */
