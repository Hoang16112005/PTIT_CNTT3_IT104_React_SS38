import type { Book } from './types';
import BookItem from './BookItem';
import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteBook, getAllBook } from '../store/slices/bookSlice';

interface Props {
  books: Book[];
  onEdit: (b: Book) => void;
  onDelete: (id: string) => void;
}

const BookList: React.FC<Props> = ({ books, onEdit, onDelete }) => {
  if (books.length === 0) {
    return <div className="text-center text-gray-500 py-8">No books found</div>;
  }

  const dispatch = useDispatch()

  const handleDelete=(id:string)=>{
    if(confirm("Bạn có chắc muốn xóa sách này không?")){
      dispatch(deleteBook(id)).then(()=>dispatch(getAllBook())) //Xóa
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {books.map((b:any) => (
        <BookItem key={b.id} book={b} onEdit={onEdit} onDelete={()=>handleDelete(b.id)} />
      ))}
    </div>
  );
};

export default BookList;
