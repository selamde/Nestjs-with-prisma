import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { BorrowDto } from './dto/borrow.dto';
import { BorrowService } from './borrow.service';

@Controller('borrow')
export class BorrowController {
    constructor(private readonly borrowService:BorrowService ){}
    @Post()
    createBorrow(@Body() BorrowDto:BorrowDto){
        return this.borrowService.createBorrow(BorrowDto)
    }

    @Get()
    getBorrowedBooks(){
      return this.borrowService.getBorrowedBooks()
    }

    @Get(':id/return')
    getReturnedBooks(){
        return this.borrowService.getReturnedBooks()
    }

    @Get('/user/:userId')
    getBorrowedBooksByUserId(@Param('id') id:number){
        return "getting borrowed books by user"
    }

    @Get('/book/:bookId')
    getBorrowedBookById(@Param('id') id:string){
        return "getting borrowed books by book id"

    }


}
