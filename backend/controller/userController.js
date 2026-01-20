import Form from '../models/user.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'



// get:
 export const getData = async (req, res) => {
  try {
    const users = await Form.find();
    res.status(200).json({ message: "User Data", users });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};
// post:
 export const postData = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const form = await Form.findOne({ email });

    if (form) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const details = await Form.create({
      name,
      password: hashPassword,
      email,
    });

    const token = jwt.sign(
      { id: details._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      success: true,
      message: "User Created",
      token,
      user: details,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "internal server error" });
  }
};


// put:
 export const putData = async (req, res) => {
  try {
    const id = req.params.id;

    const updated = await Form.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "Updated successfully", updated });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};
// ================== DELETE USER ==================
 export const deleteData = async (req, res) => {
  try {
    const id = req.params.id;

    const removed = await Form.findByIdAndDelete(id);

    if (!removed) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

