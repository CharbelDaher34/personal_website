import { renderToBuffer } from "@react-pdf/renderer";
import { CvDocument } from "@/components/CvDocument";
import { cvFileName, portfolio } from "@/lib/portfolio";

// Built once with the site, from the same data as the pages.
export const dynamic = "force-static";

export async function GET() {
    const pdf = await renderToBuffer(<CvDocument data={portfolio} />);
    return new Response(new Uint8Array(pdf), {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `inline; filename="${cvFileName}"`,
        },
    });
}
