const jwt = require("jsonwebtoken");

// This function creates a JWT token containing the user's ID.
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },                // Payload: What data you want to store in the token (here: userId)
    process.env.JWT_SECRET,       // Secret key to sign and verify the token (must be defined in .env)
    { expiresIn: "2d" }           // Token expires in 2 days
  );
};

module.exports = generateToken;
