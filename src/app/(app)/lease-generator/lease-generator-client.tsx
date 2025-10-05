
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { handleGenerateLease } from "./actions";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader, Clipboard, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  template: z.string().min(50, "Template must be at least 50 characters long."),
  tenantName: z.string().min(2, "Tenant name is required."),
  propertyName: z.string().min(2, "Property name is required."),
  propertyAddress: z.string().min(10, "Property address is required."),
  leaseStartDate: z.string().min(1, "Start date is required."),
  leaseEndDate: z.string().min(1, "End date is required."),
  rentAmount: z.coerce.number().positive("Rent must be a positive number."),
  securityDepositAmount: z.coerce.number().positive("Security deposit must be a positive number."),
  lateFeeAmount: z.coerce.number().nonnegative("Late fee cannot be negative."),
  localRegulations: z.string().min(10, "Local regulations must be specified."),
});

const defaultLeaseTemplate = `LEASE AGREEMENT

This Lease Agreement (the "Agreement") is made and entered into on [Date] by and between the Landlord, [Landlord Name/Company], and the Tenant, {{tenantName}}.

1. PROPERTY. Landlord leases to Tenant the premises at {{propertyAddress}} (the "Property").
2. TERM. The term of this lease is from {{leaseStartDate}} to {{leaseEndDate}}.
3. RENT. Tenant shall pay Landlord monthly rent of $\{{rentAmount}}, due on the 1st of each month.
4. SECURITY DEPOSIT. Tenant shall pay a security deposit of $\{{securityDepositAmount}}.
5. LATE FEE. A late fee of $\{{lateFeeAmount}} will be charged for rent paid after the 5th of the month.
6. GOVERNING LAW. This Agreement shall be governed by the laws and regulations of {{localRegulations}}.

... (Add other standard clauses as needed) ...

IN WITNESS WHEREOF, the parties have executed this Agreement.

Landlord: _________________________
Tenant: _________________________
`;

export function LeaseGeneratorClient() {
  const [generatedLease, setGeneratedLease] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      template: defaultLeaseTemplate,
      tenantName: "",
      propertyName: "",
      propertyAddress: "",
      leaseStartDate: new Date().toISOString().split("T")[0],
      leaseEndDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split("T")[0],
      rentAmount: 1200,
      securityDepositAmount: 1200,
      lateFeeAmount: 50,
      localRegulations: "State of California",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedLease("");
    const result = await handleGenerateLease(values);
    setIsLoading(false);
    if (result.success && result.data) {
        setGeneratedLease(result.data.leaseAgreement);
    } else {
      let errorMessage = "An unknown error occurred.";
      if(result.error && result.error._errors && result.error._errors.length > 0){
        errorMessage = result.error._errors.join(", ");
      }
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: errorMessage,
      });
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLease);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="template"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lease Template</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter your lease template here..." {...field} rows={10}/>
                  </FormControl>
                  <FormDescription>
                    Use placeholders like {`{{tenantName}}`} for dynamic values.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <FormField control={form.control} name="tenantName" render={({ field }) => ( <FormItem><FormLabel>Tenant Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="propertyName" render={({ field }) => ( <FormItem><FormLabel>Property Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
            </div>
            <FormField control={form.control} name="propertyAddress" render={({ field }) => ( <FormItem><FormLabel>Property Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
            <div className="grid sm:grid-cols-2 gap-4">
              <FormField control={form.control} name="leaseStartDate" render={({ field }) => ( <FormItem><FormLabel>Lease Start Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="leaseEndDate" render={({ field }) => ( <FormItem><FormLabel>Lease End Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <FormField control={form.control} name="rentAmount" render={({ field }) => ( <FormItem><FormLabel>Rent Amount</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="securityDepositAmount" render={({ field }) => ( <FormItem><FormLabel>Security Deposit</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="lateFeeAmount" render={({ field }) => ( <FormItem><FormLabel>Late Fee</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
            </div>
            <FormField control={form.control} name="localRegulations" render={({ field }) => ( <FormItem><FormLabel>Local Regulations</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader className="mr-2 h-4 w-4 animate-spin" />}
              Generate Lease
            </Button>
          </form>
        </Form>
      </div>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Generated Lease Agreement</h3>
        <Card className="h-full min-h-[500px]">
          <CardContent className="p-0 relative h-full">
          {generatedLease && (
            <div className="absolute top-4 right-4 z-10">
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Clipboard className="h-4 w-4" />}
                </Button>
            </div>
            )}
            {isLoading ? (
                <div className="flex items-center justify-center h-full">
                    <Loader className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
                <pre className="p-6 whitespace-pre-wrap text-sm font-code overflow-auto h-full block">
                    {generatedLease || "The generated lease agreement will appear here."}
                </pre>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
