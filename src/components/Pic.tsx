import { useState } from 'react'

// 'memory/noah' -> <base>/images/memory/noah.webp
export const imageUrl = (path: string) => `${import.meta.env.BASE_URL}images/${path}.webp`

// Shows the emoji until the image actually loads, so a missing file never shows a broken image.
export function Pic({ src, icon, label }: { src?: string; icon: string; label: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <>
      {!loaded && <span className="pic pic-emoji" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>{icon}</span>}
      {src && <img className="pic" src={src} alt={label} width={512} height={512} hidden={!loaded} onLoad={() => setLoaded(true)} />}
    </>
  )
}
