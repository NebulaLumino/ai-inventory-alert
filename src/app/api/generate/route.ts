import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { sku, productName, currentStock, reorderPoint, leadTimeDays, safetyStock, avgDailySales, supplierName } = await req.json();
    if (!productName?.trim()) return NextResponse.json({ error: "Product name is required." }, { status: 400 });
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert inventory management analyst. Generate reorder alerts, stockout risk analysis, and supplier communication templates." },
        { role: "user", content: `Generate inventory alert analysis for the following product:

**Product:** ${productName} | SKU: ${sku || "N/A"}
**Current Stock:** ${currentStock || 0} units
**Reorder Point:** ${reorderPoint || "Calculate from data"}
**Safety Stock:** ${safetyStock || "Standard (2 weeks supply)"}
**Lead Time:** ${leadTimeDays || 7} days
**Avg Daily Sales:** ${avgDailySales || "Unknown"} units/day
**Supplier:** ${supplierName || "Primary supplier"}

**Please generate:**

## Reorder Alert Summary
Current stock status: OK / Low / Critical / Stockout Risk. Days of inventory remaining.

## Reorder Point Calculation
Formula and calculated reorder point based on lead time + safety stock.

## Stockout Risk Analysis
Risk level (Low/Medium/High/Critical), days until stockout, recommended action.

## Priority Alerts
Alert list by urgency: 🔴 Critical, 🟡 Warning, 🟢 Info

## Supplier Communication Template
Ready-to-use email/PO template to reorder from ${supplierName || "supplier"}.

## Restocking Recommendation
Optimal order quantity, expected restock date, carrying cost considerations.

## Long-Term Inventory Strategy
Suggestions for improving inventory accuracy, demand forecasting, and supplier reliability.

Format with ### headers and clear sections.` },
      ],
      max_tokens: 2000, temperature: 0.7,
    });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "" });
  } catch (err) { console.error(err); return NextResponse.json({ error: "Generation failed." }, { status: 500 }); }
}
