import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Heart, MessageCircle } from "lucide-react";
import hero from "@/assets/hero-baked.jpg";
import mug from "@/assets/mug-illu.png";
import sprig from "@/assets/floral-sprig.png";
import { WHATSAPP_URL } from "@/lib/site";
import {
  fadeUp, fadeLeft, fadeRight, scaleIn, staggerContainer, viewportOnce,
} from "@/lib/motion";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our Story — Khaala's Kitchenette" },
      { name: "description", content: "How Khaala's Kitchenette started: a borrowed recipe, a chaotic oven and a family that kept asking for one more piece." },
      { property: "og:title", content: "Our Story — Khaala's Kitchenette" },
      { property: "og:description", content: "A little kitchen, a lot of love. Homemade bakes from Lahore." },
      { property: "og:image", content: hero },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 lg:px-8 pt-12 pb-8">
      {/* Header */}
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        animate="show"
        className="text-center"
      >
        <motion.p variants={fadeUp} className="font-script text-2xl text-primary">our story</motion.p>
        <motion.h1 variants={fadeUp} className="font-display text-4xl sm:text-6xl mt-1">
          A little kitchen, a lot of love.
        </motion.h1>
        <motion.div
          variants={fadeUp}
          className="mt-4 flex items-center justify-center gap-3 text-primary/70"
        >
          <span>♥</span><span>❦</span><span>♥</span>
        </motion.div>
      </motion.div>

      {/* Hero image with reveal */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative mt-10 rounded-[2rem] overflow-hidden border-4 border-cream shadow-soft"
      >
        <img
          src={hero}
          alt="Homemade brownies and muffins on a peach cloth"
          loading="lazy"
          width={1600}
          height={1200}
          className="w-full h-[44vh] object-cover"
        />
        {/* Curtain reveal */}
        <motion.div
          initial={{ scaleX: 1, originX: 0 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
          className="absolute inset-0 bg-[--color-background]"
          style={{ transformOrigin: "right" }}
        />
      </motion.div>

      {/* Two-column story text */}
      <div className="mt-12 grid md:grid-cols-[1fr_auto_1fr] gap-8 items-start">
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-4 text-foreground/80 leading-relaxed text-[1.05rem]"
        >
          <p>
            Khaala's Kitchenette started the way most good things do — with a
            borrowed recipe, a slightly chaotic oven, and a family that kept
            asking for "just one more piece."
          </p>
          <p>
            What began as Sunday baking for the cousins turned into trays
            leaving the house in neat little boxes, tied with a ribbon and a
            handwritten note.
          </p>
        </motion.div>

        <motion.img
          src={sprig}
          alt=""
          aria-hidden
          className="mx-auto w-20 hidden md:block"
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] as const }}
        />

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-4 text-foreground/80 leading-relaxed text-[1.05rem]"
        >
          <p>
            Every brownie is cut by hand. Every muffin gets the same
            fussing-over your khaala would give it. No factory shortcuts,
            no fancy preservatives —
          </p>
          <p>
            just butter, chocolate, vanilla, and the kind of warmth you can
            taste in the first bite.
          </p>
        </motion.div>
      </div>

      {/* Pull quote */}
      <motion.blockquote
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        className="relative mt-16 mx-auto max-w-3xl text-center"
      >
        <motion.img
          src={mug}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -left-4 sm:-left-12 top-0 w-20 sm:w-28 opacity-90 animate-float"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 0.9, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
        />
        <p className="font-display italic text-2xl sm:text-3xl text-primary leading-snug px-12">
          "Made with love, served with warmth — just like Khaala's kitchen."
        </p>
      </motion.blockquote>

      {/* Story CTA */}
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-16 text-center"
      >
        <motion.p variants={fadeUp} className="font-script text-2xl text-primary">ready to taste it?</motion.p>
        <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-4xl mt-1">
          Order a box for yourself.
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-3 text-foreground/70 max-w-sm mx-auto">
          Fresh-baked to order. DM us or send a WhatsApp — we'll handle the rest.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-6 flex flex-wrap justify-center gap-3">
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft"
          >
            <MessageCircle className="h-4 w-4" /> Order on WhatsApp
          </motion.a>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
            >
              <Heart className="h-4 w-4 fill-current" /> See the menu
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
