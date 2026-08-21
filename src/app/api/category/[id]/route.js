import { NextResponse } from "next/server";


import fs from 'fs'
import path from 'path'

import connect from "@/libs/db";
import Category from "@/models/Category";

export async function GET(request, {params}){
    try{
        await connect();

        const {id} = await params;

        const category = await Category.findById(id);

        if(!category){
            return NextResponse.json({message: "Category Not Found"}, {status: 404});
        }

        return NextResponse.json(category, {status: 200});
    }catch(error){
        console.log("Category GET Error :", error.message);
        return NextResponse.json({message: error.message},{status: 500});          
    }
}

export async function DELETE(request, {params}){
    try{
        await connect();

        const {id} = await params;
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