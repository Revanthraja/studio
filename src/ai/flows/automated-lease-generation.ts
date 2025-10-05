'use server';

/**
 * @fileOverview A flow for generating lease agreements from customizable templates.
 *
 * - generateLeaseAgreement - A function that generates a lease agreement.
 * - GenerateLeaseAgreementInput - The input type for the generateLeaseAgreement function.
 * - GenerateLeaseAgreementOutput - The return type for the generateLeaseAgreement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLeaseAgreementInputSchema = z.object({
  template: z
    .string()
    .describe('The template for the lease agreement, with placeholders for customizable fields.'),
  tenantName: z.string().describe('The name of the tenant.'),
  propertyName: z.string().describe('The name of the property.'),
  propertyAddress: z.string().describe('The address of the property.'),
  leaseStartDate: z.string().describe('The start date of the lease (YYYY-MM-DD).'),
  leaseEndDate: z.string().describe('The end date of the lease (YYYY-MM-DD).'),
  rentAmount: z.number().describe('The monthly rent amount.'),
  securityDepositAmount: z.number().describe('The security deposit amount.'),
  lateFeeAmount: z.number().describe('The late fee amount.'),
  localRegulations: z.string().describe('The local regulations to comply with.'),
});
export type GenerateLeaseAgreementInput = z.infer<
  typeof GenerateLeaseAgreementInputSchema
>;

const GenerateLeaseAgreementOutputSchema = z.object({
  leaseAgreement: z.string().describe('The generated lease agreement.'),
});
export type GenerateLeaseAgreementOutput = z.infer<
  typeof GenerateLeaseAgreementOutputSchema
>;

export async function generateLeaseAgreement(
  input: GenerateLeaseAgreementInput
): Promise<GenerateLeaseAgreementOutput> {
  return generateLeaseAgreementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLeaseAgreementPrompt',
  input: {schema: GenerateLeaseAgreementInputSchema},
  output: {schema: GenerateLeaseAgreementOutputSchema},
  prompt: `You are an expert in generating lease agreements.

  Generate a lease agreement based on the provided template and information, ensuring compliance with local regulations.

  Template:
  {{template}}

  Tenant Name: {{tenantName}}
  Property Name: {{propertyName}}
  Property Address: {{propertyAddress}}
  Lease Start Date: {{leaseStartDate}}
  Lease End Date: {{leaseEndDate}}
  Rent Amount: {{rentAmount}}
  Security Deposit Amount: {{securityDepositAmount}}
  Late Fee Amount: {{lateFeeAmount}}
  Local Regulations: {{localRegulations}}
  \n
  Ensure that the generated lease agreement is complete, accurate, and legally compliant.
  Follow all formatting and style guidelines outlined in the template.
  Do not add any additional terms or conditions beyond what is specified in the template and input data.
  Return just the agreement and nothing else.
  `,
});

const generateLeaseAgreementFlow = ai.defineFlow(
  {
    name: 'generateLeaseAgreementFlow',
    inputSchema: GenerateLeaseAgreementInputSchema,
    outputSchema: GenerateLeaseAgreementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
