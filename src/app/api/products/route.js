import { NextResponse } from "next/server";

import connect from "@/libs/db";
import Product from "@/models/Product";

export async function GET(){
    try{
        await connect();
        const products = await Product.find({});

        if(products.length === 0){
            return NextResponse.json({message: "No Products Found"}, {status: 404})
        } 

        return NextResponse.json(products, {status: 200});
    }catch(error){
        console.log("GET Products Error :",error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });
    }
}

export async function POST(request){
    try{
        await connect();
        const { name, price, image, category, description, quantityInStock, stockStatus, unit } = await request.json();
        const product = await Product.create({name, price, image, category, description, quantityInStock, stockStatus, unit});

        return NextResponse.json({message: "New Product Created", product},{status: 201});
    }catch(error){
        console.log("POST Prouct Error :",error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });       
    }
}

export async function PUT(request){
    try{
        await connect();
        const { id, name, price, image, category, description, quantityInStock, stockStatus, unit } = await request.json();
        
        if (!id) {
            return NextResponse.json({ message: "Product ID is required" },{ status: 400 });
        }

        const updatedProduct = await Product.findByIdAndUpdate(id,{name, price, image, category, description, quantityInStock, stockStatus, unit}, {new: true, runValidators: true});

        if(!updatedProduct){
            return NextResponse.json({message:"Product Not Found"},{status:404});
        }

        return NextResponse.json({message: "Product Updated Successfully", product: updatedProduct},{status:200});
    }catch(error){
        console.log("PUT PRODUCT Error :",error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });       
    }
}

export async function DELETE(request){
    try{
        await connect();
        const { id } = await request.json();
    
        if (!id) {
            return NextResponse.json({ message: "Product ID Is Required" },{ status: 400 });
        }

        const deletedProduct = await Product.findByIdAndDelete(id);
        
        if(!deletedProduct){
            return NextResponse.json({message:"Product Not Found"},{status:404});
        }

        return NextResponse.json({message: "Product Deleted Successfully", product: deletedProduct},{status:200});
    }catch(error){
        console.log("DELETE Product Error :",error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });     
    }
} 