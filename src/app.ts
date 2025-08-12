import express from 'express';
import bodyParser from 'body-parser';
import jwt from "jsonwebtoken";
import type { Express, Request, Response } from 'express';
import config from './config'
import authenticate from './middleware/authenticate';

const port = 8000;

const app: Express = express();

app.use(bodyParser.json());

app.get("/", (_req: Request, res: Response) => {
  res.send("Hello world");
});

app.post('/login', (req: Request, res: Response) => {
  const payload = {
    email: req.body.email,
  };
  
  try {
    const token = jwt.sign(payload, config.jwt.secret);

    const body = {
      email: req.body.email,
      token: token,
    };
    res.status(200).json(body);
  } catch (error) {
    throw new Error(`${error}`);
  }

});

app.get('/test', authenticate, (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Hello',
    authEmail: req.jwtPayload,
  })
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
})
