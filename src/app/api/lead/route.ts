type LeadPayload = {
  name?: string;
  email?: string;
  company?: string;
  teamSize?: string;
  goal?: string;
};

const submissions: Array<
  LeadPayload & { id: string; submittedAt: string }
> = [];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const payload = (await request.json()) as LeadPayload;

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const company = payload.company?.trim() ?? "";
  const teamSize = payload.teamSize?.trim() ?? "";
  const goal = payload.goal?.trim() ?? "";

  if (!name || !email || !company || !teamSize || !goal) {
    return Response.json(
      { message: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (!isValidEmail(email)) {
    return Response.json(
      { message: "Please enter a valid work email address." },
      { status: 400 },
    );
  }

  submissions.push({
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    name,
    email,
    company,
    teamSize,
    goal,
  });

  return Response.json({
    message: "Your demo request has been received. We will reach out soon.",
    totalSubmissions: submissions.length,
  });
}
