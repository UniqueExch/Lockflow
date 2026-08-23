export const siteConfig = {
  name: "LOCKFLOW",
  tagline: "Smart delivery. Simple collection.",
  description:
    "Send, receive and return parcels through a secure network of smart lockers — available when you need them.",
  url: "https://lockflow.demo",
  demo: {
    customer: { email: "maya@lockflow.demo", password: "LockflowDemo1!" },
    admin: { email: "ops@lockflow.demo", password: "LockflowDemo1!" },
    courier: { email: "routes@lockflow.demo", password: "LockflowDemo1!" },
  },
  nav: [
    { href: "/lockers", label: "Find a locker" },
    { href: "/send", label: "Send" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/business", label: "Business" },
    { href: "/pricing", label: "Pricing" },
    { href: "/developers", label: "Developers" },
  ],
  footer: {
    product: [
      { href: "/lockers", label: "Locker network" },
      { href: "/send", label: "Send a parcel" },
      { href: "/receive", label: "Collect a parcel" },
      { href: "/tracking", label: "Tracking" },
      { href: "/returns", label: "Returns" },
    ],
    company: [
      { href: "/business", label: "Business solutions" },
      { href: "/host", label: "Host a locker" },
      { href: "/pricing", label: "Pricing" },
      { href: "/security", label: "Security" },
      { href: "/developers", label: "Developers" },
    ],
    support: [
      { href: "/login", label: "Sign in" },
      { href: "/dashboard/support", label: "Support" },
      { href: "/security", label: "Trust centre" },
    ],
  },
} as const;
