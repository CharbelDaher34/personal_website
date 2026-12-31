import { ContactForm } from "@/components/ContactForm";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin } from "lucide-react";
import { portfolio } from "@/lib/portfolio";

export default function ContactPage() {
    const { email, location } = portfolio.personalInfo;
    // Without a Resend key the form could not send anything, so only the email address is shown.
    const canSend = Boolean(process.env.RESEND_API_KEY);

    return (
        <div className="container pt-28 pb-12 md:pb-24">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight mb-4">Get in Touch</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Have a project in mind? I&apos;d love to hear about it. Send me a message and I&apos;ll get back to you as soon as possible.
                    </p>
                </div>

                <div className={canSend ? "grid gap-8 md:grid-cols-3" : "mx-auto max-w-md"}>
                    {/* Contact Info */}
                    <div className="space-y-4">
                        <Card>
                            <CardHeader>
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>
                                <CardTitle className="text-lg">Email</CardTitle>
                                <CardDescription><a href={`mailto:${email}`} className="hover:underline">{email}</a></CardDescription>
                            </CardHeader>
                        </Card>



                        <Card>
                            <CardHeader>
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                    <MapPin className="h-5 w-5 text-primary" />
                                </div>
                                <CardTitle className="text-lg">Location</CardTitle>
                                <CardDescription>{location}</CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                    {canSend && <ContactForm />}
                </div>
            </div>
        </div>
    );
}
