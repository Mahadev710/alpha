"use server";
import db from "@/lib/db";
import {currentUser} from "@clerk/nextjs/server";

export const onBoardUser = async()=>{
    try{
        const user=await currentUser();
        if(!user){
            return{
                success:false,
                error:"No authenticated user found",
            };
        }
        const {id,firstName,lastName,imageUrl,emailAddresses}=user;

        const fullName= firstName && lastName ?`${firstName} ${lastName}`:firstName || lastName || null;
        const email =emailAddresses[0]?.emailAddress || "";
        const newUser= await db.user.upsert({
            where:{
                clerkId:id,
            },
            update:{
                name:fullName,
                image:imageUrl|| null,
                email,
            },
            create:{
                clerkId:id,
                name:fullName,
                image:imageUrl || null,
                email,
            },
        });
        return{
            success:true,
            user:newUser,
            message:"User onboarded successfully",

        };
    }catch(error){
        console.error("❌ Error onboarding user:",error);

        return{
            success:false,
            error:"Failed to onboard user",
        };
    }

};
