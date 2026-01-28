import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const electrodomesticosRouter = express.Router();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

// POST → añadir electrodoméstico
electrodomesticosRouter.post("/", async (req, res) => {
  try {
    await client.connect();

    const db = client.db("dinapi");
    const collection = db.collection("electrodomesticos");

    const result = await collection.insertOne(req.body);

    res.status(201).json({
      message: "Electrodoméstico añadido con éxito",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET → obtener todos
electrodomesticosRouter.get("/", async (req, res) => {
  try {
    await client.connect();

    const db = client.db("dinapi");
    const electrodomesticos = await db
      .collection("electrodomesticos")
      .find()
      .toArray();

    res.json({
      message: "Lista de electrodomésticos",
      data: electrodomesticos,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET → obtener por ID
electrodomesticosRouter.get("/:id", async (req, res) => {
  try {
    await client.connect();

    const db = client.db("dinapi");
    const electrodomestico = await db
      .collection("electrodomesticos")
      .findOne({ _id: new ObjectId(req.params.id) });

    if (!electrodomestico) {
      return res.status(404).json({
        message: "Electrodoméstico no encontrado",
      });
    }

    res.json({
      message: "Electrodoméstico",
      data: electrodomestico,
    });
  } catch (error) {
    res.status(400).json({ message: "ID inválido" });
  }
});

// DELETE → borrar por ID
electrodomesticosRouter.delete("/:id", async (req, res) => {
  try {
    await client.connect();

    const db = client.db("dinapi");
    const result = await db
      .collection("electrodomesticos")
      .deleteOne({ _id: new ObjectId(req.params.id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: "Electrodoméstico no encontrado",
      });
    }

    res.json({
      message: "Electrodoméstico eliminado",
    });
  } catch (error) {
    res.status(400).json({ message: "ID inválido" });
  }
});

export default electrodomesticosRouter;
