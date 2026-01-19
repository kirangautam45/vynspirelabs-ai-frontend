'use client'

import { Editor } from '@tiptap/react'
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Link as LinkIcon,
  Unlink,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCallback, useState } from 'react'

interface MenuBarProps {
  editor: Editor | null
}

interface MenuButtonProps {
  onClick: () => void
  isActive?: boolean
  disabled?: boolean
  title: string
  children: React.ReactNode
}

function MenuButton({
  onClick,
  isActive = false,
  disabled = false,
  title,
  children,
}: MenuButtonProps) {
  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(
        'p-1.5 rounded-md transition-colors disabled:opacity-50',
        isActive
          ? 'bg-primary text-primary-foreground'
          : 'hover:bg-accent text-foreground',
      )}
    >
      {children}
    </button>
  )
}

export function MenuBar({ editor }: MenuBarProps) {
  const [linkUrl, setLinkUrl] = useState('')
  const [showLinkInput, setShowLinkInput] = useState(false)

  const setLink = useCallback(() => {
    if (!editor) return

    if (linkUrl === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }

    const url = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    setLinkUrl('')
    setShowLinkInput(false)
  }, [editor, linkUrl])

  if (!editor) {
    return null
  }

  return (
    <div className='border-b border-border p-2 flex flex-wrap items-center gap-1'>
      <MenuButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        isActive={editor.isActive('bold')}
        title='Bold (Ctrl+B)'
      >
        <Bold className='h-4 w-4' />
      </MenuButton>

      <MenuButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        isActive={editor.isActive('italic')}
        title='Italic (Ctrl+I)'
      >
        <Italic className='h-4 w-4' />
      </MenuButton>

      <MenuButton
        onClick={() => editor.chain().focus().toggleStrike().run()}
        isActive={editor.isActive('strike')}
        title='Strikethrough'
      >
        <Strikethrough className='h-4 w-4' />
      </MenuButton>

      <MenuButton
        onClick={() => editor.chain().focus().toggleCode().run()}
        isActive={editor.isActive('code')}
        title='Code'
      >
        <Code className='h-4 w-4' />
      </MenuButton>

      <div className='w-px h-6 bg-border mx-1' />

      <MenuButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        isActive={editor.isActive('heading', { level: 1 })}
        title='Heading 1'
      >
        <Heading1 className='h-4 w-4' />
      </MenuButton>

      <MenuButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        isActive={editor.isActive('heading', { level: 2 })}
        title='Heading 2'
      >
        <Heading2 className='h-4 w-4' />
      </MenuButton>

      <MenuButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        isActive={editor.isActive('heading', { level: 3 })}
        title='Heading 3'
      >
        <Heading3 className='h-4 w-4' />
      </MenuButton>

      <div className='w-px h-6 bg-border mx-1' />

      <MenuButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        isActive={editor.isActive('bulletList')}
        title='Bullet List'
      >
        <List className='h-4 w-4' />
      </MenuButton>

      <MenuButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        isActive={editor.isActive('orderedList')}
        title='Ordered List'
      >
        <ListOrdered className='h-4 w-4' />
      </MenuButton>

      <MenuButton
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        isActive={editor.isActive('blockquote')}
        title='Quote'
      >
        <Quote className='h-4 w-4' />
      </MenuButton>

      <div className='w-px h-6 bg-border mx-1' />

      {showLinkInput ? (
        <div className='flex items-center gap-1'>
          <input
            type='text'
            placeholder='Enter URL'
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                setLink()
              }
              if (e.key === 'Escape') {
                setShowLinkInput(false)
                setLinkUrl('')
              }
            }}
            className='h-7 px-2 text-sm border border-border rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-ring'
          />
          <button
            type='button'
            onClick={setLink}
            className='px-2 py-1 text-xs bg-primary text-primary-foreground rounded-md'
          >
            Add
          </button>
          <button
            type='button'
            onClick={() => {
              setShowLinkInput(false)
              setLinkUrl('')
            }}
            className='px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-md'
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <MenuButton
            onClick={() => setShowLinkInput(true)}
            isActive={editor.isActive('link')}
            title='Add Link'
          >
            <LinkIcon className='h-4 w-4' />
          </MenuButton>

          {editor.isActive('link') && (
            <MenuButton
              onClick={() => editor.chain().focus().unsetLink().run()}
              title='Remove Link'
            >
              <Unlink className='h-4 w-4' />
            </MenuButton>
          )}
        </>
      )}

      <div className='w-px h-6 bg-border mx-1' />

      <MenuButton
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        title='Undo (Ctrl+Z)'
      >
        <Undo className='h-4 w-4' />
      </MenuButton>

      <MenuButton
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        title='Redo (Ctrl+Y)'
      >
        <Redo className='h-4 w-4' />
      </MenuButton>
    </div>
  )
}
