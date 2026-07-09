import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Logger } from "./borrow.logger";
import { BorrowDto } from "./dto/borrow.dto";
import { PrismaService } from "src/prisma/prisma.service";



interface BorrowedBook{
    id: number;
    borrowDate: Date;
    returnDate: Date;
    returned: boolean,
    userId: number;
    bookId:number;

}

@Injectable()
export class BorrowService {
    constructor(private readonly logger:Logger, private readonly prisma: PrismaService){}



    private borrowed: BorrowedBook [] = [];

    
        async createBorrow(dto: BorrowDto){
            // return "Creating borrow"
           this.logger.log("creating borrow")
            const book = await this.prisma.book.findUnique({
                where:{id:dto.bookId}
            })

            if(!book){
                throw new NotFoundException("Book not found");
            }

            if(book.available === false){
                throw new BadRequestException("Book is not availabe");
            }

             const borrowBook = await this.prisma.borrow.create({
                data:{
                 ...dto,
                
                }
             })

             if(!borrowBook){
             throw new BadRequestException("Failed too create a borrow ");
             }

             return borrowBook
        }
    
    
        async getBorrowedBooks(){
        //  return "Borrowed books"

        const borrowedBooks = await this.prisma.borrow.findMany();

        if(!borrowedBooks.length){
            return []
        }
        return borrowedBooks
        }
    
     
        async getReturnedBooks(){
            this.logger.log("getting returned books")
           const returnedBooks = await this.prisma.borrow.findMany({
            where:{
                returned:true
            }            
           })
           if(!returnedBooks.length){
            return {message: "No returned books found"}
           }
           return returnedBooks
        }
   
     async   getBorrowedBooksByUserId(id:number){
        
            this.logger.log("getting borrowed books by user")
            const user = await this.prisma.user.findUnique({
                where:{
                    id:id
                }
            })
            if(!user){
                throw new NotFoundException("User not found")
            }

            const userBooks = await this.prisma.borrow.findMany({
                where:{
                    userId:id
                }
            })
            if(!userBooks.length){
                return {message: "No books found for this user"}
            }
            return userBooks
        }
    
        async getBorrowedBookById( id:number){
            // return "getting borrowed books by book id"
            this.logger.log("getting borrowed book by id")

            const book = await this.prisma.book.findUnique({
                where:{
                    id: id
                }
            })

            if(!book){
                throw new NotFoundException("Book not found")
            }

            const getBookBorrowerdBookByBookId = await this.prisma.borrow.findMany({
                where:{
                    bookId: id
                }
            })
            if(!getBookBorrowerdBookByBookId.length){
                return {message: "No borrowed bookd found by this id"}
            }

            return getBookBorrowerdBookByBookId
    
        }


       async updateReurndateOfBrrowedBook(id:number){

        const borrwedReturnForUpdate = await this.prisma.borrow.findUnique({
            where:{
                id:id
            }
        })
        if(!borrwedReturnForUpdate){
            throw new NotFoundException("Borrowd record not found")
        }

        const updateBorrowRecord = await this.prisma.borrow.update({
            where: {id: id},
            data: {
                returned: true,
                returnDate: new Date()
            }
        })
        if(!updateBorrowRecord){
            return {message: "Failed to update the date"}
        }
        return updateBorrowRecord

        }


      
}
