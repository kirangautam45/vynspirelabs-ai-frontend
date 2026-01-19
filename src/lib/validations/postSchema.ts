import * as yup from 'yup';
import { stripHtml } from '../utils';

export const postSchema = yup.object({
  title: yup
    .string()
    .required('Title is required')
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title must be less than 100 characters'),
  body: yup
    .string()
    .required('Content is required')
    .test(
      'min-content',
      'Content must be at least 20 characters',
      (value) => {
        if (!value) return false;
        const plainText = stripHtml(value);
        return plainText.length >= 20;
      }
    )
    .test(
      'max-content',
      'Content must be less than 5000 characters',
      (value) => {
        if (!value) return true;
        const plainText = stripHtml(value);
        return plainText.length <= 5000;
      }
    ),
});

export type PostFormData = yup.InferType<typeof postSchema>;
