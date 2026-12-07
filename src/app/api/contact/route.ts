import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
  botcheck?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam guard
  if (body.botcheck && body.botcheck.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Spam check triggered." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const service = (body.service ?? "").trim();
  const budget = (body.budget ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please share brief project details (at least 10 characters)." },
      { status: 400 }
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "MISSING_ACCESS_KEY",
        error:
          "Web3Forms delivery is awaiting WEB3FORMS_ACCESS_KEY in your environment variables. Please configure it or use WhatsApp/Email directly.",
      },
      { status: 503 }
    );
  }

  try {
    const web3Res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Kannan Digital Enquiry: ${service || "Growth Marketing"} — ${name}`,
        from_name: "Kannan Digital Portfolio",
        replyto: email,
        name,
        email,
        phone: phone || "Not provided",
        service: service || "Not specified",
        budget: budget || "Not specified",
        message,
        botcheck: "",
      }),
    });

    const data = (await web3Res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!web3Res.ok || !data?.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            data?.message ||
            "Unable to deliver your message right now. Please reach out via WhatsApp or email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your enquiry has been delivered to Kannan S.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Network error while contacting the submission service. Please try again or reach out via WhatsApp.",
      },
      { status: 502 }
    );
  }
}
