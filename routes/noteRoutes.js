const express = require("express");
const { postNote, getNote, deleteNote, putNote, getSingleNote, getNoteUser ,updatenote}  = require("../controller/noteContoller");
const protect = require("../middleware/authMiddleware");

const router = express.Router();


router.post("/",protect,postNote)
router.get("/",protect,getNote)
router.delete("/:id",deleteNote) 
router.put("/:id",updatenote) 
router.get("/single/:id",getSingleNote) 
router.get("/byuser",protect, getNoteUser) 








// router.get("/:id", async (req, res) => {
//   try {
//     const note = await Note.findById(req.params.id);
//     res.json(note);
//   } catch (err) {
//     res.status(500).json({ error: "Error fetching note" });
//   }
// });




module.exports = router;