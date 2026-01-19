import Link from 'next/link'
import { FileX, ArrowLeft } from 'lucide-react'
import { Button, Card, CardContent } from '@/components/ui'

export default function PostNotFound() {
  return (
    <div className='flex min-h-[50vh] items-center justify-center p-4'>
      <Card className='w-full max-w-md'>
        <CardContent className='pt-6'>
          <div className='flex flex-col items-center text-center space-y-4'>
            <div className='rounded-full bg-muted p-3'>
              <FileX className='h-6 w-6 text-muted-foreground' />
            </div>
            <div className='space-y-2'>
              <h2 className='text-xl font-semibold'>Post Not Found</h2>
              <p className='text-sm text-muted-foreground'>
                This post doesn&apos;t exist or may have been deleted.
              </p>
            </div>
            <Link href='/posts'>
              <Button>
                <ArrowLeft className='h-4 w-4 mr-2' />
                Back to Posts
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
