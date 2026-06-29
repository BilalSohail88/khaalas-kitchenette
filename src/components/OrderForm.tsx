import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Heart, Bell, Send } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/site";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

type Order = { name: string; phone: string; items: string; notes: string; when: string };

function buildWhatsAppUrl(o: Order) {
  const msg = [
    `Hi Khaala! New order from ${o.name}`,
    `Phone: ${o.phone}`,
    `Items: ${o.items}`,
    o.notes ? `Notes: ${o.notes}` : "",
    `Placed: ${new Date(o.when).toLocaleString()}`,
  ].filter(Boolean).join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

async function pushBrowserNotification(o: Order) {
  if (typeof window === "undefined" || !("Notification" in window)) return;
  try {
    let perm = Notification.permission;
    if (perm === "default") perm = await Notification.requestPermission();
    if (perm !== "granted") return;
    new Notification("Order placed at Khaala's Kitchenette 🧁", {
      body: `${o.name} — ${o.items}`,
      tag: "khaala-order",
    });
  } catch { /* ignore */ }
}

const inputCls = "mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40 transition-shadow";

export function OrderForm() {
  const [form, setForm] = useState({ name: "", phone: "", items: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.items.trim()) {
      toast.error("Please fill in your name, phone and order details.");
      return;
    }
    setSubmitting(true);
    const order: Order = { ...form, when: new Date().toISOString() };
    try {
      const key = "khaala_orders";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(key, JSON.stringify([order, ...prev].slice(0, 50)));
    } catch { /* ignore */ }

    await pushBrowserNotification(order);
    toast.success("Order placed! Opening WhatsApp to confirm…", {
      description: `Thanks ${order.name.split(" ")[0]} — we'll bake it fresh.`,
      icon: <Heart className="h-4 w-4 fill-current text-primary" />,
    });
    window.open(buildWhatsAppUrl(order), "_blank", "noopener,noreferrer");
    setForm({ name: "", phone: "", items: "", notes: "" });
    setSubmitting(false);
  }

  async function enableNotifications() {
    if (!("Notification" in window)) { toast.error("Notifications aren't supported."); return; }
    const perm = await Notification.requestPermission();
    perm === "granted"
      ? toast.success("Notifications enabled.")
      : toast.error("Notifications were not allowed.");
  }

  return (
    <motion.form
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      onSubmit={onSubmit}
      className="card-bakery p-6 sm:p-8 space-y-4"
    >
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="font-script text-xl text-primary">place an order</p>
          <h2 className="font-display text-2xl">Tell Khaala what you'd like</h2>
        </div>
        <button
          type="button"
          onClick={enableNotifications}
          className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1.5 text-xs text-primary hover:bg-primary/10 transition-colors"
        >
          <Bell className="h-3.5 w-3.5" /> Enable notifications
        </button>
      </motion.div>

      <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">Your name</span>
          <input value={form.name} onChange={(e) => update("name", e.target.value)} className={inputCls} placeholder="e.g. Ayesha" required />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">Phone (WhatsApp)</span>
          <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} placeholder="0321 1234567" inputMode="tel" required />
        </label>
      </motion.div>

      <motion.label variants={fadeUp} className="block">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">What would you like?</span>
        <textarea value={form.items} onChange={(e) => update("items", e.target.value)} className={`${inputCls} min-h-[90px]`} placeholder="e.g. 1 pack of regular choco chip brownies + 6 mini vanilla muffins" required />
      </motion.label>

      <motion.label variants={fadeUp} className="block">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">Notes (optional)</span>
        <input value={form.notes} onChange={(e) => update("notes", e.target.value)} className={inputCls} placeholder="Delivery date, address, allergies…" />
      </motion.label>

      <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="text-xs text-muted-foreground">Submitting opens WhatsApp prefilled with your order so Khaala can confirm.</p>
        <motion.button
          type="submit"
          disabled={submitting}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft disabled:opacity-60"
        >
          <Send className="h-4 w-4" /> {submitting ? "Sending…" : "Place order"}
        </motion.button>
      </motion.div>
    </motion.form>
  );
}
