const { MongoClient } = require("mongodb");

const uri ="mongodb+srv://rajadurai:raja123@cluster-1.dyayygx.mongodb.net/?appName=Cluster-1";

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas!");
  } catch (err) {
    console.error("❌ Connection error:", err);
  }
}

run();
