"use server";

import { generateLeaseAgreement, GenerateLeaseAgreementInput } from "@/ai/flows/automated-lease-generation";
import { z } from "zod";

const GenerateLeaseAgreementInputSchema = z.object({
    template: z.string().min(50, "Template must be at least 50 characters long."),
    tenantName: z.string().min(2, "Tenant name is required."),
    propertyName: z.string().min(2, "Property name is required."),
    propertyAddress: z.string().min(10, "Property address is required."),
    leaseStartDate: z.string(),
    leaseEndDate: z.string(),
    rentAmount: z.coerce.number().positive("Rent must be a positive number."),
    securityDepositAmount: z.coerce.number().positive("Security deposit must be a positive number."),
    lateFeeAmount: z.coerce.number().nonnegative("Late fee cannot be negative."),
    localRegulations: z.string().min(10, "Local regulations must be specified."),
});


export async function handleGenerateLease(data: GenerateLeaseAgreementInput) {
    const parsed = GenerateLeaseAgreementInputSchema.safeParse(data);

    if (!parsed.success) {
        return { success: false, error: parsed.error.format() };
    }

    try {
        const result = await generateLeaseAgreement(parsed.data);
        return { success: true, data: result };
    } catch (e) {
        console.error(e);
        const error = e instanceof Error ? e.message : "An unknown error occurred.";
        return { success: false, error: { _errors: [error] } };
    }
}
