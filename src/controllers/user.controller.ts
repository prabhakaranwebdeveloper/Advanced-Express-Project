import { Request, Response } from "express";
import { createUserService } from "../services/user.service";

export const createUser = (req: Request, res: Response) => {
  const result = createUserService(req.body, req.file);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: result,
  });
};