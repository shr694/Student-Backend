const express = require("express")
const router = express.Router()
const { addStudent, updateStudent, deleteStudent, getAllStudents, getStudentById } = require("../controllers/studentController");
const upload = require("../config/multer");
const auth = require("../middleware/authMiddleware")



// POST student without image
router.post("/",upload.single("image"),auth, addStudent);

// Update student (still optional for later)
router.put("/:id",upload.single("image"),auth, updateStudent);

// delete student
router.delete("/:id", auth,deleteStudent)


// /get Student
router.get("/",auth,getAllStudents)
router.get("/:id",auth,getStudentById)
module.exports = router