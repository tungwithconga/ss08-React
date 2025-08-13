class Book{
    number : number;
    title : string;
    author : string;
    year : number;
}
class textBook extends Book{
    grade: number;
}
class Comic extends Book{
    studio: string;
}
class Library<T>{
    book:T[] = [];
    addBook(book: T): void {
        this.book.push(book);
    }
    getBookById(id: number): T | undefined {
        return this.book.find(b => (b as any).number === id);
    }
    removeBook(id: number): void {
        this.book = this.book.filter(b => (b as any).number !== id);
    }
    updateBook(id: number, updatedBook: T): void {
        const index = this.book.findIndex(b => (b as any).number === id);
        if (index !== -1) {
            this.book[index] = updatedBook;
        }
    }
    listBooks(): T[] {
        return this.book;   
    } 
    findBooksByAuthorOrTitle(query: string): T[] {
        return this.book.filter(b => 
            (b as any).author.includes(query) || (b as any).title.includes(query)
        );
    }
    getTotalBooks(): number {
        return this.book.length;
    }
    findBooksByYear(year: number): T[] {
        return this.book.filter(b => (b as any).year === year);
    }
}

let library = new Library<Book>();
library.addBook({number: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925});
console.log(library.listBooks());
