import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Building, KeyRound, User } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="absolute top-0 left-0 w-full z-10 p-4 sm:p-6 md:p-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <KeyRound className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-primary">RentWise</h1>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center text-white">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 px-4">
            <h2 className="text-4xl md:text-6xl font-bold font-headline">Effortless Rent Management</h2>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
              A comprehensive solution for property managers and tenants. Streamline everything from payments to maintenance.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="font-bold">
                <Link href="/login/admin">
                  <User className="mr-2 h-5 w-5" /> Admin Login
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-bold">
                <Link href="/login/tenant">
                  <Building className="mr-2 h-5 w-5" /> Tenant Login
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-center font-headline">Why RentWise?</h3>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold font-headline">For Admins</h4>
                  <p className="mt-2 text-muted-foreground">
                    Manage multiple buildings, track payments, handle maintenance requests, and generate insightful reports, all from one dashboard.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold font-headline">For Tenants</h4>
                  <p className="mt-2 text-muted-foreground">
                    Easily pay rent online, submit maintenance requests, view your lease details, and communicate with property management.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold font-headline">AI-Powered</h4>
                  <p className="mt-2 text-muted-foreground">
                    Leverage our GenAI tool to automatically generate compliant lease agreements from your custom templates.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} RentWise. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
