import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { CurrentlyExploring } from '@/components/currently-exploring'
import { MyLens } from '@/components/my-lens'
import { SelectedWork } from '@/components/selected-work'
import { BeyondTheCode } from '@/components/beyond-the-code'
import { FieldNotes } from '@/components/field-notes'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-highlight focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="top" className="overflow-x-clip">
        <Hero />
        <CurrentlyExploring />
        <MyLens />
        <SelectedWork />
        <BeyondTheCode />
        <FieldNotes />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
