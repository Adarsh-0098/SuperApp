'use server';
/**
 * @fileOverview A flow for generating a unique hash for a product.
 *
 * - generateProductHash - A function that generates a SHA-256 hash for a product.
 * - ProductHashInput - The input type for the generateProductHash function.
 * - ProductHashOutput - The return type for the generateProductHash function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import crypto from 'crypto';

const ProductHashInputSchema = z.object({
  name: z.string().describe('The name of the product.'),
  batch: z.string().describe('The batch number of the product.'),
  factory: z.string().describe('The factory where the product was made.'),
  date: z.string().describe('The manufacturing date of the product.'),
});
export type ProductHashInput = z.infer<typeof ProductHashInputSchema>;

const ProductHashOutputSchema = z.object({
  hash: z.string().describe('The SHA-256 hash of the product details.'),
});
export type ProductHashOutput = z.infer<typeof ProductHashOutputSchema>;

export async function generateProductHash(input: ProductHashInput): Promise<ProductHashOutput> {
  return generateProductHashFlow(input);
}

const generateProductHashFlow = ai.defineFlow(
  {
    name: 'generateProductHashFlow',
    inputSchema: ProductHashInputSchema,
    outputSchema: ProductHashOutputSchema,
  },
  async (input) => {
    const productString = `${input.name}-${input.batch}-${input.factory}-${input.date}`;
    const hash = crypto.createHash('sha256').update(productString).digest('hex');
    return { hash };
  }
);
