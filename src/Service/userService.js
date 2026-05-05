import userModel from "../Model/userModule.js";
import auth from "../common/auth.js"
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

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
    try {
        let user = await userModel.findOne({ email: req.body.email });

        if (user) {
            if (await auth.hashCompare(req.body.password, user.password)) {

                const userRole = user.role ? user.role.toLowerCase() : '';

                // ================= ADMIN LOGIN (WITH OTP) =================
                if (userRole === 'admin') {

                    // Generate OTP
                        console.log("STEP 1: Admin login reached");
    console.log("RESEND KEY:", process.env.RESEND_API_KEY ? "FOUND" : "MISSING");

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
    await user.save();

    try {
        console.log("STEP 2: Sending email via Resend");

        const response = await resend.emails.send({
            from: "Prince Mens Wear <onboarding@resend.dev>",
            to: "shoaib7337r.k.o@gmail.com",
            subject: "OTP Test",
            html: `<p>Your OTP: <b>${otp}</b></p>`
        });

        console.log("STEP 3: RESEND SUCCESS:", response);

        return res.status(200).send({
            message: "OTP sent to admin email",
            requireOtp: true,
            email: user.email
        });

    } catch (error) {
        console.error("STEP 3: RESEND ERROR:", error);

        return res.status(500).send({
            message: "Email failed",
            error: error.message
        });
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