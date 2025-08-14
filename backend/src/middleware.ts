import type { NextFunction } from "express";
import type { Request, Response } from "express";
import { JWT_SECRET } from "./config.js";
import jwt from "jsonwebtoken";

// ...existing code...
// ...existing code...
export const userMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers["authorization"];
    if (!header) {
        return res.status(401).json({ message: "Missing authorization header" });
    }

    try {
        const decoded = jwt.verify(header, JWT_SECRET) as { id: string };
    //  @ts-ignore
        req.userId = decoded.id;
        next();
    } catch (err) {
        res.status(401).json({ message: "Unauthorized User" });
    }
};