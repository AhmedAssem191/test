import dotenv from "dotenv";
dotenv.config({ path: "./SRC/config/.env" });
import { userRouter, blogRouter } from "./modules/index.js";
import { connectDB, syncTables } from "./DB/connection.js";
import { UserModel } from "./DB/Models/user.model.js";
import { blogModel } from "./DB/Models/blog.model.js";

const bootstrap = async (app, express) => {
  app.use(express.json());
  await connectDB();
  await syncTables();
  app.use("/users", userRouter);
  app.use("/blogs", blogRouter);

  app.all("/*dummy", (req, res, next) => {
    res.status(404).json({ message: "Not Found Handler!!" });
  });
};
export default bootstrap;
