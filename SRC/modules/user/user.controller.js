import { Router } from "express";
import * as userService from './user.service.js' 
const router=Router();

router.post('/signup',userService.signup)
export default router;