'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating ad headline suggestions.
 *
 * - generateAdHeadlineSuggestions - A function that handles the ad headline generation process.
 * - GenerateAdHeadlineSuggestionsInput - The input type for the generateAdHeadlineSuggestions function.
 * - GenerateAdHeadlineSuggestionsOutput - The return type for the generateAdHeadlineSuggestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateAdHeadlineSuggestionsInputSchema = z.object({
  businessName: z.string().describe('The name of the business.'),
  industry: z.string().describe('The industry the business operates in (e.g., "Restaurant", "Jewellery", "E-commerce").'),
  targetAudience: z.string().describe('The target audience for the ad campaign.'),
  productService: z.string().describe('The specific product or service the ad is for.'),
  keyBenefit: z.string().describe('The main benefit or unique selling proposition of the product/service.'),
  tone: z.string().describe('The desired tone for the ad headlines (e.g., "Exciting", "Luxurious", "Professional", "Playful").'),
  numberOfHeadlines: z.number().int().min(1).max(10).default(5).describe('The number of ad headlines to generate.'),
});
export type GenerateAdHeadlineSuggestionsInput = z.infer<typeof GenerateAdHeadlineSuggestionsInputSchema>;

const GenerateAdHeadlineSuggestionsOutputSchema = z.object({
  headlines: z.array(z.string()).describe('An array of AI-generated ad headline suggestions.'),
});
export type GenerateAdHeadlineSuggestionsOutput = z.infer<typeof GenerateAdHeadlineSuggestionsOutputSchema>;

export async function generateAdHeadlineSuggestions(
  input: GenerateAdHeadlineSuggestionsInput
): Promise<GenerateAdHeadlineSuggestionsOutput> {
  return generateAdHeadlineSuggestionsFlow(input);
}

const generateAdHeadlinesPrompt = ai.definePrompt({
  name: 'generateAdHeadlinesPrompt',
  input: { schema: GenerateAdHeadlineSuggestionsInputSchema },
  output: { schema: GenerateAdHeadlineSuggestionsOutputSchema },
  prompt: `You are a highly creative and experienced ad copywriter working for a premium digital marketing agency called "Vertex Ads".
Your goal is to generate compelling and effective ad headlines for a client based on the provided details.
The headlines should be {{tone}} in tone and highlight the key benefit for the target audience.

Client Business Name: {{{businessName}}}
Industry: {{{industry}}}
Target Audience: {{{targetAudience}}}
Product/Service: {{{productService}}}
Key Benefit/USP: {{{keyBenefit}}}

Generate exactly {{numberOfHeadlines}} distinct ad headline suggestions. Return them as a JSON array of strings.
Ensure the headlines are concise, attention-grabbing, and conversion-focused.
`,
});

const generateAdHeadlineSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateAdHeadlineSuggestionsFlow',
    inputSchema: GenerateAdHeadlineSuggestionsInputSchema,
    outputSchema: GenerateAdHeadlineSuggestionsOutputSchema,
  },
  async (input) => {
    const { output } = await generateAdHeadlinesPrompt(input);
    return output!;
  }
);
