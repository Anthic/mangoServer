import { Request, Response } from "express";
import User from "./user.module";

export const registerUser = async (req: Request, res: Response) => {
  const playLoad = req.body;
  const user = new User(playLoad);
  const data = await user.save();
  res.json({
    success: true,
    message: "User registered successfully",
    data: data,
  });
};
export const getUser = async (req: Request, res: Response) => {
 
  const data = await User.find()
  res.json({
    success: true,
    message: "User retrieved successfully",
    data: data,
  });
};
