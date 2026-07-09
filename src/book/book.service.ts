import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Logger } from './book.logger';
import { PrismaService } from 'src/prisma/prisma.service';


interface Book{
    id:number;
    title:string;
    author:string;
    isbn:string;
    available:boolean;
}

@Injectable()
export class BookService {


    //constructor injection
    constructor(private readonly logger:Logger, private readonly prisma: PrismaService){}

  private books: Book[] = [
    {id:1, title:"Harry potter", author: "lemma", isbn: "12345", available:true},
    {id:2, title:"The lord of the rings", author: " Lemma", isbn:"12346",available:true},
    {id:3, title:"The hobbit", author: "Lemma", isbn:"12347",available:false},
  ]

  async getAllBooks(title:string= ''){
    // this.logger.log("Getting all books...")
    // return this.books.filter((book)=> book.title.toLowerCase().includes(title))
   const books = await this.prisma.book.findMany({})
   if(!books.length){
     return {message: "No Books available"}

   }
   return books
  }

  async getSingleBook(id:number){
    this.logger.log(`Getting book with id: ${id}`)

    // return this.books.find((book) => book.id === id)

    const book = await this.prisma.book.findUnique({
      where: {id:id}
    })
    if(!book){
      return {message: "Book not found"}
    }
    return book

  }
 async createBook( dto: CreateBookDto){

    this.logger.log("Creaing book...")

    // const newBook = {
    //     id: this.books.length +1,
    //     title:dto.title,
    //     author:dto.author,
    //     isbn:dto.isbn,
    //     available: dto.available
    // }

    // this.books.push(newBook);

    // return newBook;

    const newBook = await this.prisma.book.create({
      data:{
    ...dto

      }
    })

    if(!newBook){
      throw new BadRequestException("Book not creates")
    }
     return newBook
    

  }
  
  async updateBook(id:number, dto:UpdateBookDto){

    // this.logger.log("Updating book...")
    
    // const index = this.books.findIndex((book)=> book.id === id);
    // if(index === -1){
    //     return "Book not found"
    // }

    // this.books[index] = {...this.books[index], ...dto}

    // return this.books[index]

    const book = await this.prisma.book.findUnique({
      where: {id:id}
    })

    if(!book){
      throw new NotFoundException("Book not found")
    }

    const updateBook = await this.prisma.book.update({
      where: {id:id},
      data:{
        ...dto
      }
    })

    if(!updateBook){
      throw new BadRequestException("Book not updated")
      // return {message: "Book not updated"}
    }

    return updateBook

    

  }
  async deleteBook(id:number){

  //  this.logger.log("Deleting book...")

  // const index = this.books.findIndex((book) => book.id === id)
  // if(index === -1){
  //   return "Book not found"
  // }

  // this.books.splice(index, 1);

  // return "Book deleted"

  const book = await this.prisma.book.findUnique({
    where:{id:id}
  })
  if(!book){
    throw new NotFoundException("Book not found")
  }

  const deleteBook = await this.prisma.book.delete({
    where:{id:id}
  })
  if(!deleteBook){
    throw new BadRequestException("Book not deleted")
  }

  return {message: "Book deleted"}

  }

}
