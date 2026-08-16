import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/user.js";
import Blog from "./models/blog.js";

dotenv.config();

const sampleUsers = [
  { name: "Aarav Sharma", email: "aarav@wanderlog.com", password: "password123" },
  { name: "Priya Patel", email: "priya@wanderlog.com", password: "password123" },
  { name: "David Miller", email: "david@wanderlog.com", password: "password123" },
  { name: "Sophia Chen", email: "sophia@wanderlog.com", password: "password123" },
];

const sampleBlogs = [
  {
    title: "Chasing Sunrises: A Trek Through Meghalaya’s Living Root Bridges",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    authorEmail: "aarav@wanderlog.com",
    content: `Nestled deep within the mist-covered hills of Meghalaya lies Nongriat, a village accessible only by descending over 3,000 steep stone steps into a dense tropical rainforest. 

Our trek started at dawn from Tyrna village. The crisp mountain air was filled with the sound of rushing streams and distant bird calls. After two hours of continuous downhill trekking, the iconic Double Decker Living Root Bridge appeared through the jungle canopy.

Built over 200 years ago by the Khasi tribes using the aerial roots of Ficus elastica trees, these bio-engineered natural wonders grow stronger with time. Swimming in the crystal-clear turquoise natural pools beneath the bridge was an unforgettable reward. If you plan to visit, stay at least two nights in a local village homestay to truly absorb the serene hospitality of the Khasi people.`
  },
  {
    title: "Conquering the Himalayas: A Solo Backpacker's Diary in Himachal",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    authorEmail: "priya@wanderlog.com",
    content: `Trekking solo through the Spiti Valley is a humbling, soul-stirring experience. Cold desert mountains rise abruptly against indigo skies, punctuated by ancient monasteries perched precariously on high cliffs.

Starting from Manali via the Rohtang Pass, the landscape transforms dramatically into stark lunar terrain. In Kaza and Key Monastery, the warm butter tea offered by friendly monks provided comfort against the biting wind. 

Nighttime in Spiti is pure magic. With virtually zero light pollution, the Milky Way arches brightly across the sky. Solo travel here teaches resilience, mindfulness, and deep gratitude for the raw beauty of nature.`
  },
  {
    title: "Serengeti Safari Unfiltered: Wildlife Encounters at Dawn",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    authorEmail: "david@wanderlog.com",
    content: `Nothing prepares you for the sheer magnitude of Tanzania’s Serengeti National Park. At sunrise, golden light illuminates vast golden grasslands stretching infinitely to the horizon.

On our first morning safari drive, we witnessed thousands of wildebeests and zebras embarking on the Great Migration. Suddenly, our guide spotted a pride of lions resting under an acacia tree just meters away from our 4x4 vehicle.

The sounds of the African bush at night—distant hyena calls and the rustling savanna grass—are hauntingly beautiful. For anyone seeking a true connection with wild, untouched earth, a Serengeti safari is an absolute bucket list journey.`
  },
  {
    title: "Kyoto Whispers: Bamboo Groves & Ancient Tea Houses",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    authorEmail: "sophia@wanderlog.com",
    content: `Kyoto effortlessly bridges ancient traditions with peaceful natural landscapes. Arriving at the Arashiyama Bamboo Grove at 6:30 AM before tourist crowds arrived was the best decision of our trip. Standing amongst towering green bamboo stalks gently swaying in the morning breeze felt like entering another realm.

Later in Gion, we participated in an authentic Japanese tea ceremony led by a tea master. Every movement—from heating the water to whisking green matcha powder—was performed with deliberate grace. 

Kyoto teaches you the Japanese concept of "Wabi-Sabi"—finding profound beauty in simplicity, impermanence, and quiet moments.`
  },
  {
    title: "The Golden Hour in Cappadocia: Hot Air Balloons & Cave Valleys",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
    authorEmail: "aarav@wanderlog.com",
    content: `At 5:00 AM, as the first rays of dawn touched the surreal fairy chimneys of Cappadocia, Turkey, over 100 colorful hot air balloons began gently rising into the sky simultaneously.

From inside the balloon basket at 3,000 feet, the panoramic view of Rose Valley and Göreme felt like a scene straight out of a fantasy novel. Below, centuries-old cave dwellings carved into soft volcanic rock dotted the canyon floors.

Staying in an authentic cave hotel in Göreme and dining on traditional Turkish pottery kebabs under starlit nights made this one of the most romantic and visually stunning destinations in Western Asia.`
  },
  {
    title: "Coastal Wandering: Hidden Beaches & Cliffside Trails of South Goa",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    authorEmail: "priya@wanderlog.com",
    content: `Beyond the bustling night markets of North Goa lies a serene, tropical paradise in South Goa. Palolem, Agonda, and Butterfly Beach offer quiet golden sands fringed by swaying coconut palms.

Renting a scooter to explore winding coastal roads led us to hidden cliffside trails overlooking the Arabian Sea. Early morning kayaking at Palolem rewarded us with sightings of playful dolphins in the bay.

Dine on fresh spicy Goan fish curry, sip fresh coconut water, and watch breathtaking ocean sunsets every evening. South Goa is the ultimate sanctuary for slow, soul-nourishing travel.`
  }
];

export async function seedDatabase() {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fsd_project_db";
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
    }
    console.log("Connected to MongoDB for seeding...");

    // Create or find sample users
    const createdUsers = {};
    for (const uData of sampleUsers) {
      let user = await User.findOne({ email: uData.email });
      if (!user) {
        const hashedPassword = await bcrypt.hash(uData.password, 10);
        user = new User({ name: uData.name, email: uData.email, password: hashedPassword });
        await user.save();
        console.log(`Created sample user: ${uData.name}`);
      }
      createdUsers[uData.email] = user;
    }

    // Insert sample blogs if not already present
    let seededCount = 0;
    for (const bData of sampleBlogs) {
      const existing = await Blog.findOne({ title: bData.title });
      if (!existing) {
        const author = createdUsers[bData.authorEmail] || Object.values(createdUsers)[0];
        const newBlog = new Blog({
          title: bData.title,
          content: bData.content,
          image: bData.image,
          author: author._id,
          authorName: author.name,
        });
        await newBlog.save();
        console.log(`Seeded blog: "${bData.title}"`);
        seededCount++;
      }
    }

    if (seededCount > 0) {
      console.log(`Database successfully seeded with ${seededCount} new travel blogs! 🚀`);
    } else {
      console.log("All sample travel blogs are already present in the database.");
    }

  } catch (err) {
    console.error("Error seeding database:", err);
  }
}

// Run standalone if executed directly
if (process.argv[1] && process.argv[1].endsWith("seed.js")) {
  seedDatabase().then(() => {
    mongoose.disconnect();
    process.exit(0);
  });
}
