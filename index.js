const express = require('express');
const path = require('path');
const app = express();
const userRouter = require('./routes/users');

// Middleware to parse JSON bodies
app.use(express.json());

// Add User Router
app.use('/api/v1/user', userRouter);

// Route for home page
app.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    res.status(500).send('Server Error');
});

// app.listen(process.env.PORT || 8081, () => {
//     console.log('Web Server is listening at port ' + (process.env.PORT || 8081));
// });

const PORT = process.env.PORT || 8082;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use(express.json());







