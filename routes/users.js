const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const routerUser = express.Router();

// 
// Return all details from user.json file to client as JSON format
routerUser.get('/profile', async (req, res, next) => {
    try {
        const data = await fs.readFile(path.join(__dirname, '../user.json'));
        res.json(JSON.parse(data));
    } catch (err) {
        next(err);
    }
});

// Modify /login router to accept username and password as JSON body parameter
routerUser.post('/login', async (req, res, next) => {
    try {
        
        console.log('Request body:', req.body); 

        const { username, password } = req.body;
        const data = await fs.readFile(path.join(__dirname, '../user.json'));
        const user = JSON.parse(data);

        if (user.username !== username) {
            return res.json({
                status: false,
                message: "User Name is invalid"
            });
        }

        if (user.password !== password) {
            return res.json({
                status: false,
                message: "Password is invalid"
            });
        }

        res.json({
            status: true,
            message: "User Is valid"
        });
    } catch (err) {
        next(err);
    }
});

// Modify /logout route to accept username as parameter
routerUser.get('/logout/:username', (req, res) => {
    const { username } = req.params;
    res.send(`<b>${username} successfully logout.</b>`);
});

module.exports = routerUser;