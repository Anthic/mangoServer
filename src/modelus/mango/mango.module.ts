import { model, Schema } from "mongoose";
import { IMango } from "./mango.interface";

const mangoSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    varites: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    origin: { type: String, required: true, trim: true },
    season: { type: String, enum: ["summer", "winter"] },
    unit: { type: String, enum: ["kg", "ton", "grams"], default: "kg" },
  },
  { timestamps: true }
);
const Mango = model<IMango>("Mango", mangoSchema)
export default Mango;