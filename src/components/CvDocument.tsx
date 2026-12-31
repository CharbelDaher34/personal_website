import { Document, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { PortfolioData } from "@/types/portfolio";

const s = StyleSheet.create({
    page: { paddingVertical: 36, paddingHorizontal: 42, fontFamily: "Helvetica", fontSize: 9.5, lineHeight: 1.4, color: "#1a1a1a" },
    name: { fontFamily: "Helvetica-Bold", fontSize: 20, lineHeight: 1.2 },
    role: { fontSize: 12, marginTop: 2 },
    contact: { flexDirection: "row", flexWrap: "wrap", columnGap: 14, marginTop: 6 },
    link: { color: "#1d4ed8", textDecoration: "none" },
    heading: { fontFamily: "Helvetica-Bold", fontSize: 11.5, marginTop: 13, marginBottom: 6, paddingBottom: 2, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
    entry: { marginBottom: 7 },
    row: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
    bold: { fontFamily: "Helvetica-Bold" },
    muted: { color: "#555555" },
    bullet: { flexDirection: "row", marginTop: 1.5 },
    dot: { width: 10 },
    fill: { flex: 1 },
});

function Bullets({ items }: { items: string[] }) {
    return items.map((item) => (
        <View key={item} style={s.bullet}>
            <Text style={s.dot}>•</Text>
            <Text style={s.fill}>{item}</Text>
        </View>
    ));
}

function Heading({ children }: { children: string }) {
    return <Text style={s.heading} minPresenceAhead={50}>{children}</Text>;
}

export function CvDocument({ data }: { data: PortfolioData }) {
    const { personalInfo: me, experience, education, skills, languages, certifications } = data;
    const projects = data.projects.filter((project) => project.in_cv);

    return (
        <Document title={`${me.name} - CV`} author={me.name}>
            <Page size="A4" style={s.page}>
                <Text style={s.name}>{me.name}</Text>
                <Text style={s.role}>{me.role}</Text>
                <View style={s.contact}>
                    <Text>{me.location}</Text>
                    <Link style={s.link} src={`mailto:${me.email}`}>{me.email}</Link>
                    {me.phone && <Text>{me.phone}</Text>}
                    {me.linkedin && <Link style={s.link} src={me.linkedin}>LinkedIn</Link>}
                    {me.github && <Link style={s.link} src={me.github}>GitHub</Link>}
                </View>

                {experience.length > 0 && <Heading>Experience</Heading>}
                {experience.map((job) => (
                    <View key={job.job_title + job.start_date + job.company} style={s.entry}>
                        <View style={s.row} wrap={false} minPresenceAhead={24}>
                            <Text style={s.fill}><Text style={s.bold}>{job.job_title}</Text>, {job.company}</Text>
                            <Text style={s.muted}>{job.start_date} - {job.end_date || "Present"} | {job.location}</Text>
                        </View>
                        {job.description ? <Text>{job.description}</Text> : null}
                        <Bullets items={[...(job.cv_achievements ?? []), ...(job.achievements ?? [])]} />
                    </View>
                ))}

                {education.length > 0 && <Heading>Education</Heading>}
                {education.map((item) => (
                    <View key={item.degree} style={s.entry} wrap={false}>
                        <View style={s.row}>
                            <Text style={[s.fill, s.bold]}>{item.degree}</Text>
                            <Text style={s.muted}>{item.startDate} - {item.endDate} | {item.location}</Text>
                        </View>
                        <Text>{item.school}</Text>
                    </View>
                ))}

                {projects.length > 0 && <Heading>Projects</Heading>}
                {projects.map((project) => (
                    <View key={project.slug.current} style={s.entry} wrap={false}>
                        {project.project_url
                            ? <Link style={[s.link, s.bold]} src={project.project_url}>{project.title}</Link>
                            : <Text style={s.bold}>{project.title}</Text>}
                        <Text>{project.short_summary}{project.live && project.context ? ` ${project.context}.` : ""}</Text>
                        <Text style={s.muted}>{project.tech_stack.join(", ")}</Text>
                    </View>
                ))}

                {skills.length > 0 && <Heading>Skills</Heading>}
                {skills.map((group) => (
                    <Text key={group.label}><Text style={s.bold}>{group.label}: </Text>{group.items.join(", ")}</Text>
                ))}
                {languages.length > 0 && <Text><Text style={s.bold}>Languages: </Text>{languages.join(", ")}</Text>}

                {certifications.length > 0 && <Heading>Certifications</Heading>}
                <Bullets items={certifications.map((c) => [c.name, c.issuer, c.date].filter(Boolean).join(", "))} />
            </Page>
        </Document>
    );
}
