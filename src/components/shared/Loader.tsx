interface LoaderProps {
  size?: 'small' | 'medium' | 'large'
  text?: string
}

export default function Loader({ size = 'medium', text }: LoaderProps) {
  const sizes = {
    small: 'w-6 h-6',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      <div className={`${sizes[size]} border-4 border-accent border-t-highlight rounded-full animate-spin`} />
      {text && <p className="text-gray-300">{text}</p>}
    </div>
  )
}
