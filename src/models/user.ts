import mongoose, { Schema, Document } from "mongoose";  // for Typescript.  

export interface Message extends Document {    // Interface is used for the defining the type of the data  
    content: string;
    createdAt: Date   //
}


const MessageSchema: Schema<Message> = new Schema({
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }

})


export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiry: Date;
    isVerify: boolean,
    isAcceptingMessage: boolean;
    messages: Message[]
}

const UserSchema: Schema<User> = new Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        trim: true,
        unique: true

    },
    email: {
        type: String,
        required: [true, "Email is Required"],
        unique: true,
        match: [/.+\@,..+/, "please use a valid email address"]    //regex 
    },
    password: {
        type: String,
        required: [true, "Password id required"],

    },
    verifyCode: {
        type: String,
        required: [true, "verify code is Required"],
    },
    verifyCodeExpiry: {
        type: Date,
        required: [true, "Verify code Expiry is required"],
    },
    isVerify: {
        type: Boolean,
        default: false,
    },
    isAcceptingMessage: {
        type: Boolean,
        default: true,
    },
    messages: [MessageSchema]
})

const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User", UserSchema)

export default UserModel;