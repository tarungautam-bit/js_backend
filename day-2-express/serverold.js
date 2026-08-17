let http = require('http')

let server = http.createServer((req,res)=>{
 if(req.url==='/users'){
    res.end('Users Page')
 }
  if(req.url==='/home'){
    res.end('Home Page')
 } if(req.url==='/about'){
    res.end('About Page')
 }
  
})

server.listen(3000,()=>{console.log('server chalu hai')})