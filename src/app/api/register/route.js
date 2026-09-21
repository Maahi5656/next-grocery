import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import connect from "@/libs/db";
import User from "@/models/User";

export async function POST(request){
    try{
        await connect();
        const { username, email, password } = await request.json();
        const existingUser = await User.findOne({email});

        if(existingUser){
            return NextResponse.json({message: "User With Similar Email Already Exist. Please Enter New Email"},{status: 400});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ username, email, password:hashedPassword, userType:"customer" });

        await newUser.save();

        return NextResponse.json({message:"New User Created"}, { status: 200 });

    }catch(error){
        console.log(error);

        return NextResponse({message: "Internal Server Error"},{
            status: 500,
        });
    }
}