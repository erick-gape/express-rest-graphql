import express, { Application } from "express";

export class Server {
  private static instance: Server;
  public readonly app: Application;

  private constructor() {
    this.app = express();
    this.app.use(express.json());
  }

  public static getInstance(): Server {
    if (!Server.instance) {
      Server.instance = new Server();
    }
    return Server.instance;
  }
}
