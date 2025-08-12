import jwt from 'jsonwebtoken';
import config from '../config';
import type { Request, Response, NextFunction } from 'express';

declare module 'express-serve-static-core'{
  interface Request {
    jwtPayload? :string | jwt.JwtPayload;
  }
}

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: 'Token missing' })
    }
    const decoded = jwt.verify(token, config.jwt.secret);
    console.log(decoded);
    req.jwtPayload = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Not authenticated'
    })
  }
}

export default authenticate;

