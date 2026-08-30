import { Toaster as Sonner } from 'sonner'

const Toaster = ({ ...props }) => {
  return (
    <Sonner
      className="toaster group"
      style={{
        '--normal-bg': 'var(--toast-bg-info)',
        '--normal-text': 'var(--toast-fg)',
        '--normal-border': 'var(--toast-bg-info)',
        '--success-bg': 'var(--toast-bg-success)',
        '--success-text': 'var(--toast-fg)',
        '--error-bg': 'var(--toast-bg-danger)',
        '--error-text': 'var(--toast-fg)',
      }}
      toastOptions={{
        classNames: {
          toast: 'rounded-[var(--toast-radius)] shadow-[var(--toast-shadow)]',
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
