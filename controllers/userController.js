import userModel from "../model/userModel.js";
import bcrypt from "bcrypt";
import JWT from "jsonwebtoken";

const registerController = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    //Validation
    if (!username || !email || !password) {
      return res.status(500).send({
        sucess: false,
        message: "All fields are required",
      });
    }

    // Check existing user
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(500).send({
        sucess: false,
        message: "User already exists",
      });
    }

    // Hash password before saving
    const salt = 12;
    const hashedPassword = await bcrypt.hash(password, salt);

    // If user doesn't exists then save it to DB
    const newUser = new userModel({
      username: username,
      email: email,
      password: hashedPassword,
    });
    await newUser.save();

    res.status(201).send({
      sucess: true,
      message: "User regestered sucessfully",
    });
  } catch (error) {
    console.log(`Error caused while regestering:  ${error}`);
    res.status(500).send({
      sucess: false,
      message: "Registering API",
    });
  }
};

//Login
const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Find user
    const user = await userModel.findOne({ email });
    if (!user) {
      console.log(user)
      return res.status(404).send({
        success: false,
        message: "Invalid Email or Password",
      });
    }
    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(500).send({
        success: false,
        message: "Invalid Credentials",
      });
    }

    //Generate JWT token
    const token = await JWT.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });


     res.status(200).send({
      success: true,
      message: "Login Sucessfully",
      token: token,
      user: {
        id: user._id,
        username: user.username, 
        email: user.email,
      },
    });
  } catch (error) {
    console.log(`Error caused while loggingIn: ${error}`);
    res.status(500).send({
      success: false,
      message: "Login api",
    });
  }
};

export { registerController, loginController };
