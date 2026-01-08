const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage for a relaxing getaway.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b"
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
    category: "Beaches",
    geometry: { type: "Point", coordinates: [-118.7798, 34.0259] },
    amenities:["Wi-Fi", "TV", "Free parking on premises", "Kitchen"]
  },
  {
    title: "Modern Loft in Downtown",
    description: "Stay in the heart of the city in this stylish loft apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },
    price: 1200,
    location: "New York City",
    country: "United States",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [-74.0060, 40.7128] },
    amenities:["Air conditioning", "Hot water", "Washing machine", "Cleaning available during stay"]
  },
  {
    title: "Mountain Retreat",
    description: "Unplug and unwind in this peaceful mountain cabin.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d"
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [-106.8175, 39.1911] },
    amenities:["Wi-Fi", "Smoking allowed", "First aid kit", "TV"]
  },
  {
    title: "Historic Villa in Tuscany",
    description: "Experience the charm of Tuscany in this beautifully restored villa.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [11.2558, 43.7696] },
    amenities:["Kitchen", "Air conditioning", "Free parking on premises"]
  },
  {
    title: "Secluded Treehouse Getaway",
    description: "Live among the treetops in this unique treehouse retreat.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4"
    },
    price: 800,
    location: "Portland",
    country: "United States",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-122.6765, 45.5231] },
    amenities:["Hot water", "Kitchen", "Smoking allowed", "First aid kit"]
  },
  {
    title: "Beachfront Paradise",
    description: "This beachfront condo offers the ultimate relaxation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9"
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
    category: "Beaches",
    geometry: { type: "Point", coordinates: [-86.8515, 21.1619] },
    amenities:["Wi-Fi", "TV", "Free parking on premises", "Kitchen"]
  },
  {
    title: "Luxury Penthouse with City Views",
    description: "Indulge in luxury living with panoramic city views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd"
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [-118.2437, 34.0522] },
    amenities:["Wi-Fi", "TV", "Cleaning available during stay", "Air conditioning"]
  },
  {
    title: "Private Island Retreat",
    description: "Have an entire island to yourself.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972"
    },
    price: 10000,
    location: "Fiji",
    country: "Fiji",
    category: "Beaches",
    geometry: { type: "Point", coordinates: [178.0650, -17.7134] },
    amenities:["Kitchen", "Air conditioning", "Free parking on premises"]
  },
  {
    title: "Modern Apartment in Tokyo",
    description: "Explore the vibrant city of Tokyo.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd"
    },
    price: 2000,
    location: "Tokyo",
    country: "Japan",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [139.6917, 35.6895] },
    amenities:["Wi-Fi", "Air conditioning", "TV", "Hot water"]
  },
  {
    title: "Luxury Villa in the Maldives",
    description: "Overwater villa with stunning ocean views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000"
    },
    price: 6000,
    location: "Maldives",
    country: "Maldives",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [73.2207, 3.2028] },
    amenities:["Free parking on premises", "Kitchen", "Washing machine", "First aid kit"]
  },
   {
    title: "Rustic Cabin by the Lake",
    description: "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [-120.0324, 39.0968] },
    amenities:["Wi-Fi", "TV", "Free parking on premises", "Kitchen"]
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description: "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [7.2272, 46.0963] },
    amenities:["Smoking allowed", "Cleaning available during stay", "Kitchen", "Washing machine"] 
  },
  {
    title: "Safari Lodge in the Serengeti",
    description: "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Serengeti National Park",
    country: "Tanzania",
    category: "Trending",
    geometry: { type: "Point", coordinates: [34.6857, -2.3333] },
    amenities:["Kitchen", "Air conditioning", "Free parking on premises"]
  },
  {
    title: "Historic Canal House",
    description: "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Amsterdam",
    country: "Netherlands",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [4.9041, 52.3676] },
    amenities:["Wi-Fi", "TV", "Free parking on premises", "Kitchen"]
  },
  {
    title: "Charming Cottage in the Cotswolds",
    description: "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Cotswolds",
    country: "United Kingdom",
    category: "Beaches",
    geometry: { type: "Point", coordinates: [-1.8333, 51.8333] },
    amenities:["Wi-Fi", "TV", "Hot water", "First aid kit"]
  },
  {
    title: "Historic Brownstone in Boston",
    description: "Step back in time in this elegant historic brownstone located in the heart of Boston.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Boston",
    country: "United States",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [-71.0589, 42.3601] },
    amenities:["Wi-Fi", "Air conditioning", "TV", "Hot water"]
  },
  {
    title: "Beachfront Bungalow in Bali",
    description: "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Bali",
    country: "Indonesia",
    category: "Beaches",
    geometry: { type: "Point", coordinates: [115.1889, -8.4095] },
    amenities:["Free parking on premises", "Kitchen", "Washing machine", "First aid kit"]
  },
  {
    title: "Mountain View Cabin in Banff",
    description: "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Banff",
    country: "Canada",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [-115.5708, 51.1784] },
    amenities:["Kitchen", "Air conditioning", "Free parking on premises"]
  },
  {
    title: "Art Deco Apartment in Miami",
    description: "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Miami",
    country: "United States",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [-80.1918, 25.7617] },
    amenities:["Wi-Fi", "TV", "Hot water", "First aid kit"]
  },
  {
    title: "Tropical Villa in Phuket",
    description: "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Phuket",
    country: "Thailand",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [98.3883, 7.8804] },
    amenities:["Smoking allowed", "Cleaning available during stay", "Kitchen", "Washing machine"]
  },
  {
    title: "Charming Farmhouse in Tuscany",
    description:
      "Experience rustic charm in this beautiful farmhouse surrounded by vineyards and rolling hills.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1599423300746-b62533397364?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Tuscany",
    country: "Italy",
    category: "Farms",
    geometry: { type: "Point", coordinates: [10.9916, 43.7711] },
    amenities:["Hot water", "Kitchen", "Smoking allowed", "First aid kit"]
  },
  {
    title: "Boutique Hotel in Paris",
    description:
      "Stay in style in this elegant boutique hotel located in the heart of Paris.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1718285552026-ec913034e39e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    price: 3000,
    location: "Paris",
    country: "France",
    category: "Trending",
    geometry: { type: "Point", coordinates: [2.3522, 48.8566] },
    amenities:["Air conditioning", "Hot water", "Washing machine", "Cleaning available during stay"]
  },
  {
    title: "Mountain Lodge in Swiss Alps",
    description:
      "Relax and enjoy breathtaking alpine views from this cozy mountain lodge.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2800,
    location: "Zermatt",
    country: "Switzerland",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [7.7491, 46.0207] },
    amenities:["Hot water", "Kitchen", "Smoking allowed", "First aid kit"]
  },
  {
    title: "Castle Stay in Bavaria",
    description:
      "Feel like royalty in this authentic Bavarian castle with historic charm.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1760887527639-ffbc35fafe2d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    price: 5000,
    location: "Bavaria",
    country: "Germany",
    category: "Castles",
    geometry: { type: "Point", coordinates: [10.4500, 51.1657] },
    amenities:["Free parking on premises", "Kitchen", "Washing machine", "First aid kit"]
  },
  {
    title: "Cozy Cabin in Norwegian Fjords",
    description:
      "Wake up to stunning fjord views in this warm and inviting cabin.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1732030991793-842a9c97d5d4?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    price: 1700,
    location: "Geiranger",
    country: "Norway",
    category: "Mountains",
    geometry: { type: "Point", coordinates: [7.2041, 62.1048] },
    amenities:["Wi-Fi", "Smoking allowed", "First aid kit", "TV"]
  },
  {
    title: "Glamping Tent in Arizona Desert",
    description:
      "Enjoy luxury camping in this fully equipped glamping tent in the desert.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Sedona",
    country: "United States",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-111.7609, 34.8697] },
    amenities:["Wi-Fi", "TV", "Free parking on premises", "Kitchen"]
  },
  {
    title: "Luxury Suite in Dubai Marina",
    description:
      "Experience ultra-modern luxury in this stunning Dubai Marina suite.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1694475218266-b93569487419?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    price: 4000,
    location: "Dubai Marina",
    country: "United Arab Emirates",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [55.1386, 25.0773] },
    amenities:["Air conditioning", "Hot water", "Washing machine", "Cleaning available during stay"]
  },
  {
    title: "Secluded Beach Hut in Philippines",
    description:
      "Relax in paradise in this charming hut right on a pristine beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Palawan",
    country: "Philippines",
    category: "Beaches",
    geometry: { type: "Point", coordinates: [117.7275, 9.8347] },
    amenities:["Smoking allowed", "Cleaning available during stay", "Kitchen", "Washing machine"]
  },
  {
    title: "Historic Mansion in Savannah",
    description:
      "Stay in a beautifully preserved mansion in the heart of historic Savannah.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    price: 2600,
    location: "Savannah",
    country: "United States",
    category: "Trending",
    geometry: { type: "Point", coordinates: [-81.0998, 32.0809] },
    amenities:["Wi-Fi", "Smoking allowed", "First aid kit", "TV"]
  },
  {
    title: "Traditional Ryokan in Kyoto",
    description:
      "Experience Japanese culture and hospitality in this traditional ryokan.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1723669629708-0de9b27820b5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    price: 2200,
    location: "Kyoto",
    country: "Japan",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [135.7681, 35.0116] },
    amenities:["Wi-Fi", "TV", "Hot water", "First aid kit"]
  },
];

module.exports = { data: sampleListings };