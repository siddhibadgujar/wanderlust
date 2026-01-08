const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wonderLust");
  console.log("DB NAME:", mongoose.connection.db.databaseName);
  console.log("connected to DB");
}

const initDB = async () => {
  await Listing.deleteMany({});

  const ownerId = new mongoose.Types.ObjectId(
    "694127d5df8dd9727045562b"
  );

  const listings = initData.data.map((obj) => ({
    ...obj,
    owner: ownerId,   // ✅ REQUIRED
  }));
  console.log(listings.map(l => l.category));
  await Listing.insertMany(listings);
  console.log("Database initialized");
};

main().then(initDB);