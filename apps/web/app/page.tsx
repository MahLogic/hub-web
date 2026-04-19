import Faq from "@/components/landing/faq"
import Footer from "@/components/landing/footer"
import Hero from "@/components/landing/hero"

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col">
      <Hero />
      <Faq />
      <Footer />
      {/*<Partners />
      <Testimonials />
      <Stats />
      <Pricing />*/}
    </main>
  )
}
