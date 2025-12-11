import "dotenv/config"
import express from 'express';
const app = express();

const port = process.env.PORT || 3000
 app.use(express.json())
  
 let teas = []
 let nextid = 1

 // add a new tea

 app.post("/teas", (req, res)=>{
    const {name, price}= req.body
   const newTea={id: nextid++, name, price}
   teas.push(newTea)
   res.status(201).send(newTea)

 })

 // get all teas
 app.get("/teas", (req, res)=>{
    res.status(200).send(teas)
 })

 // get a single tea
 app.get("/teas/:id", (req, res)=>{
    const tea = teas.find(tea => tea.id == req.params.id)
    if(tea){
        res.status(200).send(tea)
    }else{
        res.status(404).send("Tea not found")
    }
 })

 //update a tea
 app.put("/teas/:id",(req,res)=>{
    const tea = teas.find(tea => tea.id == req.params.id)
    if(!tea){
        res.status(404).send("Tea not found")

    }

    const {name ,price}= req.body
    tea.name = name
    tea.price = price
    res.status(200).send(tea)

 })

 //delete a tea
 app.delete("/teas/:id",(req,res)=>{
    const index = teas.findIndex(t => t.id === parseInt(req.params.id))
    if(index === -1){
        res.status(404).send("Tea not found")
    }
    teas.splice(index,1)
    res.status(200).send("Tea deleted")

 })


app.listen(port,()=>{
    console.log(`Listening on port ${port}`)})