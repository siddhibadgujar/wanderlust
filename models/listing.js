const mongoose = require("mongoose");
const { Schema } = mongoose; 
const Review = require("./review.js");

const listingSchema = new mongoose.Schema({
    title: {
        type : String,
        required: true
    },
    description: {
        type: String,
    },
    image:{
        url : {
          type : String,
          required : true,
        },    
        filename : {
          type : String,
          required : true,
        }     
    },
    price: {
        type: Number,
    },
    location: {
        type: String,
    },
    geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
   },
    country:{
        type: String,
    },
    category: {
  type: String,
  enum: [
    "Trending",
    "Rooms",
    "Iconic Cities",
    "Beaches",
    "Mountains",
    "Castles",
    "Camping",
    "Farms"
  ],
  required: true
},
amenities: [
    {
      type: String,
      enum: [
        "Wi-Fi",
        "TV",
        "Free parking on premises",
        "Smoking allowed",
        "Cleaning available during stay",
        "Kitchen",
        "Washing machine",
        "Air conditioning",
        "Hot water",
        "First aid kit"
      ]
    }
  ],
    owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
    },
    reviews : [
        {
            type:Schema.Types.ObjectId,
            ref:"Review"
        },
    ]
});

listingSchema.post("findOneAndDelete",async (listing) => {
    if(listing){
        let result = await Review.deleteMany({_id : {$in : listing.reviews}});
        console.log(result);
    }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;