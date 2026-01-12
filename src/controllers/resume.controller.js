const connectDB = require("../db");
const { ObjectId } = require("mongodb");

exports.getAll = async (req, res) => {
  const db = await connectDB();
  const data = await db.collection("resume").find().toArray();
  res.json(data);
};

exports.create = async (req, res) => {
  const db = await connectDB();
  const result = await db.collection("resume").insertOne(req.body);
  res.json({ success: true, id: result.insertedId });
};

exports.update = async (req, res) => {
  const db = await connectDB();
  await db.collection("resume").updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: req.body }
  );
  res.json({ success: true });
};

exports.remove = async (req, res) => {
  const db = await connectDB();
  await db.collection("resume").deleteOne({
    _id: new ObjectId(req.params.id),
  });
  res.json({ success: true });
};