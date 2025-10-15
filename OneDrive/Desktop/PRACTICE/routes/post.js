import express from 'express'
// import { Router } from 'express'
const router = express.Router();
import useController from '../Controller/useController.js';


//get all users
router.get("/",usePost,getUsers)

//get users by ID
router.get("/:id", usePost, getUsersById)



export default router

