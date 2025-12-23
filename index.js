const express=require('express')
const cors=require('cors')
const port=process.env.PORT || 5000
const app=express()
require('dotenv').config()
app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('yeah this is server home page')
})


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.xnmo664.mongodb.net/?appName=Cluster0`;
 console.log(uri)
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
const productCollection=client.db('sZone').collection('products')
const userCollection=client.db('sZone').collection('users')
const equipmentCollection=client.db('sZone').collection('equipment')
const cartCollection=client.db('sZone').collection('cart')


app.get('/products', async (req, res) => {
  const cursor = productCollection.find()
  const result = await cursor.toArray()

  res.send(result)
})

app.get("/products", async (req, res) => {
  const { category } = req.query; // ?category=ball-sports

  const result = await productCollection.findOne({ title: category });

  res.json(result.products);
});

app.post("/users",async(req,res)=>{
const  user=req.body
const result=await userCollection.insertOne(user)
res.send(result)
})
app.get('/users',async(req,res)=>{
  const data=userCollection.find()
  const result = await data.toArray()
  res.send(result)
})
 app.post('/equipment',async(req,res)=>{
  const data=req.body
  const result=await equipmentCollection.insertOne(data)
  res.send(result)
 })
 app.get('/equipment',async(req,res)=>{
  const data=equipmentCollection.find()
  const result=await data.toArray()
  res.send(result)
 })
app.post('/addtocart',async(req,res)=>{
 const cart=req.body
  const result=await cartCollection.insertOne(cart)
  res.send(result)
})
app.get('/addtocart',async(req,res)=>{
  const data=cartCollection.find()
  const result=await data.toArray()
  res.send(result)
})
app.get('/cart/:userId', async (req, res) => {
  const result = await cartCollection
    .find({ userId: req.params.userId })
    .toArray();

  res.send(result);
});
  
 app.delete('/addtocart/:id', async (req, res) => {
  const id = req.params.id;

  const result = await cartCollection.deleteOne({
    _id: new ObjectId(id)
  });

  res.send(result);
});

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);




app.listen(port,()=>{
    console.log(`web is running port on ${port}`);
})