import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { MENU } from "@/lib/menu";
import sprig from "@/assets/floral-sprig.png";
import { staggerContainer, viewportOnce } from "@/lib/motion";

export function MenuList({ sectionId, withIds }: { sectionId?: string; withIds?: boolean } = {}) {
  const sections = sectionId ? MENU.filter((s) => s.id === sectionId) : MENU;

  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="space-y-10"
    >
      {sections.map((section, idx) => (
        <motion.section
          key={section.id}
          id={withIds ? `section-${section.id}` : undefined}
          variants={{
            hidden: { opacity: 0, y: 32 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] as const },
            },
          }}
          className="card-bakery relative px-6 sm:px-10 py-8"
        >
          <img src={sprig} alt="" aria-hidden className="pointer-events-none absolute -left-4 -bottom-4 w-20 opacity-70 -rotate-12" />
          <img src={sprig} alt="" aria-hidden className="pointer-events-none absolute -right-4 -top-4 w-20 opacity-70 rotate-12" />

          <div className="flex justify-center mb-7">
            <h3 className="ribbon">
              <span className="ribbon-tail-left" aria-hidden />
              <span className="opacity-90">❦</span>
              {section.title}
              <span className="opacity-90">❦</span>
              <span className="ribbon-tail-right" aria-hidden />
            </h3>
          </div>

          <motion.ul
            variants={staggerContainer(0.07, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-5"
          >
            {section.items.map((item, itemIdx) => (
              <motion.li
                key={item.name}
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  show: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.45, delay: itemIdx * 0.03, ease: [0.22, 1, 0.36, 1] as const },
                  },
                }}
              >
                <div className="flex items-baseline gap-2">
                  <motion.span
                    whileInView={{ scale: [0.5, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + itemIdx * 0.04 }}
                  >
                    <Heart className="h-4 w-4 shrink-0 fill-primary text-primary translate-y-1" />
                  </motion.span>
                  <span className="font-display text-xl text-foreground">{item.name}</span>
                  {item.price && (
                    <>
                      <span className="dotted-leader" />
                      <span className="font-display text-xl text-primary tabular-nums">Rs. {item.price}</span>
                    </>
                  )}
                </div>
                {item.variants && (
                  <ul className="mt-2 ml-9 space-y-1.5">
                    {item.variants.map((v) => (
                      <li key={v.label} className="flex items-baseline gap-2">
                        <span className="text-foreground/85">{v.label}</span>
                        <span className="dotted-leader" />
                        <span className="text-foreground/90 tabular-nums">Rs. {v.price}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.note && (
                  <p className="ml-9 mt-1.5 text-sm text-muted-foreground italic">{item.note}</p>
                )}
              </motion.li>
            ))}
          </motion.ul>
        </motion.section>
      ))}
    </motion.div>
  );
}
