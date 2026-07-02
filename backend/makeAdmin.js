const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const makeAllUsersAdmin = async () => {
  await connectDB();

  try {
    const result = await User.updateMany({}, { $set: { isAdmin: true } });
    console.log(`Updated ${result.modifiedCount} users to be admins.`);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

makeAllUsersAdmin();
