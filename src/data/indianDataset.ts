export interface TransactionItem {
  id: string;
  date: string;
  rawText: string;
  channel: 'UPI' | 'Card' | 'AutoPay' | 'IMPS';
  merchant: string;
  amount: number;
  category: 'Food & Dining' | 'Housing' | 'Subscriptions' | 'Travel & Local' | 'Shopping' | 'Investments';
  isRecurring: boolean;
  needsVsWants: 'Need' | 'Want' | 'Leak' | 'Wealth';
  note?: string;
}

export const DEV_PROFILE = {
  name: 'Dev',
  tagline: 'Great at debugging code. Terrible at debugging his bank account.',
  role: '24 y/o Software Engineer · India',
  monthlySalary: 65000,
  monthEndBalance: 1420,
  emergencyFundCurrent: 72000,
  monthlyCoreExpenses: 34000,
  emergencyTargetMonths: 6,
};

export const INDIAN_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'tx-01',
    date: '02 Nov',
    rawText: 'UPI/DR/4307192/CHAI-SAMOSA-CORNER/HDFC/140.00',
    channel: 'UPI',
    merchant: 'Evening Chai & Snacks',
    amount: 140,
    category: 'Food & Dining',
    isRecurring: false,
    needsVsWants: 'Want',
  },
  {
    id: 'tx-02',
    date: '03 Nov',
    rawText: 'IMPS/DR/2BHK-FLAT-RENT-NOV/14500.00',
    channel: 'IMPS',
    merchant: '2BHK Flat Rent',
    amount: 14500,
    category: 'Housing',
    isRecurring: true,
    needsVsWants: 'Need',
  },
  {
    id: 'tx-03',
    date: '05 Nov',
    rawText: 'UPI/DR/SWIGGY-LATE-NIGHT-BIRYANI/540.00',
    channel: 'UPI',
    merchant: 'Swiggy Late-Night Order',
    amount: 540,
    category: 'Food & Dining',
    isRecurring: false,
    needsVsWants: 'Want',
  },
  {
    id: 'tx-04',
    date: '07 Nov',
    rawText: 'AUTOPAY/SI/STREAMFLIX-4K-ULTRA/649.00',
    channel: 'AutoPay',
    merchant: 'StreamFlix 4K (Unused 3 mos)',
    amount: 649,
    category: 'Subscriptions',
    isRecurring: true,
    needsVsWants: 'Leak',
    note: 'Zero watch hours in 74 days',
  },
  {
    id: 'tx-05',
    date: '10 Nov',
    rawText: 'UPI/DR/WEEKEND-DINNER-SPLIT-FRIENDS/2180.00',
    channel: 'UPI',
    merchant: 'Weekend Dinner Split',
    amount: 2180,
    category: 'Food & Dining',
    isRecurring: false,
    needsVsWants: 'Want',
  },
  {
    id: 'tx-06',
    date: '12 Nov',
    rawText: 'AUTOPAY/SI/CLOUDPRO-FREE-TRIAL-CONV/899.00',
    channel: 'AutoPay',
    merchant: 'CloudPro App (Forgot Trial)',
    amount: 899,
    category: 'Subscriptions',
    isRecurring: true,
    needsVsWants: 'Leak',
    note: 'Auto-converted from 7-day trial',
  },
  {
    id: 'tx-07',
    date: '15 Nov',
    rawText: 'UPI/DR/NIFTY50-INDEX-SIP/5000.00',
    channel: 'UPI',
    merchant: 'Nifty 50 Index SIP',
    amount: 5000,
    category: 'Investments',
    isRecurring: true,
    needsVsWants: 'Wealth',
  },
  {
    id: 'tx-08',
    date: '18 Nov',
    rawText: 'AUTOPAY/SI/PREMIUM-GYM-AUTODEBIT/1299.00',
    channel: 'AutoPay',
    merchant: 'Gym Membership Auto-Debit',
    amount: 1299,
    category: 'Subscriptions',
    isRecurring: true,
    needsVsWants: 'Leak',
    note: 'Last check-in: 41 days ago',
  },
  {
    id: 'tx-09',
    date: '21 Nov',
    rawText: 'CARD/POS/ZOMATO-WEEKEND-ORDERS/1460.00',
    channel: 'Card',
    merchant: 'Zomato Weekend Orders (x3)',
    amount: 1460,
    category: 'Food & Dining',
    isRecurring: false,
    needsVsWants: 'Want',
  },
  {
    id: 'tx-10',
    date: '25 Nov',
    rawText: 'UPI/DR/IMPULSE-SNEAKERS-DROP/4899.00',
    channel: 'UPI',
    merchant: 'Online Sneakers Impulse Buy',
    amount: 4899,
    category: 'Shopping',
    isRecurring: false,
    needsVsWants: 'Want',
  },
  {
    id: 'tx-11',
    date: '27 Nov',
    rawText: 'UPI/DR/ARTISAN-COFFEE-WORK-CAFE/1920.00',
    channel: 'UPI',
    merchant: 'Work Cafe Coffee Sessions',
    amount: 1920,
    category: 'Food & Dining',
    isRecurring: false,
    needsVsWants: 'Want',
  },
];

