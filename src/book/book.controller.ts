import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookService } from './book.service';
import { title } from 'process';

@Controller('book')
export class BookController {
    constructor(private readonly bookService: BookService){}

    @Post()
    createBook(@Body() CreateBookDto:CreateBookDto){
     return this.bookService.createBook(CreateBookDto)
    }
    @Get()
    getAllBooks(@Query('title') title:string):unknown{
      return this.bookService.getAllBooks(title)
    }
    @Get(':id')
    getOneBook(@Param('id', ParseIntPipe) id:number):unknown{
        return this.bookService.getSingleBook(id)

    }
    @Put(':id')
    updateBook(@Param('id', ParseIntPipe) id:number ,@Body() UpdateBookDto:UpdateBookDto):unknown{
        return this.bookService.updateBook(id, UpdateBookDto)
    }

    @Delete(':id')
    deleteBook(@Param('id', ParseIntPipe) id:number){
        return this.bookService.deleteBook(id)
    }
}
