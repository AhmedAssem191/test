import { Router } from "express";
import * as blogService from './blog.service.js' 
const router=Router();

router.get('/',blogService.getAllBlog)



export default router;