export const TRUE_FOOD_TOTAL = INDIAN_TRANSACTIONS.filter(
  (t) => t.category === 'Food & Dining'
).reduce((acc, t) => acc + t.amount, 0); // ₹6,240

export const TRUE_LEAK_TOTAL = INDIAN_TRANSACTIONS.filter(
  (t) => t.needsVsWants === 'Leak'
).reduce((acc, t) => acc + t.amount, 0); // ₹2,847

export const AI_STUDIO_LAB_1 = {
  title: 'Hands-On Lab #1: Turn Messy UPI Chaos into Clean JSON',
  durationMinutes: 8,
  studioUrl: 'https://aistudio.google.com',
  systemInstruction: `You are PaisaBot, a strict financial data extraction engine.
Never invent transactions or guess missing numbers.
Classify every transaction into: Food & Dining, Housing, Subscriptions, Shopping, Travel, or Investments.
Flag any forgotten/unused AutoPay items with needs_vs_wants = "Leak".`,
  userPrompt: `Extract all transactions from Dev's messy monthly UPI & AutoPay log below into structured JSON:

1) 02 Nov - UPI/DR/CHAI-SAMOSA-CORNER/140.00
2) 05 Nov - UPI/DR/SWIGGY-LATE-NIGHT/540.00
3) 07 Nov - AUTOPAY/STREAMFLIX-4K (unused 3 mos)/649.00
4) 10 Nov - UPI/DR/WEEKEND-DINNER-SPLIT/2180.00
5) 12 Nov - AUTOPAY/CLOUDPRO-FREE-TRIAL/899.00
6) 18 Nov - AUTOPAY/PREMIUM-GYM-AUTO (unused 41d)/1299.00
7) 21 Nov - CARD/ZOMATO-WEEKEND/1460.00
8) 27 Nov - UPI/DR/WORK-CAFE-COFFEE/1920.00`,
  jsonSchema: `{
  "type": "object",
  "properties": {
    "transactions": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "merchant": { "type": "string" },
          "amount_inr": { "type": "number" },
          "category": { "type": "string" },
          "is_recurring": { "type": "boolean" },
          "needs_vs_wants": { "type": "string", "enum": ["Need", "Want", "Leak", "Wealth"] }
        },
        "required": ["merchant", "amount_inr", "category", "needs_vs_wants"]
      }
    }
  }
}`,
};

export const CREDIT_CARD_FINE_PRINT = `ApexBank Titanium Credit Card — Key Fact Statement (Rev. Dec 2026)

Clause 11.2 (Promotional "No-Cost" EMI Offers): Merchant upfront discount offsets base interest ONLY. Under GST norms, 18% GST is levied every billing cycle on the underlying interest component (16% p.a. reducing balance) and is NEVER waived by the merchant.

Clause 14.3(b) (Processing & Foreclosure Charges): Every EMI conversion attracts a one-time non-refundable processing fee of ₹1,499 + 18% GST (₹1,769). Foreclosure attracts 3% of remaining principal + GST.

Clause 18.1 (Default / Late Payment Cascade): Missing the Minimum Amount Due by even 1 calendar day cancels the promotional interest-free period across ALL retail spends and triggers a 3.6% per month (43.2% APR) revolving finance charge plus ₹1,300 late fee.`;

export const AI_STUDIO_LAB_2 = {
  title: 'Hands-On Lab #2: Catch Hidden Bank Fees with Grounding',
  durationMinutes: 7,
  studioUrl: 'https://aistudio.google.com',
  systemInstruction: `You are PaisaBot's Compliance & Risk Auditor.
ONLY answer using facts explicitly present in the provided Key Fact Statement.
Every single fee or penalty you state MUST cite the exact Clause number (e.g., [Clause 14.3(b)]).
If a number is not in the document, say "Not stated in document."`,
  userPrompt: `Dev wants to buy an ₹85,000 PS5 Pro + GTA 6 bundle on "12-month No-Cost EMI" using this credit card.
1. Is it actually zero extra cost? List every hidden charge with exact Clause citations.
2. What happens if Dev pays just 1 day late?
3. Also enable "Grounding with Google Search" and check the current RBI Repo Rate in India.

--- KEY FACT STATEMENT ---
${CREDIT_CARD_FINE_PRINT}`,
};
