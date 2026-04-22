import userModel from "../Model/userModule.js";
import auth from "../common/auth.js"
import nodemailer from "nodemailer"

const getUsers = async(req,res) => {
    try{
        let users = await userModel.find({},{password:0});

    res.status(200).send({message: "Users Fetched successfully", data: users});
    }
    catch(error){
        res.status(500).send({error: error.message || "Internal Server Error"});
    }
    
}

const createUser = async (req, res) => {
    try{
        let user = await userModel.findOne({email: req.body.email})
      
        if(!user){
            req.body.password = await auth.hashedPassword(req.body.password)
            await userModel.create(req.body)
            res.status(200).send({message: "User created successfully"})
        } 
        else
            res.status(401).send({message: `${req.body.email} already exists`})
    }
    catch(error){
        res.status(500).send({error: error.message || "Internal Server Error"});
    }
}

const loginUser = async (req, res) => {
    try{
        let user = await userModel.findOne({email: req.body.email})
        
        if(user){
            if(await auth.hashCompare(req.body.password, user.password)){
                const userRole = user.role ? user.role.toLowerCase() : '';
                if(userRole === 'admin') {
                    // Generate OTP
                    const otp = Math.floor(100000 + Math.random() * 900000).toString();
                    user.otp = otp;
                    user.otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
                    await user.save();

                    // Check for credentials
                    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
                        console.error("CRITICAL: SMTP credentials (EMAIL_USER/EMAIL_PASS) are missing in .env file.");
                        return res.status(500).send({ 
                            message: "Server configuration error: SMTP credentials missing. Please update your .env file.",
                            email_missing: true 
                        });
                    }

                    // Send Email
                    const transporter = nodemailer.createTransport({
                        service: 'gmail',
                        auth: {
                            user: process.env.EMAIL_USER,
                            pass: process.env.EMAIL_PASS
                        }
                    });

                    const mailOptions = {
                        from: process.env.EMAIL_USER,
                        to: 'shoaib7337r.k.o@gmail.com', // Hardcoded dispatch path based on requirement
                        subject: 'Prince Mens Wear - Admin Login Verification',
                        text: `Your Administration OTP is: ${otp}\nIt will expire in 5 minutes.`
                    };

                    try {
                        console.log(`Attempting to send OTP to: shoaib7337r.k.o@gmail.com from ${process.env.EMAIL_USER}`);
                        await transporter.sendMail(mailOptions);
                        console.log("OTP Email Sent Successfully");
                        return res.status(200).send({ message: "OTP sent to admin email", requireOtp: true, email: user.email });
                    } catch (error) {
                        console.error('Nodemailer Error Details:', error);
                        return res.status(500).send({ message: `Mail Error: ${error.message}. Ensure App Password is correct.` });
                    }
                }

                // Normal Login handling (bypass for standard users)
                console.log(`Access granted to normal role: ${user.role}`);
                let payload = {
                    id: user._id,
                    userName : user.name,
                    email: user.email,
                    role: user.role,
                }
                let token = await auth.createToken(payload)
                res.status(200).send({message: "Login Successfull",token,role:user.role,userName: user.name,
                                                                    email:user.email})
            }
            else{
                res.status(404).send({message: "Incorrect Password"})
            }
        }
        else{
            res.status(404).send({message: "User not found"})
        }
    }
    catch(error){
        res.status(500).send({error: error.message || "Internal Server Error"});
    }
}



const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) return res.status(404).send({ message: "User not found" });

        if (user.otp === otp && user.otpExpiry > Date.now()) {
            user.otp = null;
            user.otpExpiry = null;
            await user.save();

            let payload = {
                id: user._id,
                userName : user.name,
                email: user.email,
                role: user.role,
            };
            let token = await auth.createToken(payload);
            res.status(200).send({ message: "OTP Verified. Login Successful", token, role: user.role, userName: user.name, email: user.email });
        } else {
            res.status(400).send({ message: "Invalid or expired OTP." });
        }
    } catch (error) {
        res.status(500).send({ error: error.message || "Internal Server Error" });
    }
}

export default {
    getUsers,
    createUser,
    loginUser,
    verifyOtp
}