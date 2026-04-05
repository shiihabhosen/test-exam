const dns = require('dns');dns.setServers(["1.1.1.1", "8.8.8.8"]);
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const registerUser = require('./controller/registrationController');
const allUser = require('./controller/userController');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const router = require('./routes/aouth');

// database connection
mongoose.connect('mongodb+srv://newuser:GbnQ6DMDJQxezfCt@cluster0.xeyfzz5.mongodb.net/examdbc?appName=Cluster0').then(()=>{
    console.log("databace connected")
})

// middlewares
app.use(express.json());


// routers

// database a  kivabe data pathaite hoi 
app.post('/register', registerUser )


// database theke data kibhabe data niye asha jai
app.get('/allusers', allUser )

// sawagger api documentation
 const options= {
    definition:{
        openapi: '3.0.0',
        info:{
            title: "this is my first api documentation",
            version: '1.0.0',
            description: "this is my first api documentation for learning purpose"
        },
        servers:[
            {
                url: 'http://localhost:4000'
            }
        ]
    },
    apis: ['.routes/*.js']
 }

 const specs = swaggerJsdoc(options);
 app.use('/auth', router);
 app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs))



// server create 
app.listen(4000, ()=>{
    console.log('Server is running ');
})