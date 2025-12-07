import { MongoClient } from "mongodb";

const url = "mongodb+srv://admin:1234@cluster0.jeragmr.mongodb.net/?appName=Cluster0";

/** @type {Promise<import('mongodb').MongoClient>} */
let connectDB;

if (process.env.NODE_ENV === 'development') {
  if (!global._mongo) {
    global._mongo = new MongoClient(url).connect();
  }
  connectDB = global._mongo;
} else {
  connectDB = new MongoClient(url).connect();
}

export { connectDB };
