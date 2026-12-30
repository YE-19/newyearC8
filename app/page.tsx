import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'هدية رأس السنة الخاصة 🎆',
  description: 'رسالة دافئة ومليئة بالحب بمناسبة رأس السنة.',
}

export default function Home() {
  return <GiftClient data={giftData} />
}
