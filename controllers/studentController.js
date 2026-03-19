const Student = require("../models/studentModel")

// Add Student
exports.addStudent = async (req, res) => {
  try {
    const { name, email, className, phone, totalFee, paidAmount,dueAmount,status} = req.body

    // Quick validation
    if (!name || !email || !className || !phone || !totalFee || !paidAmount || !dueAmount || !status) {
      return res.status(400).json({ message: "All fields are required ❌" })
    }

    const student = new Student({
      name,
      email,
      className,
      phone,
      totalFee,
      paidAmount,
      image: req.file ? `${req.protocol}://{req.get("host")}/uploads/${req.file.filename}`:null,
      dueAmount,
      status

    })

    await student.save()
    res.status(201).json({ message: "Student added successfully ✅", student })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error ❌", error: err.message })
  }
}

// Update Student
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params
    const { name, email, className, phone, totalFee, paidAmount, dueAmount, status } = req.body

    const updateData = { name, email, className, phone, totalFee, paidAmount,dueAmount,status };

    if (req.file) {
      updateData.image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
      }


    const student = await Student.findByIdAndUpdate(id, updateData, { new: true })
    if (!student) return res.status(404).json({ message: "Student not found ❌" })

    res.json({ message: "Student updated successfully ✅", student })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error ❌", error: err.message })
  }
}

// delete student
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params
    const student = await Student.findByIdAndDelete(id);

    if (!student)
      return res.status(404).json({ message: "Student not found" })

    res.json({ message: "Student deleted successfully ✅", student })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error ❌", error: err.message })

  }
};

// get all Student

exports.getAllStudents = async (req, res) => {
  try {

    const students = await Student.find();

    res.json(students);
  }
  catch (err) {
    res.status(500).json({ message: "Server error ❌", error: err.message });
  }
}


exports.getStudentById = async (req, res) => {
  try {

    const { id } = req.params;
    const student = await Student.findById(id);
        if (!student)
      return res.status(404).json({ message: "Student not found" })

    res.json(student);
  }
  catch (err) {
    res.status(500).json({ message: "Server error ❌", error: err.message });

  }
}