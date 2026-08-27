import { NextResponse } from "next/server";

import path from 'path'
import fs from 'fs'

import connect from "@/libs/db";
import Product from "@/models/Product";
// import { DELETE } from "../../products/route";

export async function GET(request, {params}){
    try{
        await connect();

        const {id} = await params;

        const product = await Product.findById(id);

        if(!product){
            return NextResponse.json({message: "Product Not Found"}, {status: 404});
        }

        return NextResponse.json(product, {status: 200});
    }catch(error){
        console.log("Product GET Error :", error.message);
        return NextResponse.json({message: error.message},{status: 500});   
    }

}

export async function DELETE(request, {params}){
    try{
        await connect();

        const {id} = await params;
        
        const deletedProduct = await Product.findByIdAndDelete(id);

        if(!deletedProduct){
            return NextResponse.json({message: "Product Not Found"}, {status: 404});
        }

         return NextResponse.json({message: "Product Deleted Successfully",product:deletedProduct}, {status: 200});

    }catch(error){
        console.log("Product DELETE Error :",error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });  
    }

}  