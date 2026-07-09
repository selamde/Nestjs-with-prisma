export class BorrowDto{
    id: number;
    borrowDate: Date;
    returnDate: Date;
    returned: boolean;
    userId:number;
    bookId:number;
}