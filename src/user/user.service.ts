import { Injectable, NotFoundException } from '@nestjs/common';
import { Logger } from './user.logger';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';





interface User{
    id:number
    name:string
    email:string
}

@Injectable()
export class UserService {
    
    constructor(private readonly logger:Logger, private readonly prisma: PrismaService){}

    private users: User[] = [
        {id:1, name:"selam", email:"selam@gmail.com" },
        {id:2, name:"hello", email:"hello@gmail.com" },
        {id:3, name:"hi", email:"hi@gmail.com" },
        {id:4, name:"how are you", email:"howareyou@gmail.com" },
        
    ];

    async getAllUser(name:string = ''){
        this.logger.log("Getting all users...")
   
    
    // try{
        const user = await this.prisma.user.findMany(
            
        {
            where: name ? {
            name:{contains:name.toLowerCase()}
        }
        : {},
    orderBy:{
        "id": "desc"
    }}
        );

    if(!user.length){
        throw new NotFoundException("User not found");
    }
      return user

    // }catch(e){
    //     throw new NotFoundException("Something went wrong");

    // }
        
}
    async getSingleUser(id:number){
        // this.logger.log(`Getting user with id: ${id}`)
        // return this.users.find((user)=> user.id === id)

        const user = await this.prisma.user.findUnique({
            where:{id:id}
        })
        if(!user){
            throw new NotFoundException("User not found")
        }
        return user
    }
     
   async createUser(dto:CreateUserDto){
        this.logger.log("Creating user...")
        // const newUser = {
        //     id: this.users.length +1,
        //     name: dto.name,
        //     email:dto.email
        // }
        // this.users.push(newUser)
        // return newUser
        const newUser = await this.prisma.user.create({
            data:{
                name: dto.name,
                email: dto.email
            }
        })

        if(!newUser){
            throw new Error("Failed to create a user")
        }
        return newUser
        
    }
    async updateUser(id:number, dto:UpdateUserDto){
        // this.logger.log(`Updating user with id: ${id}`)
        // const index = this.users.findIndex((user)=> user.id === id);

        // if(index === -1){
        //     return "User not found"
        // }
        // this.users[index] = {...this.users[index],...dto }
        // return this.users[index]

        const user = await this.prisma.user.findUnique({
            where:{id:id}
        });
        if(!user){
            throw new NotFoundException("User not found")
        }

        const updateUser = await this.prisma.user.update({
            where:{id: id},
            data:{
                ...dto,
            
            }
           
        })

        if(!updateUser){
            throw new Error("Failed to update the user")
        }

        return updateUser

    }

    async deleteUser(id:number){
        // this.logger.log("Deleting user...")
        // const index = this.users.findIndex((user)=> user.id === id);
        // if(index === -1){ 
        //     return {message: "User not found"}
        // }

        // this.users.splice(index,1)
        // return {message: "user deleted successfully"}
        const user = await this.prisma.user.findUnique({
            where:{id:id}
        })
        if(!user){
            throw new NotFoundException("User not found")
        }
        const deleteUser = await this.prisma.user.delete({
            where:{id:id}
        })

        if(!deleteUser){
            throw new Error("Failed to delete the user")
        }
        return {message: "User deleted successfully"}
    }

}
