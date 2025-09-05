const express = require('express');
const app = express()
const port = 3000;
const usermodel = require("./models/user")

const Path = require('path')



const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken')



app.use(cookieParser())

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(Path.join(__dirname, 'public')))

app.get("/", function (req, res) {
    res.render('index')
})

app.post("/create", function (req, res) {
    let { username, email, password, age } = req.body

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            let createdUser = await usermodel.create({
                username,
                email,
                password: hash,
                age
            })

            let token = jwt.sign({ email: createdUser.email }, "sanviiiiii")
            res.cookie("token", token)
            res.send(createdUser)
        })
    })


})


app.get("/login", function (req, res) {
    res.render('login')
})

app.post("/login", async function (req, res) {
    let loginUser = await usermodel.findOne({ email: req.body.email })
    if (!loginUser) return res.send("Something is wrong")

    // console.log(loginUser.password)    
    bcrypt.compare(req.body.password, loginUser.password, function (err, result) {
        if(err) res.send("server error during login")
        if(result){
            res.send("you can login")
        }
        else{
            res.send("Email or password is Wrong")    

        }
    })
})

app.get("/logout", function (req, res) {
    res.cookie("token", "")
    res.redirect("/")
})

app.listen(port, () => {
    console.log(`running on ${port}`)
})



