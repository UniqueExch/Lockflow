import { SiteShell } from "@/components/layout/site-shell";
import { Card } from "@/components/ui/card";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Pricing", "Personal, business and enterprise locker plans.", "/pricing");

const plans = [
  {
    name: "Personal",
    price: "From usage",
    note: "Pay per parcel. Final rates are set at launch.",
    items: ["XS–XL locker delivery", "Returns", "Tracking", "Email & SMS", "Standard support"],
  },
  {
    name: "Business",
    price: "Custom monthly",
    note: "For retailers and property operators.",
    items: ["Volume locker delivery", "Returns network", "Priority tracking", "All notifications", "Basic API access", "Shared analytics", "Priority support"],
  },
  {
    name: "Enterprise",
    price: "Talk to us",
    note: "Dedicated infrastructure and SLAs.",
    items: ["Private locker fleets", "Returns + reverse logistics", "Live tracking", "SSO notifications", "Full API", "Advanced analytics", "Named support"],
  },
];

export default function PricingPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">Pricing that can change with the network</h1>
        <p className="mt-3 max-w-2xl text-muted">Placeholder commercial packaging — swap numbers without touching the booking engine.</p>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.name} className="p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{plan.name}</p>
              <p className="mt-3 text-3xl font-semibold">{plan.price}</p>
              <p className="mt-2 text-sm text-muted">{plan.note}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
