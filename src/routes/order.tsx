import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Heart, Instagram, MessageCircle, MapPin, Package, Send, CalendarCheck, Truck } from "lucide-react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";
import sprig from "@/assets/floral-sprig.png";
import { fadeUp, popIn, staggerContainer, viewportOnce } from "@/lib/motion";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order — Khaala's Kitchenette" },
      { name: "description", content: "Place your order via WhatsApp or Instagram. Lahore-wide delivery, baked fresh to order." },
      { property: "og:title", content: "Order — Khaala's Kitchenette" },
      { property: "og:description", content: "Fresh-baked to order. DM us or send a message on WhatsApp." },
    ],
  }),
  component: OrderPage,
});

function OrderPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 lg:px-8 pt-12 pb-8">
      {/* Header */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate="show"
        className="text-center"
      >
        <motion.p variants={fadeUp} className="font-script text-2xl text-primary">place an order</motion.p>
        <motion.h1 variants={fadeUp} className="font-display text-4xl sm:text-6xl mt-1">Ready for something sweet?</motion.h1>
        <motion.p variants={fadeUp} className="mt-4 text-foreground/75 max-w-xl mx-auto">
          DM us on Instagram or send a message on WhatsApp. We'll confirm your order,
          pick a delivery slot, and bake it fresh.
        </motion.p>
      </motion.div>

      {/* Contact cards */}
      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-10 grid sm:grid-cols-2 gap-5"
      >
        {[
          { href: WHATSAPP_URL,   icon: MessageCircle, title: "WhatsApp",  body: WHATSAPP_DISPLAY,        cta: "Open chat" },
          { href: INSTAGRAM_URL,  icon: Instagram,     title: "Instagram", body: `@${INSTAGRAM_HANDLE}`,  cta: "Send a DM" },
        ].map((c) => (
          <motion.a
            key={c.title}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            variants={fadeUp}
            whileHover={{ y: -4, boxShadow: "0 16px 32px -8px rgb(214 100 80 / 0.2)" }}
            transition={{ duration: 0.25 }}
            className="card-bakery p-6 flex items-center gap-4 group"
          >
            <motion.div
              whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
              transition={{ duration: 0.4 }}
              className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"
            >
              <c.icon className="h-6 w-6" />
            </motion.div>
            <div className="flex-1">
              <p className="font-display text-xl">{c.title}</p>
              <p className="text-sm text-muted-foreground">{c.body}</p>
            </div>
            <span className="text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
              {c.cta} →
            </span>
          </motion.a>
        ))}
      </motion.div>

      {/* How it works */}
      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-10"
      >
        <motion.p variants={fadeUp} className="text-center font-script text-xl text-primary mb-6">how it works</motion.p>
        <div className="relative grid sm:grid-cols-3 gap-5">
          {/* Connector line (desktop only) */}
          <div className="hidden sm:block absolute top-9 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px border-t-2 border-dashed border-primary/25 z-0" />

          {[
            { icon: Send,          step: "1", title: "DM or WhatsApp us",         body: "Tell us what you'd like. Any size, any occasion."       },
            { icon: CalendarCheck, step: "2", title: "Khaala confirms your slot",  body: "We'll agree on a delivery date and confirm your order." },
            { icon: Truck,         step: "3", title: "Fresh to your door",         body: "Baked fresh and delivered across Lahore. Enjoy!"         },
          ].map((s) => (
            <motion.div
              key={s.step}
              variants={fadeUp}
              className="card-bakery p-6 text-center relative z-10"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] as const }}
                className="mx-auto mb-3 h-14 w-14 rounded-full bg-primary/10 text-primary flex items-center justify-center relative"
              >
                <s.icon className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center leading-none">
                  {s.step}
                </span>
              </motion.div>
              <p className="font-display text-lg">{s.title}</p>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Info pills */}
      <motion.div
        variants={staggerContainer(0.1, 0.05)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-10 grid sm:grid-cols-2 gap-5"
      >
        {[
          { icon: MapPin,   title: "Lahore-wide",   body: "Delivery across the city"     },
          { icon: Package,  title: "Custom boxes",   body: "Event & gift orders welcome"  },
        ].map((c) => (
          <motion.div
            key={c.title}
            variants={fadeUp}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="card-bakery p-5 text-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] as const }}
            >
              <c.icon className="h-5 w-5 mx-auto text-primary" />
            </motion.div>
            <p className="mt-2 font-display text-lg">{c.title}</p>
            <p className="text-xs text-muted-foreground">{c.body}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA banner */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        className="relative mt-14 rounded-[2rem] bg-gradient-to-br from-primary to-accent text-primary-foreground p-10 text-center shadow-soft overflow-hidden"
      >
        <img src={sprig} alt="" aria-hidden className="absolute -top-6 -left-6 w-32 opacity-30" />
        <img src={sprig} alt="" aria-hidden className="absolute -bottom-8 -right-8 w-40 opacity-30 rotate-180" />
        <p className="font-script text-2xl opacity-90">first time?</p>
        <h2 className="font-display text-3xl mt-1">Not sure what to order?</h2>
        <p className="mt-2 opacity-90">Start with the brownies. Trust us.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-background text-primary px-6 py-3 text-sm font-medium"
            >
              <Heart className="h-4 w-4 fill-current" /> See the full menu
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
