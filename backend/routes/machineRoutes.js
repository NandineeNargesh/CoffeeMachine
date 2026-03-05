const express = require('express');
const router = express.Router();
const Machine = require('../models/Machine'); 
const multer = require('multer');
const fs = require('fs');

// Safety Check: Agar uploads folder nahi hai toh ye code bana dega
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// 1. Image Storage Setting
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage });

// 2. Add Machine Route (MUST HAVE upload.single)
router.post('/add', upload.single('image'), async (req, res) => {
  try {
    // Multer req.body ko populate karta hai
    const { name, price, requestedBy } = req.body;
    
    const newMachine = new Machine({
      name,
      price,
      requestedBy,
      machineStatus: 'New', 
      imageUrl: req.file ? `/uploads/${req.file.filename}` : "" 
    });

    const savedMachine = await newMachine.save();
    console.log("✅ Machine Saved:", savedMachine);
    res.status(201).json(savedMachine);
  } catch (err) {
    console.error("❌ Backend Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 2. Saari Machines dekhne ka rasta (GET Request)
router.get('/all', async (req, res) => {
    try {
        
        const role = req.headers.role; 
        let query = {};
        if (role === 'Guest') query = { machineStatus: 'Approved' };
        
        const machines = await Machine.find(query);
        res.json(machines);
    } catch (err) { res.status(500).json(err); }
});

//
router.patch('/approve/:id', async (req, res) => {
    try {
        const { role, action } = req.body;
        const machine = await Machine.findById(req.params.id);

        if (role === 'Level 1' && action === 'Approve') {
            machine.machineStatus = 'Level 1 Approved';
            // Email to Level 2
            await sendApprovalEmail('level2@hosho.com', 'Machine Pending for Level 2', `Machine ${machine.name} has been approved by Level 1.`);
        } 
        else if (role === 'Level 2' && action === 'Approve') {
            machine.machineStatus = 'Approved';
            // Final Approval Email to Admin/Requester
            await sendApprovalEmail(machine.requestedBy, 'Machine Approved!', `Your machine ${machine.name} is now officially approved.`);
        }

        const updatedMachine = await machine.save();
        res.status(200).json(updatedMachine);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// DELETE Machine Route
router.delete('/delete/:id', async (req, res) => {
  try {
    const machineId = req.params.id;
    console.log("Attempting to delete machine with ID:", machineId);
    
    const deletedMachine = await Machine.findByIdAndDelete(machineId);
    
    if (!deletedMachine) {
      return res.status(404).json({ message: "Machine not found" });
    }

    res.status(200).json({ message: "Machine deleted successfully" });
  } catch (err) {
    console.error("Delete Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;