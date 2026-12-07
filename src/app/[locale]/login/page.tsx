import { Card } from '@/components/ui/card';
import { Wordmark } from '@/components/shell/Wordmark';
import { Link } from '@/i18n/navigation';
import { getBrand } from '@/lib/brand';
import { LocaleSwitch } from '@/modules/identity/components/LocaleSwitch';
import { LoginForm } from '@/modules/identity/components/LoginForm';
import { clockCodeSchema } from '@/modules/staff-clock/model';

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ clock?: string }> }) {
  const brand = getBrand(process.env);
  const clock = clockCodeSchema.safeParse((await searchParams).clock);
  return (
    <main className="relative flex min-h-screen flex-col bg-surface-muted px-4">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between py-5">
        <Link
          href="/"
          className="font-serif text-lg font-medium tracking-tight text-ink transition-colors hover:text-ink-muted"
        >
          {brand.name}
        </Link>
        <LocaleSwitch query={clock.success ? { clock: clock.data } : undefined} />
      </header>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center pb-16">
        <Card className="flex flex-col gap-6 rounded-2xl border-line bg-surface p-7 sm:p-8">
          <div className="border-b border-line pb-5">
            <Wordmark name={brand.name} tagline={brand.tagline} />
          </div>
          <LoginForm clockCode={clock.success ? clock.data : undefined} />
        </Card>
      </div>
    </main>
  );
}
