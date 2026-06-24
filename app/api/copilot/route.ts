import { NextRequest, NextResponse } from "next/server";

const mockResponses: Record<string, string[]> = {
  attendance: [
    "You can clock in using the button on your Attendance page. Make sure location is enabled for verification.",
    "Your attendance is tracked daily. Late arrivals after 9:30 AM are flagged as exceptions.",
    "To request a manual attendance correction, contact your HR or manager.",
  ],
  leave: [
    "You can apply for leave from the Leave Management page. Select type, dates, and add a reason.",
    "Your leave balance resets at the start of each calendar year.",
    "Leave requests go to your reporting manager first, then HR for final approval.",
  ],
  payroll: [
    "Your payslip is generated on the last working day of each month.",
    "For India employees: PF is 12% of basic salary. ESI applies if salary is below ₹21,00,000/month.",
    "For US employees: Federal and state taxes are deducted automatically based on your W-4.",
  ],
  recruitment: [
    "You can view all active job postings and move candidates through the pipeline.",
    "Interview scheduling can be done directly from the candidate detail view.",
    "Candidate status updates are reflected in real-time across the pipeline board.",
  ],
  onboarding: [
    "Welcome! Start by completing your pre-joining tasks — they're marked by priority.",
    "Make sure to upload your documents before your joining date.",
    "Your buddy and manager have been notified of your joining. Feel free to reach out to them!",
  ],
  performance: [
    "Set your goals for this quarter from the Performance page.",
    "OKRs are reviewed at the end of each quarter. Make sure your key results are updated.",
    "Your manager will initiate the review cycle — you'll get notified when it's time for self-assessment.",
  ],
  default: [
    "I'm your HR Copilot! I can help with attendance, leave, payroll, documents, and more.",
    "Feel free to ask me anything about HR policies, your benefits, or how to use WorkFlow.",
    "For urgent HR issues, you can also reach out directly to your HR Specialist.",
  ],
};

function getMockReply(
  message: string,
  currentView: string,
  userRole: string,
  isOnboarding: boolean
): string {
  if (isOnboarding) {
    const responses = mockResponses["onboarding"];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  const view = currentView?.toLowerCase() ?? "";
  const msg = message?.toLowerCase() ?? "";
  const keyword = Object.keys(mockResponses).find(
    (key) => view.includes(key) || msg.includes(key)
  );
  const responses = mockResponses[keyword ?? "default"];
  return responses[Math.floor(Math.random() * responses.length)];
}

export async function POST(req: NextRequest) {
  const { message, currentView, userRole, isOnboarding } = await req.json();
  await new Promise((resolve) => setTimeout(resolve, 800));
  const reply = getMockReply(message, currentView, userRole, isOnboarding);
  return NextResponse.json({ reply });
}
