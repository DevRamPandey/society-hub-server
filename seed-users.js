require("dotenv").config({ path: "./.env" });
const mongoose = require("mongoose");
const { User } = require("./src/models/User");

const dummyUsers = [
  {
    name: "Anupam Admin",
    email: "admin@anupamapartment.com",
    password: "anupam123",
    role: "admin",
    phone: "+91 982000000",
    active: true
  },
  {
    name: "Ramesh Yadav",
    email: "supervisor@anupamapartment.com",
    password: "anupam123",
    role: "supervisor",
    phone: "+91 982137917",
    active: true
  },
  {
    name: "Shyam Singh",
    email: "guard@anupamapartment.com",
    password: "anupam123",
    role: "guard",
    phone: "+91 982275834",
    active: true
  },
  {
    name: "Nitin Bansal",
    email: "broker@anupamapartment.com",
    password: "anupam123",
    role: "broker",
    phone: "+91 982413751",
    active: true
  },
  {
    name: "Rajesh Sharma",
    email: "owner@anupamapartment.com",
    password: "anupam123",
    role: "owner",
    phone: "+91 982551668",
    active: true
  },
  {
    name: "Rahul Sharma",
    email: "tenant@anupamapartment.com",
    password: "anupam123",
    role: "tenant",
    phone: "+91 982689585",
    active: true
  }
];

const seedDB = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected.");

    for (const userData of dummyUsers) {
      const exists = await User.findOne({ email: userData.email });
      if (!exists) {
        await User.create(userData);
        console.log(`Created user: ${userData.email}`);
      } else {
        console.log(`User already exists: ${userData.email}`);
      }
    }
    
    console.log("Seeding complete.");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding:", error);
    process.exit(1);
  }
};

seedDB();
