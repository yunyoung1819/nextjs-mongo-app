import { connectDB } from "@/util/database";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json("Method Not Allowed");
  }

  const { title, content } = req.body;


}