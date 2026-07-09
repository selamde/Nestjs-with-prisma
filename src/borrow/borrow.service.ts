import { Injectable } from "@nestjs/common";
import { Logger } from "./borrow.logger";
import { BorrowDto } from "./dto/borrow.dto";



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
    constructor(private readonly logger:Logger){}



    private borrowed: BorrowedBook [] = [];

    
        async createBorrow(dto: BorrowDto){
            return "Creating borrow"
        }
    
    
        getBorrowedBooks(){
         return "Borrowed books"
        }
    
     
        getReturnedBooks(){
            return "Returned books"
        }
   
        getBorrowedBooksByUserId(id:number){
            return "getting borrowed books by user"
        }
    
        getBorrowedBookById( id:number){
            return "getting borrowed books by book id"
    
        }
}
