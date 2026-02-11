import Hero from '@/components/Hero'
import WhyYourMyVal from '@/components/WhyYourMyVal'
import TheVibe from '@/components/TheVibe'
import SecretMessage from '@/components/SecretMessage'
import FinalMoment from '@/components/FinalMoment'

export default function Home() {
  return (
    <main className="bg-black">
      <Hero />
      <WhyYourMyVal />
      <TheVibe />
      <SecretMessage />
      <FinalMoment />
    </main>
  )
}
