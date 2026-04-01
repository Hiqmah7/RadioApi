const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.error("❌ MONGO_URI is not defined in .env");
    process.exit(1);
  }

  try {
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true
    };

    // Atlas SRV URI requires TLS
    if (mongoUri.startsWith("mongodb+srv://")) {
      options.tls = true;
      options.tlsAllowInvalidCertificates = false;
    }

    await mongoose.connect(mongoUri, options);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    console.error(
      "Make sure your Atlas IP whitelist includes your current IP and URI is correct."
    );
    process.exit(1);
  }
};

module.exports = connectDB;