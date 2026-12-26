import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Reveal from '@/components/ui/Reveal'
import { pageMeta } from '@/lib/seo'
import { CHRISTMAS, CHRISTMAS_2026_ARCHIVE, CHRISTMAS_MENU } from '@/lib/christmas'

// Christmas 2026 — ARCHIVED (event concluded, bookings closed), like Onam 2026.
// The Razorpay booking card was removed; the hero, banner and menu stay as a memory of the feast.
export const metadata = pageMeta({
  title: 'Nasrani Sadya: Christmas Feast 2026 | Mahabelly',
  description:
    'Mahabelly’s Nasrani Sadya, a Christmas feast served on a banana leaf at Mahabelly Saket on 25 December 2026. Bookings are now closed. Thank you for celebrating with us.',
  path: '/christmas-2026',
})

export default function Christmas2026Page() {
  return (
    <>
      {/* Hero with a half-translucent festive backdrop (as Onam ’26 had) */}
      <header className="relative bg-ink pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <Image
          src={CHRISTMAS.banner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.65]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/45" />
        <div className="container-x relative">
          <Reveal>
            <Breadcrumbs
              items={[{ label: 'Home', href: '/' }, { label: 'Events', href: '/events' }, { label: 'Christmas ’26' }]}
              tone="dark"
            />
            <span className="kicker text-gold-light block mt-6">{CHRISTMAS.occasion}</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream leading-[1.05] mt-3 max-w-4xl">
              {CHRISTMAS.title}
            </h1>
            <p className="font-serif italic text-xl md:text-2xl text-cream/75 mt-5 max-w-2xl">
              {CHRISTMAS.date} · {CHRISTMAS.tagline}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Bookings closed: same "Past Event" card style as the Onam 2026 archive */}
      <section className="paper py-14 md:py-20">
        <div className="container-x max-w-3xl space-y-12">
          <Reveal className="rounded-2xl bg-ink text-cream p-7">
            <span className="kicker text-gold-light">Past Event</span>
            <h2 className="font-display text-2xl font-bold mt-2">{CHRISTMAS_2026_ARCHIVE.title}</h2>
            <p className="text-sm text-cream/75 mt-3 leading-relaxed">{CHRISTMAS_2026_ARCHIVE.closedNote}</p>
            <Link href="/events#past-events" className="inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold tracking-widest uppercase text-gold-light mt-5 hover:gap-2.5 transition-all">
              All past events <ArrowRight size={14} />
            </Link>
          </Reveal>

          {/* Merry Christmas banner */}
          <Reveal>
            <Image
              src={CHRISTMAS.greeting}
              alt="Merry Christmas from Mahabelly: friends celebrating around a Christmas table with appam, stew and plum cake"
              width={1640}
              height={624}
              sizes="(max-width: 768px) 100vw, 768px"
              className="w-full h-auto rounded-2xl border border-ink/10"
            />
          </Reveal>

          {/* The menu (from the Nasrani Sadya poster) */}
          <Reveal>
            <div className="flex items-center gap-3 mb-6">
              <Sparkles size={20} className="text-red" />
              <h2 className="font-display text-2xl font-bold text-ink">The menu</h2>
              <span className="flex-1 h-px bg-ink/10" />
            </div>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
              {CHRISTMAS_MENU.map((course) => (
                <div key={course.no}>
                  <h3 className="flex items-baseline gap-3 font-display text-xl font-bold text-ink">
                    <span className="text-red">{course.no}</span> {course.title}
                  </h3>
                  {course.groups.map((g, gi) => (
                    <div key={gi} className="mt-3">
                      {g.title && <p className="kicker text-[10px] text-charcoal-mute mb-1.5">{g.title}</p>}
                      <ul className="space-y-1.5">
                        {g.dishes.map((d) => (
                          <li key={d.name}>
                            <span className="block text-ink">{d.name}</span>
                            {d.note && <span className="block text-xs italic text-charcoal-mute">{d.note}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="font-serif italic text-lg text-red mt-8">{CHRISTMAS.strap}</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
