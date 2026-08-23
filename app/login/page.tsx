import { LoginForm } from "@/components/auth/login-form";
import { Logo } from "@/components/brand/logo";
import { pageMeta } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = pageMeta("Sign in", "Access customer, courier or operations dashboards.", "/login");

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="grid min-h-full lg:grid-cols-2">
      <div className="hidden bg-navy-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo light />
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Operations, customers and couriers. One network.</h1>
          <p className="mt-4 max-w-md text-white/60">{siteConfig.tagline}</p>
        </div>
        <p className="text-xs text-white/35">Demo Mode uses local mock services. No external keys required.</p>
      </div>
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-semibold tracking-tight">Sign in</h2>
          <p className="mt-2 text-sm text-muted">Use a demo account or your own credentials stored in the local store.</p>
          <LoginForm next={next} />
        </div>
      </div>
    </div>
  );
}
