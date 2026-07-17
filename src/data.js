import { Fish, Shell, Flame, Waves, ShieldCheck, PackageCheck, Clock, Wallet } from "lucide-react";

export const CATCH_CATEGORIES = [
  {
    icon: Fish,
    title: "Fresh Fish",
    desc: "Mackerel, croaker, catfish & tilapia, scaled, gutted and iced same day.",
  },
  {
    icon: Shell,
    title: "Prawns & Shellfish",
    desc: "Plump prawns, crayfish and periwinkle sourced straight from the coast.",
  },
  {
    icon: Flame,
    title: "Smoked & Dried",
    desc: "Slow smoked over wood for deep flavour. A Feeletano signature.",
  },
  {
    icon: Waves,
    title: "Ocean Specials",
    desc: "Crabs, lobster and seasonal catch, available while stock lasts.",
  },
];

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Sourced",
    desc: "Bought fresh every morning from trusted fishermen and coastal ports. Never frozen stock, never held over.",
  },
  {
    n: "02",
    title: "Prepped",
    desc: "Cleaned, scaled and packed in ice within the hour, so it reaches you as close to the water as possible.",
  },
  {
    n: "03",
    title: "Delivered",
    desc: "Rushed to your door in leak-proof, insulated coolers that keep the cold chain unbroken.",
  },
];

export const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Freshness guaranteed",
    desc: "Not happy with your catch? We replace it, no questions asked.",
  },
  {
    icon: PackageCheck,
    title: "Hygienic packaging",
    desc: "Sealed, leak-proof packs that keep your kitchen and cooler bag spotless.",
  },
  {
    icon: Clock,
    title: "Fast local delivery",
    desc: "Order in the morning, cook by evening. Same-day delivery across Lagos.", // EDIT ME: confirm delivery area/time
  },
  {
    icon: Wallet,
    title: "Fair, honest pricing",
    desc: "Market-fresh prices, weighed and priced transparently, no surprises at checkout.",
  },
];

// EDIT ME — replace with real customer reviews once you have them
export const TESTIMONIALS = [
  {
    quote:
      "The fish was still firm and smelled like the sea, not the freezer. Best croaker I've bought in Lagos.",
    name: "Amaka O.",
    role: "Repeat customer",
  },
  {
    quote:
      "Ordered prawns for a Sunday party. Delivered iced, on time, exactly as described. Will order again.",
    name: "Tunde A.",
    role: "Lekki",
  },
  {
    quote:
      "Feeletano's smoked fish has real smoky depth. My mum finally approves of a vendor that isn't hers.",
    name: "Ifeoma K.",
    role: "Repeat customer",
  },
];

// EDIT ME — swap in the real WhatsApp number (country code, no + or spaces)
export const WHATSAPP_NUMBER = "2348000000000";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Feeletano! I'd like to order fresh fish \ud83d\udc1f"
)}`;

// EDIT ME — adjust answers once real delivery zones, hours and payment methods are confirmed
export const FAQS = [
  {
    q: "What areas do you deliver to?",
    a: "We currently deliver across Lagos. Reach out on WhatsApp to confirm coverage for your specific area.",
  },
  {
    q: "How fresh is the fish, really?",
    a: "Everything is sourced the same morning it's delivered. Nothing sits in storage or gets refrozen before it reaches you.",
  },
  {
    q: "How do I place an order?",
    a: "Message us on WhatsApp with what you'd like and your delivery address. We'll confirm availability, price, and delivery time.",
  },
  {
    q: "What if I'm not happy with my order?",
    a: "Let us know right away. If the catch isn't fresh as promised, we'll replace it, no questions asked.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept bank transfer and payment on delivery. Details are confirmed when you place your order on WhatsApp.",
  },
];

// EDIT ME — replace with your real delivery coverage areas
export const SERVED_AREAS = [
  "Lekki", "Ikoyi", "Victoria Island", "VI", "Ikeja", "Yaba",
  "Surulere", "Ajah", "Gbagada", "Magodo", "Ogba", "Maryland",
];

export const BLOG_POSTS = [
  {
    slug: "how-to-tell-fish-is-fresh",
    title: "How to tell if fish is truly fresh",
    excerpt:
      "Four quick checks you can do before you buy, whether it's from us or anywhere else.",
    date: "July 2026",
    readTime: "3 min read",
    content: `The eyes are the first tell. Fresh fish has clear, slightly bulging eyes, not sunken or cloudy. If the eyes look milky or flat, the fish has been sitting too long.

Next, check the gills. Lift the gill flap and look underneath, it should be bright red or pink, never brown or grey. Dull gills are one of the clearest signs of age.

Smell matters more than people think. Fresh fish smells like the ocean, clean and mild. A strong "fishy" or ammonia-like smell means it's past its best.

Finally, press the flesh gently with a finger. It should spring back immediately. If it leaves a dent or feels mushy, it's not fresh. This works whether you're buying a whole fish or a fillet, so use it every time.`,
  },
  {
    slug: "storing-your-catch-at-home",
    title: "5 ways to keep your catch fresh at home",
    excerpt:
      "You did the hard part by ordering fresh. Here's how to keep it that way until you cook it.",
    date: "July 2026",
    readTime: "3 min read",
    content: `Get it into the fridge fast. Fish shouldn't sit out at room temperature for more than 30 minutes after delivery, the sooner it's chilled, the longer it stays good.

Keep it on ice, even in the fridge. Place your fish in a bowl or tray, cover it loosely, and if you can, sit it over a bed of ice. This keeps the temperature more stable than the fridge alone.

Don't wash it until you're ready to cook. Rinsing fish and then storing it can actually speed up spoilage. Pat it dry if it's wet, and leave the washing for cooking day.

Use it within 1 to 2 days for the best taste and texture, even when refrigerated properly. If you won't cook it that soon, freeze it the same day it arrives.

Freeze it properly if needed. Wrap tightly in cling film, then foil or a freezer bag, pushing out as much air as possible. This prevents freezer burn and keeps the flesh from drying out.`,
  },
  {
    slug: "why-wild-caught-matters",
    title: "Why wild-caught matters",
    excerpt:
      "Farmed vs wild-caught isn't just a buzzword. Here's the real difference it makes.",
    date: "July 2026",
    readTime: "2 min read",
    content: `Wild-caught fish live and feed in open water, which shapes both their diet and their texture. That natural diet tends to give the flesh a firmer texture and a cleaner, more distinct flavour compared to farmed fish raised on processed feed.

It also means more variety. Wild catch changes with the season and what's actually available in local waters, so you get a more honest connection to what's really in season, rather than a fixed, year-round supply.

There's a sourcing side too. Buying wild-caught, especially from small local fishermen and coastal ports, supports the people actually doing the fishing, rather than large-scale farming operations.

None of this means farmed fish is bad, it has its place. But if you've ever wondered why wild-caught costs a bit more or looks a little different, now you know what you're actually paying for.`,
  },
];
