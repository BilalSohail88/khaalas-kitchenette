import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Heart, ArrowRight, MapPin, Sparkles } from "lucide-react";
import hero from "@/assets/hero-baked.jpg";
import brownies from "@/assets/brownies.jpg";
import muffins from "@/assets/muffins.jpg";
import pizza from "@/assets/pizza.jpg";
import mug from "@/assets/mug-illu.png";
import sprig from "@/assets/floral-sprig.png";
import { Marquee } from "@/components/Marquee";
import { WHATSAPP_URL } from "@/lib/site";
import {
  fadeUp, fadeDown, scaleIn, popIn,
  staggerContainer, viewportOnce,
} from "@/lib/motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Khaala's Kitchenette — Homemade Bakes in Lahore" },
      { name: "description", content: "Brownies, muffins, pizzas and cakes baked fresh at home in Lahore. Order on WhatsApp." },
      { property: "og:title", content: "Khaala's Kitchenette" },
      { property: "og:description", content: "Because no one cooks like mom, except Khaala." },
    ],
  }),
  component: Home,
});

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const sprig1Y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const sprig2Y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden">
        <motion.img
          src={sprig}
          alt=""
          aria-hidden
          style={{ y: sprig1Y }}
          className="pointer-events-none absolute top-10 left-4 w-24 sm:w-32 opacity-80 -rotate-12 animate-float-slow"
        />
        <motion.img
          src={sprig}
          alt=""
          aria-hidden
          style={{ y: sprig2Y }}
          className="pointer-events-none absolute bottom-16 right-6 w-28 sm:w-40 opacity-80 rotate-12 animate-float"
        />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="mx-auto max-w-7xl px-5 lg:px-8 pt-12 pb-20 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center"
        >
          {/* Left: text */}
          <motion.div
            variants={staggerContainer(0.1, 0.05)}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeDown} className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-primary">
              <MapPin className="h-3.5 w-3.5" /> Homemade in Lahore
            </motion.div>

            <motion.h1 variants={fadeUp} className="mt-5 font-display text-[2.7rem] sm:text-6xl lg:text-7xl leading-[1.02]">
              <span className="block italic text-primary">Khaala's</span>
              <span className="block">Kitchenette</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-4 font-script text-2xl text-foreground/80">
              Because no one cooks like mom, except Khaala.
            </motion.p>

            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base sm:text-lg text-foreground/75 leading-relaxed">
              Brownies that taste like a hug. Muffins worth the second helping.
              Baked fresh at home, wrapped with love, and delivered across Lahore.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:scale-[1.04] active:scale-[0.98]"
              >
                <Heart className="h-4 w-4 fill-current animate-heart" />
                Order on WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
              >
                See the Menu
              </Link>
            </motion.div>

            <motion.div
              variants={staggerContainer(0.08, 0.4)}
              initial="hidden"
              animate="show"
              className="mt-10 flex items-center gap-6 text-xs text-muted-foreground"
            >
              {["Baked to order", "No preservatives", "Lahore-wide delivery"].map((label) => (
                <motion.span key={label} variants={popIn} className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-primary" /> {label}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: hero image */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="show"
            className="relative"
          >
            <motion.div
              whileHover={{ rotate: 0, scale: 1.01 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative aspect-[5/6] rounded-[2rem] overflow-hidden shadow-soft border-4 border-cream rotate-1"
            >
              <img
                src={hero}
                alt="Homemade brownies, muffins and a cup of chai on a peach gingham cloth"
                width={1600}
                height={1200}
                className="h-full w-full object-cover"
              />
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]"
              />
            </motion.div>

            <motion.img
              src={mug}
              alt=""
              aria-hidden
              width={768}
              height={768}
              className="pointer-events-none absolute -left-10 -bottom-10 w-40 sm:w-52 drop-shadow-xl"
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
            />

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] as const }}
              className="absolute -bottom-5 right-6 rounded-full bg-background px-4 py-2 shadow-card border border-border font-script text-primary text-lg"
            >
              fresh today ♥
            </motion.div>
          </motion.div>
        </motion.div>

        <Marquee>
          <span>♥ Brownies</span><span>·</span>
          <span>Muffins</span><span>·</span>
          <span>Chicken Taco Pizza</span><span>·</span>
          <span>Red Velvet</span><span>·</span>
          <span>Donuts</span><span>·</span>
          <span>Stuffed Buns</span><span>·</span>
          <span>Lemon Glazed Cake</span><span>·</span>
        </Marquee>
      </section>

      {/* FEATURE CARDS */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-center max-w-2xl mx-auto"
        >
          <motion.p variants={fadeUp} className="font-script text-2xl text-primary">a few favourites</motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl mt-1">Tiny boxes, big love</motion.h2>
          <motion.p variants={fadeUp} className="mt-3 text-foreground/70">
            Hand-cut brownies, fussed-over muffins, and pizzas built like Khaala
            built them for the cousins on Sunday afternoons.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          {[
            { img: brownies, title: "Brownies", copy: "Fudgy, chocolatey, cut by hand. Tied with a ribbon, never a shortcut.", to: "/menu/$category", params: { category: "brownies" } },
            { img: muffins,  title: "Muffins",  copy: "Vanilla or choco chip. Mini, regular, by the dozen — your call.",        to: "/menu/$category", params: { category: "muffins"  } },
            { img: pizza,    title: "Pizzas",   copy: "Chicken tikka. Taco pizza. Pin wheels. Comfort with a crust.",            to: "/menu/$category", params: { category: "pizzas"   } },
          ].map((c) => (
            <motion.div
              key={c.title}
              variants={fadeUp}
              whileHover={{ y: -6, boxShadow: "0 20px 40px -12px rgb(214 100 80 / 0.25)" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="card-bakery overflow-hidden group cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <motion.img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  width={1200}
                  height={1200}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl">{c.title}</h3>
                <p className="mt-2 text-sm text-foreground/75">{c.copy}</p>
                <Link
                  to={c.to}
                  params={c.params}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary group/link"
                >
                  See {c.title.toLowerCase()}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* STORY TEASER */}
      <section className="relative">
        <div className="mx-auto max-w-5xl px-5 lg:px-8 py-20 text-center">
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <motion.p variants={fadeUp} className="font-script text-2xl text-primary">our story</motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl mt-1">A little kitchen, a lot of love.</motion.h2>
            <motion.p variants={fadeUp} className="mt-5 mx-auto max-w-2xl text-foreground/75 leading-relaxed">
              It started with a borrowed recipe, a slightly chaotic oven, and a
              family that kept asking for "just one more piece." Today every box
              still leaves the house with the same fussing-over your khaala
              would give it.
            </motion.p>
            <motion.div variants={popIn}>
              <Link
                to="/story"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary group"
              >
                Read the whole story
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-5 lg:px-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary to-accent text-primary-foreground p-10 sm:p-14 text-center shadow-soft"
        >
          <motion.img
            src={sprig}
            alt=""
            aria-hidden
            className="absolute -top-6 -left-6 w-32 opacity-30"
            animate={{ rotate: [0, 8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.img
            src={sprig}
            alt=""
            aria-hidden
            className="absolute -bottom-8 -right-8 w-40 opacity-30 rotate-180"
            animate={{ rotate: [180, 172, 180] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 0.9, y: 0 }}
            viewport={viewportOnce}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-script text-2xl"
          >
            ready for something sweet?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ delay: 0.2, duration: 0.55 }}
            className="font-display text-3xl sm:text-5xl mt-1"
          >
            DM us. We'll do the rest.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 0 }}
            whileInView={{ opacity: 0.9, y: 0 }}
            viewport={viewportOnce}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-3"
          >
            Lahore-wide delivery • Fresh-baked to order
          </motion.p>

          <motion.div
            variants={staggerContainer(0.1, 0.4)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            <motion.a
              variants={popIn}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-background text-primary px-6 py-3 text-sm font-medium transition-shadow hover:shadow-lg"
            >
              <Heart className="h-4 w-4 fill-current" /> WhatsApp 0321 4698890
            </motion.a>
            <motion.div variants={popIn}>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/50 px-6 py-3 text-sm font-medium hover:bg-primary-foreground/10 transition-colors"
              >
                Browse the menu
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
