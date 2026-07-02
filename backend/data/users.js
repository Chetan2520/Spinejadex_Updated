const bcrypt = require("bcryptjs");

const users = [
  {
    name: "Admin User",
    email: process.env.ADMIN_EMAIL || "admin@spinejadex.in",
    password: process.env.ADMIN_PASSWORD || "Spinejadex@2520",
    isAdmin: true,
  }, 
  {
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    isAdmin: false,
  },
];

// Helper to hash passwords before export
const hashPasswords = async () => {
  // Actually async at top level is annoying.
  // I will modify the seeder to loop and create users so middleware runs.
  return users;
};

module.exports = users;
