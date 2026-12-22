import Image from 'next/image'
import { ExternalLink, Utensils, Info, Sparkles } from 'lucide-react'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Reveal from '@/components/ui/Reveal'
import { pageMeta } from '@/lib/seo'
import { CHRISTMAS, CHRISTMAS_BOOKING, CHRISTMAS_MENU } from '@/lib/christmas'

// Christmas 2026 booking page: same layout and style as the Onam 2026 booking page.
export const metadata = pageMeta({
  title: 'Book Nasrani Sadya: Christmas Feast 2026 | Mahabelly',
  description:
    'Book Mahabelly’s Nasrani Sadya, a Christmas feast served on a banana leaf. Christmas lunch and dinner at Mahabelly Saket on 25 December 2026 (dinner slots at 7 pm, 8:15 pm and 9:30 pm), ₹1,999 per person (taxes extra). Limited seats. Book online via Razorpay.',
  path: '/christmas-2026',
})

function BookingCard() {
  return (
    <a
      href={CHRISTMAS.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="lift group flex items-center gap-4 rounded-2xl border border-ink/10 bg-cream-soft p-5 hover:border-gold/50"
    >
      <span className="flex-1 min-w-0">
        <span className="block font-display text-lg font-bold text-ink">{CHRISTMAS_BOOKING.label}</span>
        <span className="block text-xs text-charcoal-mute mt-0.5">{CHRISTMAS_BOOKING.where}</span>
        <span className="block text-xs font-semibold text-ink mt-1">{CHRISTMAS.dinnerSlots}</span>
        <span className="block font-sans text-sm font-semibold text-red mt-1.5">{CHRISTMAS.price}</span>
      </span>
      <span className="inline-flex items-center gap-1.5 shrink-0 font-sans text-[11px] font-semibold tracking-widest uppercase bg-ink text-cream-soft rounded-full px-4 py-2.5 group-hover:bg-red transition-colors">
        Book <ExternalLink size={13} />
      </span>
    </a>
  )
}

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
              items={[{ label: 'Home', href: '/' }, { label: 'Events', href: '/events' }, { label: 'Book Christmas ’26' }]}
              tone="dark"
            />
            <span className="kicker text-gold-light block mt-6">{CHRISTMAS.occasion}</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream leading-[1.05] mt-3 max-w-4xl">
              Book your {CHRISTMAS.name}
            </h1>
            <p className="font-serif italic text-xl md:text-2xl text-cream/75 mt-5 max-w-2xl">
              {CHRISTMAS.date} · {CHRISTMAS.tagline}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Booking */}
      <section className="paper py-14 md:py-20">
        <div className="container-x max-w-3xl space-y-12">
          <Reveal>
            <div className="flex items-center gap-3 mb-5">
              <Utensils size={20} className="text-red" />
              <h2 className="font-display text-2xl font-bold text-ink">{CHRISTMAS_BOOKING.format}</h2>
              <span className="flex-1 h-px bg-ink/10" />
            </div>
            <BookingCard />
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

          <Reveal className="rounded-2xl bg-ink text-cream/80 p-6">
            <p className="flex items-start gap-2.5 text-sm leading-relaxed">
              <Info size={18} className="text-gold-light mt-0.5 shrink-0" />
              <span>
                Payments are handled securely by <strong className="text-cream">Razorpay</strong>; your email / WhatsApp receipt is your booking confirmation. {CHRISTMAS.seats}, so early booking is recommended.
              </span>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
