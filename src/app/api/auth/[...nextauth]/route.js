import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs";

import User from "@/models/User";
import connect from "@/libs/db";
import { signIn } from "next-auth/react";

export const authOptions = {
    // Configure one or more authOptions
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: {
                    label: "Email",
                    type: "text"
                },
                password: {
                    label: "Password",
                    type: "password"
                }
            },
            async authorize(credentials){
                
                try{

                    await connect();

                    const user = await User.findOne({email: credentials.email});

                    if(!user){
                        return null;
                    }

                    const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);
                    
                    if(!isPasswordCorrect){
                        return null;
                    }

                    return {
                        id: user._id.toString(),
                        email: user.email,
                        userType: user.userType
                    }

                }catch(error){
                    console.error("Authorize Error:", error);
                    throw new Error(error);
                }
            }
        })
    ],
    callbacks: {
        async signIn({user, account}){
            if(account?.provider == "credentials"){
                return true;
            }            
        }
    }
}

export const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };