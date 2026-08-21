import { NextResponse } from "next/server";

import connect from "@/libs/db";
import Message from "@/models/Message";

export async function GET(){
    
    try{
        await connect();
        const message = await Message.find({});
        
        if(message.length === 0){
            return NextResponse.json({message: "No Message Found"},{status:404});
        }

        return NextResponse.json(message,{status: 200});
    }catch(error){
        console.log("Message GET Error :", error.message);
        return NextResponse.json({ message: error.message },{ status: 500 }); 
    }




    
}

export async function POST(request){

    try{
        await connect();
        const { customer_name, customer_email, customer_phone, subject, message_info } = await request.json();
        const message = await Message.create({customer_name, customer_email, customer_phone, subject, message_info});

        return NextResponse.json({message: "Your Message Has Been Sent", message},{status: 201});
    }catch(error){
        console.log("Message POST Error :", error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });           
    }
}