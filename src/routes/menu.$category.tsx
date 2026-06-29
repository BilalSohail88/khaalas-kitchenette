import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Heart } from "lucide-react";
import { MenuList } from "@/components/MenuList";
import { MENU } from "@/lib/menu";
import { WHATSAPP_URL } from "@/lib/site";
import sprig from "@/assets/floral-sprig.png";
import { fadeUp, popIn, staggerContainer } from "@/lib/motion";

export const Route = createFileRoute("/menu/$category")({
  loader: ({ params }) => {
    const section = MENU.find((s) => s.id === params.category);
    if (!section) throw notFound();
    return { section };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.section.title ?? "Menu"} — Khaala's Kitchenette` },
      { name: "description", content: `${loaderData?.section.title} menu at Khaala's Kitchenette — homemade in Lahore.` },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl">Category not found</h1>
      <Link to="/menu" className="mt-6 inline-block text-primary underline">Back to full menu</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { section } = Route.useLoaderData();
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
        <motion.p variants={fadeUp} className="font-script text-2xl text-primary">just the</motion.p>
        <motion.h1 variants={fadeUp} className="font-display text-5xl sm:text-7xl tracking-[0.06em] mt-1">{section.title}</motion.h1>
        <motion.p variants={fadeUp} className="mt-4 text-sm text-muted-foreground max-w-md mx-auto">
          All prices in PKR. Message us for custom packs and event boxes.
        </motion.p>
      </motion.div>

      <div className="mt-12">
        <MenuList sectionId={section.id} />
      </div>

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        className="mt-12 flex flex-wrap justify-center gap-3"
      >
        <motion.a
          variants={popIn}
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft"
        >
          <Heart className="h-4 w-4 fill-current animate-heart" /> Order on WhatsApp
        </motion.a>
        <motion.div variants={popIn}>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> See full menu
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
