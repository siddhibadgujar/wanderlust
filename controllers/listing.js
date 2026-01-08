const Listing = require("../models/listing");
const axios = require("axios");

const index = async (req, res) => {
    const allListings = await Listing.find({});
    res.locals.showSearch = true;
    res.render("listings/index.ejs", { allListings });
};

const renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

const showListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: { path: "author" }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }
    res.locals.showSearch = false;
    res.render("listings/show.ejs", { listing });
};

// const createListing = async (req, res) => {
//     try {
//         // 1️⃣ Get location from form
//         const location = req.body.listing.location;

//         // 2️⃣ Geocode location with OpenCage
//         const geoResponse = await axios.get(
//             "https://api.opencagedata.com/geocode/v1/json",
//             {
//                 params: {
//                     q: location,
//                     key: process.env.OPENCAGE_API_KEY,
//                     limit: 1
//                 }
//             }
//         );

//         const geometry = geoResponse.data.results[0]?.geometry;

//         if (!geometry) {
//             req.flash("error", "Could not geocode location. Please try again.");
//             return res.redirect("/listings/new");
//         }

//         // 3️⃣ Create new listing including geometry
//         const { path: url, filename } = req.file; // image from multer
//         const newListing = new Listing({
//             ...req.body.listing,      // title, description, location, price, country
//             owner: req.user._id,      // logged in user
//             image: { url, filename },
//             geometry: {
//                 type: "Point",
//                 coordinates: [geometry.lng, geometry.lat]
//             }
//         });
//         // 3️⃣ Extract category safely
//         let { category, ...otherFields } = req.body.listing;
//         if (Array.isArray(category)) category = category[0]; // ensure string
//         // 4️⃣ Save to DB
//         await newListing.save();

//         req.flash("success", "Listing created successfully!");
//         res.redirect("/listings");

//     } catch (e) {
//         console.log("Error in createListing:", e);
//         req.flash("error", "Something went wrong while creating listing.");
//         res.redirect("/listings/new");
//     }
// };

const createListing = async (req, res) => {
  try {
    // 0️⃣ Debug: log incoming form data
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);

    // 1️⃣ Extract listing info from the form
    const { listing } = req.body; 
    if (!listing) {
      req.flash("error", "Form data missing!");
      return res.redirect("/listings/new");
    }

    // 2️⃣ Validate that category exists
    if (!listing.category) {
      req.flash("error", "Category is required!");
      return res.redirect("/listings/new");
    }

    // 3️⃣ Geocode the location using OpenCage
    const geoResponse = await axios.get("https://api.opencagedata.com/geocode/v1/json", {
      params: {
        q: listing.location,
        key: process.env.OPENCAGE_API_KEY,
        limit: 1,
      },
    });

    const geometry = geoResponse.data.results[0]?.geometry;
    if (!geometry) {
      req.flash("error", "Could not geocode location. Please try again.");
      return res.redirect("/listings/new");
    }

    // 4️⃣ Prepare the image
    const { path: url, filename } = req.file; // multer

    // 5️⃣ Create the new listing
    const newListing = new Listing({
      ...listing, // title, description, location, price, country, category
      owner: req.user._id,
      image: { url, filename },
      geometry: {
        type: "Point",
        coordinates: [geometry.lng, geometry.lat],
      },
    });

    // 6️⃣ Save to DB
    await newListing.save();

    req.flash("Success", "Listing created successfully!");
    res.redirect("/listings");
  } catch (e) {
    console.error("Error in createListing:", e);
    req.flash("error", "Something went wrong while creating listing.");
    res.redirect("/listings/new");
  }
};

const editListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if(!listing){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings");
    }

    // let originalImageUrl = listing.image.url;
    // originalImageUrl = originalImageUrl.replace("/upload","/upload/h_300,w_250");
    let originalImageUrl;
    if(listing.image && listing.image.url){
        originalImageUrl = listing.image.url.replace("/upload","/upload/h_300,w_250");
    }
    res.render("listings/edit.ejs", { listing , originalImageUrl});
};

const updateListing = async (req, res) => {
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);
    const { id } = req.params;
    console.log(id);
    let listing = await Listing.findByIdAndUpdate(id, req.body.listing, {
        runValidators: true , new: true
    });
    console.log(listing);
    if(typeof req.file !== "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url , filename};
    await listing.save();
    }
    req.flash("Success", "Listing updated");
    res.redirect(`/listings/${id}`);
};


const deleteListing = async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);

    req.flash("success", "Listing deleted");
    res.redirect("/listings");
};

const searchListings = async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.redirect("/listings");
  }

  const listings = await Listing.find({
    $or: [
      { title: { $regex: q, $options: "i" } },
      { location: { $regex: q, $options: "i" } },
      { category: { $regex: q, $options: "i" } }
    ]
  });

  res.render("listings/index.ejs", { listings });
};
module.exports = {
    index,
    renderNewForm,
    showListing,
    createListing,
    editListing,
    updateListing,
    deleteListing,
    searchListings
};