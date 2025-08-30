const express = require('express');
const app = express();
const port = 8000;

app.get('/', (req, res) => {
    res.send('<h2>Welcome to my server</h2><p>Listening on port ' + port + '</p>');
});


app.listen(port, () => {
    console.log(`Server is operational at http://localhost:${port}/`);
});
