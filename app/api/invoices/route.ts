import { NextResponse } from 'next/server'

// Mock AI fraud-detection pipeline endpoint.
// Accepts multipart FormData (file, gstin, ownerPhone, gmailAccessToken)
// and returns a simulated risk analysis verdict.

const SIGNAL_LIBRARY = [
  'W-GST-01',
  'W-GST-04',
  'W-CTX-03',
  'W-DUP-02',
  'W-AMT-07',
  'W-VEN-05',
  'W-BNK-09',
]

const VENDORS = [
  { name: 'Meridian Supplies Pvt Ltd', amount: 184500 },
  { name: 'Apex Logistics LLP', amount: 92750 },
  { name: 'Nimbus Tech Solutions', amount: 256000 },
  { name: 'Veracore Industries', amount: 47300 },
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export async function POST(request: Request) {
  // Parse the incoming form data (best-effort; we only need it to simulate).
  let gstin = ''
  try {
    const form = await request.formData()
    gstin = String(form.get('gstin') ?? '')
  } catch {
    // ignore — still return a mock verdict
  }

  // Simulate pipeline latency.
  await new Promise((r) => setTimeout(r, 2600))

  const vendor = pick(VENDORS)
  const riskScore = Math.floor(Math.random() * 45) + 52 // 52 - 96, skew high for demo

  const riskTier =
    riskScore >= 80 ? 'Block payment' : riskScore >= 60 ? 'Manual review' : 'Approve'

  // Deterministic-ish selection of triggered signals based on score.
  const shuffled = [...SIGNAL_LIBRARY].sort(() => Math.random() - 0.5)
  const count = riskScore >= 80 ? 4 : riskScore >= 60 ? 3 : 1
  const signalsTriggered = shuffled.slice(0, count)

  const reasoning =
    riskScore >= 80
      ? `The submitted invoice exhibits multiple high-confidence fraud indicators. The vendor GSTIN ${gstin || '(provided)'} could not be matched to an active filing record, and the invoice amount deviates significantly from this vendor's historical baseline. Elastic search surfaced a near-duplicate invoice number submitted within the last 30 days. We strongly recommend blocking this payment pending manual verification.`
      : riskScore >= 60
        ? `This invoice shows moderate anomaly signals. While the GSTIN appears structurally valid, contextual scoring flagged an unusual billing pattern and a partial mismatch against prior submissions. We recommend a manual review before approving the payment.`
        : `This invoice passed the core validation checks with a low anomaly score. The vendor GSTIN resolves to an active record and the amount is consistent with expected ranges. No blocking signals were detected.`

  return NextResponse.json({
    riskScore,
    riskTier,
    signalsTriggered,
    reasoning,
    vendorName: vendor.name,
    invoiceAmount: vendor.amount,
  })
}
