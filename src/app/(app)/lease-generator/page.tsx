import { LeaseGeneratorClient } from "./lease-generator-client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LeaseGeneratorPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Automated Lease Generator
        </h2>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>AI-Powered Lease Creation</CardTitle>
            <CardDescription>
            Fill in the details below and provide a lease template. The AI will generate a legally compliant lease agreement by populating the template with the provided information and ensuring it adheres to local regulations.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <LeaseGeneratorClient />
        </CardContent>
      </Card>

    </div>
  );
}
