import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import type { Book } from './types';
import { useDispatch, useSelector } from 'react-redux';

interface Props {
  open: boolean;
  initial?: Partial<Book>;
  onClose: () => void;
  onSubmit: (data: {
    id?: string;
    title: string;
    author: string;
    year: number;
    category: string;
  }) => void;
}

const BookForm: React.FC<Props> = ({ open, initial = {}, onClose, onSubmit }) => {
  const [title, setTitle] = useState(initial.title ?? '');
  const [author, setAuthor] = useState(initial.author ?? '');
  const [year, setYear] = useState(initial.year ?? new Date().getFullYear());
  const [category, setCategory] = useState(initial.category ?? '');

  const [errors, setErrors] = useState<{ title?: string; author?: string; category?: string; year?: string }>({});

  useEffect(() => {
    setTitle(initial.title ?? '');
    setAuthor(initial.author ?? '');
    setYear(initial.year ?? new Date().getFullYear());
    setCategory(initial.category ?? '');
    setErrors({});
  }, [initial, open]);

  const books = useSelector((state: any) => state.book.books)
  const dispatch = useDispatch()


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let checkForm = false;
    const newErrors: { title?: string; author?: string; category?: string; year?: string } = {};

    if (!title.trim()) {
      newErrors.title = "Tên sách không được để trống";
      checkForm = true;
    }

    const isDuplicate = books.some(
      (s: any) => s.title.trim().toLowerCase() === title.trim().toLowerCase() && s.id !== initial.id
    );
    if (isDuplicate) {
      newErrors.title = "Tên sách đã tồn tại";
      checkForm = true;
    }

    if (!author.trim()) {
      newErrors.author = "Tên tác giả không được để trống";
      checkForm = true;
    }

    if (!category.trim()) {
      newErrors.category = "Thể loại sách không được để trống";
      checkForm = true;
    }

    const currentYear = new Date().getFullYear();
    if (year > currentYear) {
      newErrors.year = `Năm xuất bản không được lớn hơn ${currentYear}`;
      checkForm = true;
    }

    if (checkForm) {
      setErrors(newErrors);
      return;
    }

    const newBook: Book = {
      id: initial.id,
      title: title.trim(),
      author: author.trim(),
      year: Number(year),
      category: category.trim(),
    };

    onSubmit(newBook);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? 'Edit Book' : 'Add Book'}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
            error={!!errors.title}
            helperText={errors.title}
          />
          <TextField
            label="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            fullWidth
            error={!!errors.author}
            helperText={errors.author}
          />
          <TextField
            label="Year"
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            fullWidth
            error={!!errors.year}
            helperText={errors.year}
          />
          <TextField
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
            error={!!errors.category}
            helperText={errors.category}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {initial.id ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default BookForm;
