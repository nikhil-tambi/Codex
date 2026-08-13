# Tambi Timbers Quote Generator

A browser-based quote generator prototype built around the Final-02 Pricing Master.

## Current workflow

1. Load `Pricing_Master_Final-02.xlsx` in the app. The workbook is read-only.
2. Upload or paste a customer/supplier requirement.
3. AI extracts and matches products against the master. It never supplies prices.
4. Enter the pricing instruction for this quote only.
5. Review the matched products.
6. Calculate the quote.
7. Review the customer-facing rates and totals.

## Commercial rules

- Pricing Master is the source of truth for recurring prices.
- Quote-specific markup/discount is entered each time and is not written back to the master.
- Do not guess or silently substitute a product/specification.
- Do not invent quantities.
- Master GST treatment is preserved.
- Internal pricing logic is not intended for customer output.

## Deployment

This is a Next.js app and can be deployed to Vercel from the `quote-generator-v1` branch.

Required environment variable:
`OPENAI_API_KEY`

Optional:
`OPENAI_MODEL=gpt-5.6`

## Important V1 limitation

The current calculation endpoint is intentionally a first-pass engine. Before production use, it should be tested against the actual Final-02 workbook and representative quotes, especially sheet-area calculations, HDF/MDF logic, flush-door dimensional calculations, GST presentation, quote terms and the final PDF format.
