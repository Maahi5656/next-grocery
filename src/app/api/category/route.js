import { NextResponse } from "next/server";

import connect from "@/libs/db";
import Category from "@/models/Category";

export async function GET(){
    try{
        await connect();
        const category = await Category.find({});
    
        if(category.length === 0){
            return NextResponse.json({message: "No Category Found"}, {status: 404})
        }

        return NextResponse.json(category, {status: 200});
    }catch(error){
        console.log("Category GET Error :", error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });  
    }
}

export async function POST(request){
    try{
        await connect();
        const { name, image } = await request.json();
        const category = await Category.create({name, image});

        return NextResponse.json({message: "New Category Created", category},{status: 201});
    }catch(error){
        console.log("Category POST Error :", error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });  
    }
}

export async function PUT(request){
    try{
        await connect();

        const {id, name, image} = await request.json();
        const updatedCategory = await Category.findByIdAndUpdate(id, {name, image},{new: true, runValidators: true});

        if(!updatedCategory){
            return NextResponse.json({message: "Category Not Found"}, {status:404})
        }

        return NextResponse.json({message: "Category Updated Successfully"}, {status: 200});

    }catch(error){
        console.log("Category PUT Error :", error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });  
    }
}

export async function DELETE(request){
    try{
        await connect();

        const {id} = await request.json();
        const deletedCategory = await Category.findByIdAndDelete(id);

        if(!deletedCategory){
            return NextResponse.json({message: "Category Not Found"}, {status: 404})
        }

        return NextResponse.json({message: "Category Deleted Successfully",category:deletedCategory}, {status: 200});

    }catch(error){
        console.log("Category DELETE Error :",error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });  
    }
}