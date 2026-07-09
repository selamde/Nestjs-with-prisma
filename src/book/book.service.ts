import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Logger } from './book.logger';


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
    constructor(private readonly logger:Logger){}

  private books: Book[] = [
    {id:1, title:"Harry potter", author: "lemma", isbn: "12345", available:true},
    {id:2, title:"The lord of the rings", author: " Lemma", isbn:"12346",available:true},
    {id:3, title:"The hobbit", author: "Lemma", isbn:"12347",available:false},
  ]

  getAllBooks(title:string= ''){
    this.logger.log("Getting all books...")
    return this.books.filter((book)=> book.title.toLowerCase().includes(title))

  }
  getSingleBook(id:number){
    this.logger.log(`Getting book with id: ${id}`)

    return this.books.find((book) => book.id === id)

  }
  createBook( dto: CreateBookDto){

    this.logger.log("Creaing book...")

    const newBook = {
        id: this.books.length +1,
        title:dto.title,
        author:dto.author,
        isbn:dto.isbn,
        available: dto.available
    }

    this.books.push(newBook);

    return newBook;
    

  }
  updateBook(id:number, dto:UpdateBookDto){

    this.logger.log("Updating book...")
    
    const index = this.books.findIndex((book)=> book.id === id);
    if(index === -1){
        return "Book not found"
    }

    this.books[index] = {...this.books[index], ...dto}

    return this.books[index]

  }
  deleteBook(id:number){

   this.logger.log("Deleting book...")

  const index = this.books.findIndex((book) => book.id === id)
  if(index === -1){
    return "Book not found"
  }

  this.books.splice(index, 1);

  return "Book deleted"

  }

}
