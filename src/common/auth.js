import bcrypt from 'bcrypt';
import 'dotenv/config.js';
import jwt from 'jsonwebtoken';

const hashedPassword = async(password) =>{
    try {
        const salt = await bcrypt.genSaltSync(Number(process.env.SALT))
        const hash = await bcrypt.hash(password,salt)
        return hash
    } 
    catch (error) {
        throw error
    }
}

const hashCompare = async(password,hashedPassword) =>{
    try{
        const compare = await bcrypt.compare(password,hashedPassword)
        return compare
    }
    catch(error) {
        throw error
    }
}

const createToken = async(payload) =>{
    try {
        return await jwt.sign(payload,process.env.SECRET_KEY,{expiresIn: '20h'})
    } 
    catch (error) {
        throw error
    }
}

const decodeToken = async(token) => {
    try {
       return await jwt.decode(token)
    } 
    catch (error) {
        throw error 
    }
}


 
const validate = async(req,res,next) =>{
    if(req.headers.authorization){
        try {
            let token = req.headers.authorization.split(" ")[1]
            let data = await jwt.verify(token, process.env.SECRET_KEY)
            if(Math.floor(Date.now()/1000) <= data.exp){
                next()
            }
            else{
                res.status(401).send({message:"Token Expired"})
            }
        } catch (error) {
            console.error("JWT Verification failed:", error.message);
            res.status(401).send({message:"Invalid Token"})
        }
    }
    else{
        res.status(401).send({message:"Token Not Found"})
    }
}

const adminGuard = async(req,res,next) =>{
    if(req.headers.authorization){
        try {
            let token = req.headers.authorization.split(" ")[1]
            let data = await jwt.verify(token, process.env.SECRET_KEY)
            if(data.role === 'admin' || data.role === 'Admin' || data.role === 'SuperUser'){
                next()
            }
            else{
                res.status(401).send({message:"Only Admin can access this"})
            }
        } catch (error) {
            console.error("JWT Admin Guard failed:", error.message);
            res.status(401).send({message:"Invalid Token"})
        }
    }
    else{
        res.status(401).send({message:"Token Not Found"})
    }
}

export default {
    hashedPassword,
    hashCompare,
    createToken,
    decodeToken,
    validate,
    adminGuard
}