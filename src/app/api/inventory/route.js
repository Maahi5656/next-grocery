import { NextResponse } from "next/server";

import path from 'path'
import fs from 'fs'

import connect from "@/libs/db";
import Product from "@/models/Product";

export async function GET(){
    try{
        await connect();
        const products = await Product.find();
        
        console.log(products);

        return NextResponse.json(products, {status:200});

    }catch(error){
        console.log("Product GET Error: ", error.message);
        return NextResponse.json({message: error.mesaage},{status: 500});
    }
}

export async function POST(request){
    try{

        await connect();

        let status=null;
        const formData = await request.formData();

        const name = formData.get('product_name');
        const image = formData.get('product_image');
        const price = Number(formData.get('product_price'));
        const discountValue = Number(formData.get('product_discount'));
        const netPrice = Number(formData.get('product_net_price'));
        const stockQuantity = Number(formData.get('product_quantity'));
        const category = formData.get('product_category');
        const description = formData.get('product_desciption');
        const unitName = formData.get('unit_name');
        const unitAbbreviation = formData.get('unit_abbreviation');

        if(stockQuantity === 0){
            status = "Out of Stock"
        }else if(stockQuantity<=20){
            status = "Low on Stock"
        }else if(stockQuantity > 20){
            status = "In Stock"
        }

        if(!name || !image || price<=0 || discountValue<0 || stockQuantity<0 || !category || !description){
            return NextResponse.json({success: false, message: "Some Input Fields Are Missing. All The Input Fields Are Required"}, {status: 400});
        }

        if(image.size === 0){
            return NextResponse.json({success: false, message: "Please select an image"}, {status: 400});
        }

        // Upload in Folder: public/images/product
        const uploadDir = path.join(process.cwd(), "public", "images", "product");

        // Create directory if it doesn't exist
        if(!fs.existsSync(uploadDir)){
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        // Generate unique filename
        const extension = path.extname(image.name);
        const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;
        const filePath = path.join(uploadDir, fileName);

        // Convert uploaded file to Buffer
        const buffer = Buffer.from(await image.arrayBuffer());

        // Save image
        fs.writeFileSync(filePath, buffer);

        // Path that will be stored in MongoDB
        const imageUrl = `/images/product/${fileName}`;   
        
        const product = await Product.create({
            name, 
            image: imageUrl, 
            original_price: price,
            discount_price: discountValue, 
            net_price: netPrice, 
            category, 
            description,
            quantityInStock: stockQuantity,
            stockStatus: status,
            units: {
                name: unitName,
                abbreviation: unitAbbreviation
            }    
        });

        return NextResponse.json({success: true, message: "New Product Created", product},{status: 201});

    }catch(error){
        console.log("Product POST Error: ", error.message);
        return NextResponse.json({message: error.mesaage},{status: 500});
    }
}

export async function PUT(request){
    try{
        await connect();

        let status=null;
        const formData = await request.formData();

        const id = formData.get('edit_product_id')
        const image = formData.get('edit_product_image');
        const name = formData.get('edit_product_name');
        const original_price = Number(formData.get('edit_product_price'));
        const discount_price = Number(formData.get('edit_product_discount'));
        const net_price = Number(formData.get('edit_product_net_price'));
        const category = formData.get('edit_product_category');
        const description = formData.get('edit_product_desciption');
        const quantityInStock = Number(formData.get('edit_product_quantity'));
        const unitName = formData.get('edit_unit_name');
        const unitAbbreviation = formData.get('edit_unit_abbreviation');

        if(quantityInStock === 0){
            status = "Out of Stock"
        }else if(quantityInStock <= 20){
            status = "Low on Stock"
        }else if(quantityInStock > 20){
            status = "In Stock"
        }

        if(!name || original_price<=0 || discount_price<0 || quantityInStock<0 || !category || !description || !unitName || !unitAbbreviation){
            return NextResponse.json({success: false, message: "Some Input Fields Are Missing. All The Input Fields Are Required"}, {status: 400});
        }

        const product = await Product.findById(id);

        if(!product){
            return NextResponse.json(
                { message: "Product Not Found" },
                { status: 404 }
            );            
        }

        // Keep the existing image by default
        let imagePath = product.image;

        if(image && image.size > 0){
            // Upload in Folder: public/images/product
            const uploadDir = path.join(process.cwd(), "public", "images", "product");

            // Create directory if it doesn't exist
            if(!fs.existsSync(uploadDir)){
                fs.mkdirSync(uploadDir, { recursive: true });
            }

            // Generate unique filename
            const extension = path.extname(image.name);
            const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;
            const filePath = path.join(uploadDir, fileName);

            // Convert uploaded file to Buffer
            const buffer = Buffer.from(await image.arrayBuffer());

            // Save image
            fs.writeFileSync(filePath, buffer);

            // Path that will be stored in MongoDB
            imagePath = `/images/product/${fileName}`;   

            // Delete old image
            if (product.image) {
                const oldImagePath = path.join(
                    process.cwd(),
                    "public",
                    product.image
                );
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            id, 
            {
                image: imagePath, 
                name, 
                original_price, 
                discount_price, 
                net_price, 
                category, 
                description, 
                quantityInStock, 
                stockStatus: status,
                units:{
                    name: unitName, 
                    abbreviation: unitAbbreviation
                }
            },{new: true, runValidators: true}
        );

        return NextResponse.json({message: "Product Updated Successfully", updatedProduct}, {status: 200});

    }catch(error){
        console.log("Product PUT Error: ", error.message);
        return NextResponse.json({message: error.message},{status: 500});
    }
}