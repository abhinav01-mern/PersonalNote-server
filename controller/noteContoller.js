const Note = require("../models/noteModels")

const postNote = async (req, res) => {
    let {title,content,date } = req.body

    console.log(req.userId,"==userId");

     const note = await Note.create({user:req.userId,title, content, date });
    res.json({message:"added succesfully"});
    
}

const getNote = async (req, res)=>{
    const note = await Note.find({user:req.userId});
    res.json(note)
}


const deleteNote = async (req,res)=>{
    const note = await Note.findByIdAndDelete(req.params.id);
    res.json({message: " deleted"})

} 





const getSingleNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};





const getNoteUser = async (req, res) => {
  try {
    const note = await Note.find({ user: req.id });
    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch user note",
      error: error.message
    });
  }
};

const updatenote =  async(req,res) =>{
  console.log(req);

    const note = await Note.findByIdAndUpdate(req.params.id, req.body , {new:true}); 
    res.json({message:"updated succesfully" })

};




module.exports = {postNote,getNote,deleteNote,getSingleNote,getNoteUser,updatenote}
