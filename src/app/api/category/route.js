import { NextResponse } from "next/server";

// import formidable from "formidable";
import fs from 'fs'
import path from 'path'

import connect from "@/libs/db"; 
import Category from "@/models/Category";

export async function GET(){
    try{
        await connect();

        const category = await Category.find();
    
        // if(category.length === 0){
        //     return NextResponse.json({message: "No Category Found"}, {status: 404});
        // }

        return NextResponse.json(category, {status: 200});
    }catch(error){
        console.log("Category GET Error :", error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });  
    }
}

// export const config = {
//     api: {
//         bodyParser: false,
//     },
// };
 
export async function POST(request){
    try{
        await connect();

        const formData = await request.formData();

        const name = formData.get('category_name');
        const image = formData.get('category_image');

        if(!name || !image){
            return NextResponse.json({success: false, message: "Name and Image field is required"}, {status: 400});
        }

        if(image.size === 0){
            return NextResponse.json({success: false, message: "Please select an image"}, {status: 400});
        }

        // Upload in Folder: public/images/category
        const uploadDir = path.join(process.cwd(), "public","images","category");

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
        const imageUrl = `/images/category/${fileName}`;

        // const { name, image } = await request.json();
        const category = await Category.create({name, image: imageUrl});

        return NextResponse.json({success: true, message: "New Category Created", category},{status: 201});
    }catch(error){
        console.log("Category POST Error :", error.message);
        return NextResponse.json({ success: false, message: error.message },{ status: 500 });  
    }
}

export async function PUT(request){
    try{
        await connect();

        const formData = await request.formData();

        const id = formData.get("edit_category_id");
        const name = formData.get("edit_category_name");
        const image = formData.get("edit_category_image");

        const category = await Category.findById(id);

        if (!category) {
            return NextResponse.json(
                { message: "Category Not Found" },
                { status: 404 }
            );
        }

        // Keep the existing image by default
        let imagePath = category.image;

        // If an new image was selected
        if(image && image.size > 0){

            // Upload in Folder: public/images/category
            const uploadDir = path.join(process.cwd(), "public","images","category");            
        
            // Create folder if it doesn't exist
            if(!fs.existsSync(uploadDir)){
                fs.mkdirSync(uploadDir, { recursive: true });
            }    

            // Generate unique filename
            const extension = path.extname(image.name);
            const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;
            const filePath = path.join(uploadDir, fileName);   
            
            // Convert image to Buffer
            const buffer = Buffer.from(
                await image.arrayBuffer()
            );

            // Save new image
            fs.writeFileSync(filePath, buffer);

            // New image path for database
            imagePath = `/images/category/${fileName}`;

            // Delete old image
            if (category.image) {
                const oldImagePath = path.join(
                    process.cwd(),
                    "public",
                    category.image
                );

                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
        }
            
        

        const updatedCategory = await Category.findByIdAndUpdate(id, {name, image:imagePath},{new: true, runValidators: true});

        // if(!updatedCategory){
        //     return NextResponse.json({message: "Category Not Found"}, {status:404})
        // }

        return NextResponse.json({message: "Category Updated Successfully", updatedCategory}, {status: 200});

    }catch(error){
        console.log("Category PUT Error :", error.message);
        return NextResponse.json({ message: error.message },{ status: 500 });  
    }
}
