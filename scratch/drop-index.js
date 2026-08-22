require("dotenv").config();
const mongoose = require("mongoose");

async function dropIndex() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB.");
    const collections = await mongoose.connection.db.collections();
    const usersCollection = collections.find((c) => c.collectionName === "users");
    
    if (usersCollection) {
      const indexes = await usersCollection.indexes();
      const hasEmailIndex = indexes.some(idx => idx.name === "email_1");
      if (hasEmailIndex) {
        await usersCollection.dropIndex("email_1");
        console.log("Successfully dropped 'email_1' index from users collection.");
      } else {
        console.log("Index 'email_1' not found on users collection.");
      }
    } else {
      console.log("Users collection does not exist.");
    }
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
    process.exit(0);
  }
}

dropIndex();
