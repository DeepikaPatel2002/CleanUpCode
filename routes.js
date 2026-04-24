

const fs = require("fs");

const requestHandler = (req,res)=>{

         const url = req.url;
         const method = req.method;
    
    
         if(req.url==='/'){
    
             res.setHeader('Content-Type','text/html');
    
             res.end(`
                <form action="/message" method="POST">
                 <label>Name:</label>
                 <inpyt type ="text" name="username"></input>
                 <button type ="submit">Add</button>
                </form>
                
                `)
         }
    
          if(req.url==='/message'){
             
             let body =[];
    
             req.on("data",(chunks)=>{
                body.push(chunks);
             });
             req.on("end",()=>{
                let buffer = Buffer.concat(body);
                console.log(buffer);
    
    
                let formData = buffer.toString();
                 console.log(formData);
    
                 const formValues = formData.split('=')[1];
    
                 fs.writeFile('formValues.txt',formValues,(err)=>{
    
                     res.statusCode=302;
                     res.setHeader('Location','/');
                      res.end();
                 })
             })
          }
        }

        let anotherFunction=()=>{
             console.log("This is another function")
        }

        

        module.exports.handler=requestHandler;
        module.exports.testFunction=anotherFunction;