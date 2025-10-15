import express from 'express';
import { connectDB } from './config/db.js';
import { person } from './models/person.js';



const app = express();
const port = process.env.PORT || 3000;



mongodb 
await connectDB()


// Middleware to parse JSON
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.send("Welcome to our project");
});

const users = []

// Auth 
// app.post('/register',async (req,res)=>{
//   const {username,password} = req.body
//   const hashPassword = await bcrypt.hash(password,10)
//   users.push({
//     username,
//     password:hashPassword
//   })
//   res.send('user resgister')
// })

// app.post('/login',async (req,res)=>{
//   const {username,password} = req.body
//   const user = users.find(u=> u.username === username)
//   if(!user || !(await bcrypt.compare(password,user.password))){
//     return res.send('Not Authorized')

//   }
//   const token = jwt.sign({username},'test#secret')
//   res.json(token)

// })


// app.get('/dashboard', (req,res)=>{
//   if (!req.session.user) {
//     return res.send('unauthorized')
    
//   }
//   res.send(`Welcome,${req.session.user}`)
// })




//saving data in mongodb
app.post('/person', async (req,res)=>{
   const {email,name,age} = req.body
   const newPerson = new person({
    name,
    age,
    email
   })
   await newPerson.save()
    console.log(newPerson)
   res.send("Person Added")
})

//updating data in mongodb
app.put('/person', async (req,res)=>{
   const {name} = req.body

   const personData = await person.find({name})
   console.log(personData)
   
   res.send("Person updates")
})

//deleting data
app.delete('/person/:id', async (req,res)=>{
  const {id} = req.params
  await person.findByIdAndDelete(id)
  res.send('User Deleted')

})


// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});