import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { MenuList } from "@/components/MenuList";
import { MENU } from "@/lib/menu";
import sprig from "@/assets/floral-sprig.png";
import { WHATSAPP_URL } from "@/lib/site";
import { Heart } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

export const Route = createFileRoute("/menu/")({
  head: () => ({
    meta: [
      { title: "Menu — Khaala's Kitchenette" },
      { name: "description", content: "Full menu: brownies, muffins, pizzas, cakes, donuts and breads — homemade in Lahore. All prices in PKR." },
      { property: "og:title", content: "Menu — Khaala's Kitchenette" },
      { property: "og:description", content: "Hand-baked brownies, muffins, pizzas, cakes and more. Order on WhatsApp." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState<string>(MENU[0].id);
  const pillsRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    setActive(id);
    const el = document.getElementById(`section-${id}`);
    if (el) {
      const offset = 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    MENU.forEach(({ id }) => {
      const el = document.getElementById(`section-${id}`);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section className="mx-auto max-w-4xl px-5 lg:px-8 pt-12 pb-12">
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate="show"
        className="text-center relative"
      >
        <motion.img
          src={sprig}
          alt=""
          aria-hidden
          className="absolute -top-2 -left-6 w-20 opacity-70 -rotate-12 hidden sm:block"
          initial={{ opacity: 0, x: -20, rotate: -24 }}
          animate={{ opacity: 0.7, x: 0, rotate: -12 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        />
        <motion.img
          src={sprig}
          alt=""
          aria-hidden
          className="absolute -top-2 -right-6 w-20 opacity-70 rotate-12 hidden sm:block"
          initial={{ opacity: 0, x: 20, rotate: 24 }}
          animate={{ opacity: 0.7, x: 0, rotate: 12 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        />
        <motion.p variants={fadeUp} className="font-script text-2xl text-primary">the menu</motion.p>
        <motion.h1 variants={fadeUp} className="font-display text-5xl sm:text-7xl tracking-[0.18em] mt-1">M E N U</motion.h1>
        <motion.p variants={fadeUp} className="mt-4 text-sm text-muted-foreground max-w-md mx-auto">
          All prices in PKR. Pack sizes are flexible — message us for custom orders and event boxes.
        </motion.p>
      </motion.div>

      {/* Category filter pills */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
        ref={pillsRef}
        className="sticky top-16 z-30 mt-8 -mx-5 lg:-mx-8 px-5 lg:px-8 py-3 bg-background/80 backdrop-blur-md border-b border-border/50"
      >
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
          {MENU.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                active === s.id
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "border border-primary/30 text-primary hover:bg-primary/10"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="mt-8">
        <MenuList withIds />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
        className="mt-12 text-center"
      >
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-shadow hover:shadow-lg"
        >
          <Heart className="h-4 w-4 fill-current animate-heart" /> Order on WhatsApp
        </motion.a>
      </motion.div>
    </section>
  );
}
