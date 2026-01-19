'use client'

import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Input, Alert } from '@/components/ui'
import { RichTextEditor } from '@/components/editor/RichTextEditor'
import { postSchema, PostFormData } from '@/lib/validations/postSchema'
import { Post } from '@/types/post'

interface PostFormProps {
  onSubmit: (data: PostFormData) => Promise<void>
  initialData?: Post
  isLoading?: boolean
  error?: string | null
  onClearError?: () => void
  submitLabel?: string
}

export function PostForm({
  onSubmit,
  initialData,
  isLoading = false,
  error,
  onClearError,
  submitLabel = 'Publish Post',
}: PostFormProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<PostFormData>({
    resolver: yupResolver(postSchema),
    defaultValues: {
      title: initialData?.title || '',
      body: initialData?.body || '',
    },
  })

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        body: initialData.body,
      })
    }
  }, [initialData, reset])

  const handleFormSubmit = async (data: PostFormData) => {
    await onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className='space-y-6'>
      {error && (
        <Alert variant='error' onDismiss={onClearError}>
          {error}
        </Alert>
      )}

      <Input
        label='Title'
        placeholder='Enter a compelling title for your post'
        error={errors.title?.message}
        {...register('title')}
      />

      <div className='space-y-1.5'>
        <label className='block text-sm font-medium text-foreground'>
          Content
        </label>
        <Controller
          name='body'
          control={control}
          render={({ field }) => (
            <RichTextEditor
              content={field.value}
              onChange={field.onChange}
              placeholder='Write your post content here...'
              error={errors.body?.message}
            />
          )}
        />
        {errors.body?.message && (
          <p className='text-sm text-destructive' role='alert'>
            {errors.body.message}
          </p>
        )}
      </div>

      <div className='flex justify-end gap-3 pt-4'>
        <Button type='submit' isLoading={isLoading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
