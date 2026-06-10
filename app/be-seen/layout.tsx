import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Be Seen Studio — Films, Photography & Creative Direction · Toronto',
  description: 'A Toronto creative studio turning raw moments into films and images people can\'t look away from. Brand films, editorial photography, events.',
}

export default function BeSeenLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      {children}
    </>
  )
}
