import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserService } from './user.service';




@Controller('user')
export class UserController {

    constructor(private readonly userServices:UserService){}

    @Post()
    createUser(@Body() CreateUserDto: CreateUserDto){

       return this.userServices.createUser(CreateUserDto)

    }
    @Get()
    getAllUsers(@Query('name') name: string): unknown{
     return this.userServices.getAllUser(name);
    }

    @Get(':id')
    getOneUser(@Param('id' ,ParseIntPipe) id:number):unknown{
        return this.userServices.getSingleUser(id)

    }
    @Put(':id')
    updateUser(@Param('id', ParseIntPipe

    ) id:number, @Body() UpdateUserDto: UpdateUserDto):unknown{
        return this.userServices.updateUser(id, UpdateUserDto)
    }
    @Delete(':id')
    removeUser(@Param('id', ParseIntPipe) id: number){
        return this.userServices.deleteUser(id)
    }

    
}
