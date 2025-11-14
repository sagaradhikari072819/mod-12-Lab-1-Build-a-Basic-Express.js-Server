const express = require ('express')

const path = require('path')

const app = express();

const PORT = 4000;


//=====middleware =====
app.use(express.static(path.join(__dirname, 'public')))


// ====Routes ====

app.get("/", (request, response) => {
  console.log("\n URL: " + request.url);


});// this is called the request handler

app.get("/contact", (req, res) =>{
    res.sendFile(path.join(__dirname,'public','contact.html'))
} )  


app.listen(PORT, () => {
    console.log(`server running of port : ${PORT}`);
    
})