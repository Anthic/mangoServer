import { Request, Response } from "express";
import Mango from "./mango.module";

const postMango = async (req: Request, res: Response) => {
  try {
    const mangoData = await Mango.create(req.body);

    res.json({
      success: true,
      message: "Mango Created Successfully and add in database",
      mangoData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Mango doesnt Created Successfully and dosent add in database",
      error,
    });
  }
};

const getMango = async (req: Request, res: Response) => {
  try {
    const gettingMangos = await Mango.find();
    res.json({
      success: true,
      message: "Mango get Successfully ",
      gettingMangos,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Mango doesnt get Successfully ",
      error,
    });
  }
};

const getMangoById = async (req: Request, res: Response) => {
  try {
    const MangoId = req.params.MangoId;
    const gettingMango = await Mango.findById(MangoId);
    res.json({
      success: true,
      message: "Mango get by id Successfully ",
      gettingMango,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Mango doesnt get by id Successfully ",
      error,
    });
  }
};

const updateMango = async (req: Request, res: Response) => {
  try {
    const MangoId = req.params.MangoId;
    const updateMango = await Mango.findByIdAndUpdate(MangoId, req.body, {
      new: true,
      runValidators: true,
    });
    res.json({
      success: true,
      message: "Mango update  Successfully ",
      updateMango,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Mango doesnt updated Successfully ",
      error,
    });
  }
};

const deleteMango = async (req: Request, res: Response) => {
  try {
    const MangoId = req.params.MangoId;
    const deleteMango = await Mango.findByIdAndDelete(MangoId);
    res.json({
      success: true,
      message: "Mango deleted  Successfully ",
      updateMango,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Mango doesnt updated Successfully ",
      error,
    });
  }
};
export const mangoController = {
  postMango,
  getMango,
  getMangoById,
  updateMango,
  deleteMango
};
