import express from 'express';
import bootstrap from './SRC/app.controller.js'
const app= express();
const port=process.env.PORT ||4500
bootstrap(app,express);


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});