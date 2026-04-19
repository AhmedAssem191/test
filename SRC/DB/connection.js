import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("blog_app2", "root", "", {
  host: "127.0.0.1",
  port: 3306,
  dialect: "mysql", // أو postgres / sqlite / mssql
});

export const connectDB = async () => {
  async function testConnection() {
    try {
      await sequelize.authenticate();
      console.log("✅ Connection has been established successfully.");
    } catch (error) {
      console.error("❌ Unable to connect to the database:", error);
    }
  }
 await testConnection();

};

export const syncTables = async () => {
  try {
    await sequelize.sync({force:false,alter:false});
    console.log("table in synced");
  } catch (error) {
    console.log("unable to sync to database", error.message);
  }
};

// testConnection();


