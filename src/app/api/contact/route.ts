import { NextResponse } from "next/server";
import { Resend } from "resend";
import portfolioData from "@/data/portfolio.json";

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();
        const resend = new Resend(process.env.RESEND_API_KEY);

        // Resend reports a failed send in `error`; it does not throw.
        const { error } = await resend.emails.send({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: [portfolioData.personalInfo.email],
            subject: `New Contact Form Submission from ${name}`,
            replyTo: email,
            text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        });
        if (error) throw error;

        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error("Contact form failed:", error);
        return NextResponse.json({ error: "Message not sent" }, { status: 500 });
    }
}
