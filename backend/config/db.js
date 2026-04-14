const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb://bvishakha690_db_user:MX0qPsx5c32YXXob@cluster0-shard-00-00.oxsmbee.mongodb.net:27017,cluster0-shard-00-01.oxsmbee.mongodb.net:27017,cluster0-shard-00-02.oxsmbee.mongodb.net:27017/mydb?ssl=true&replicaSet=atlas-l9jvru-shard-0&authSource=admin&retryWrites=true&w=majority");

    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

module.exports = connectDB;