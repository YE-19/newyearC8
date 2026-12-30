import { redirect } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'هدية رأس السنة الخاصة 🎆',
    description: 'رسالة دافئة ومليئة بالحب بمناسبة رأس السنة.',
  }
}

export default function GiftPage() {
  redirect('/')
}
