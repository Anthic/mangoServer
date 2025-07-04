// step 5: create mango - name, image, types of mangoes, price, stock, origin ,season
export interface IMango {
  name: string;
  varites: string;
  price: number;
  stock: number;
  origin: string;
  season: "summer" | "winter";
  unit: "kg" | "ton" | "grams";
}
