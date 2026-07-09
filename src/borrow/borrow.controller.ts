import { Body, Controller, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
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

    @Get('/returned')
    getReturnedBooks(){
        return this.borrowService.getReturnedBooks()
    }

    @Get('/user/:userId')
    getBorrowedBooksByUserId(@Param('userId', ParseIntPipe) userId:number){
        return this.borrowService.getBorrowedBooksByUserId(userId)
    }

    @Get('/book/:bookId')
    getBorrowedBookById(@Param('bookId', ParseIntPipe) bookId:number){
        return this.borrowService.getBorrowedBookById(bookId)
    }
      @Put(':id')
        updateRturnDate(@Param('id', ParseIntPipe) id: number){
            return this.borrowService.updateReurndateOfBrrowedBook(id)
        }


}
