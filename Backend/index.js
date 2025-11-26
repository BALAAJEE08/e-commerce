const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const dotenv = require("dotenv").config()
const bodyParser = require("body-parser");


const app = express()

app.use(cors({ origin: "*" })); 

// Allow all origins or specify specific domains
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));


app.use(express.json());
app.use(bodyParser.json());



const PORT = process.env.PORT || 4000

//mongodb connection
console.log(process.env.MONGODB_URL)

mongoose.set("strictQuery",false);

mongoose.connect(process.env.MONGODB_URL)

.then(()=> console.log("connect to database"))
.catch((err) => console.log(err))

//signup

const userSchema = mongoose.Schema({
  firstName: String,
  lastName: String,
  email: {
    type: String,
    unique: true,
  },
  password: String,
  confirmPassword: String,
  image: String,
});



const userModel = mongoose.model("user", userSchema);

app.post("/signup", async (req, res) => {
  const { email } = req.body;

  try {
    const result = await userModel.findOne({ email: email });
    
    if (result) {
      // Email already registered
      return res.send({ message: "Email id is already registered", alert: false });
      
      
    } else {
      // Create a new user and save it
      const data = new userModel(req.body);
      await data.save();  // Await saving the data
      res.send({ message: "Successfully signed up", alert: true });
    }
  } catch (err) {
    // Handle errors
    console.error(err);
    res.status(500).send({ message: "Server error", alert: false });
  }
});

//login

app.post('/login', (req, res) => {
  const { email,password } = req.body;

//login sucess
  res.status(200).json({ message: 'Login successful!', alert: true, /* ... other data */ });
  
//login fail
  res.status(401).json({ message: 'Invalid credentials', alert: false });
});

//product section

const schemaProduct = mongoose.Schema({
    name : String,
    category : String,
    image : String,
    price : String,
    description : String
});

const productModel = mongoose.model("product",schemaProduct)

app.get("/",(req,res) => {
    res.send("server is running")
})
//save product in data base
//api

app.post("/uploadproduct", async (req, res) => {
    try {
      console.log(req.body);
      const product = new productModel(req.body);
      await product.save();
      res.status(201).send({ message: "Upload Successful" });
    } catch (error) {
      console.error(error);
      res.status(500).send({ message: "Error uploading product" });
    }
  });




app.get("/product",async(req,res) => {
    const data = await productModel.find({})
    res.send(JSON.stringify(data))
}) 

//About Page

const aboutPageData = {
  storeName: "Your Store Name",
  aboutContent: {
    header: "About [Your Store Name]",
    paragraphs: [
      "Welcome to [Your Store Name], a place where quality meets convenience! Since our founding, we’ve been passionate about providing our customers with the freshest and highest-quality food products available.",
      "Whether you're looking for fresh vegetables, organic produce, or specialty gourmet products, we've got it all. Our carefully curated selection is designed to cater to food lovers who care about what they eat. We’re proud to connect our community with wholesome food options that are not only nutritious but also delicious.",
      "With a focus on transparency, quality, and fast delivery, we’re here to transform the way you shop for groceries. At [Your Store Name], food is our passion and our customers are at the heart of everything we do."
    ],
    values: "We believe in sustainability, community support, and the importance of providing high-quality, affordable food. Our values are centered around ethical sourcing, environmental responsibility, and a commitment to customer satisfaction.",
    mission: "Our mission is to make healthy, fresh, and organic food more accessible to everyone. By partnering with local suppliers and offering convenient online shopping, we ensure our customers receive their orders swiftly and with the utmost care.",
    whyChooseUs: "We stand out because of our dedication to quality, our quick delivery system, and our unbeatable customer service. We go above and beyond to ensure every shopping experience with us is seamless, enjoyable, and tailored to your needs."
  },
  imageSrc: "https://cdn-icons-png.flaticon.com/512/2972/2972185.png"
};

// API endpoint to fetch About page data
app.get('/api/about', (req, res) => {
  res.json(aboutPageData);
});


//contact Page


  const contactSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
  });

const contactModel = mongoose.model("contact", contactSchema);


app.post("/contact", async (req, res) => {
  const { email } = req.body; 

  try {

    const result = await contactModel.findOne({ email: email });
    
    if (result) {
      
      return res.send({ message: "This email has already sent a message", alert: false });
    } else {
  
      const newContact = new contactModel(req.body);
      await newContact.save(); 
      res.send({ message: "Message sent successfully", alert: true });
    }
  } catch (error) {
    // 
    console.error(err);
    res.status(500).send({ message: "Server error", alert: false });
  }
});







  


app.listen(PORT,()=> console.log("server is running at port : " + PORT))