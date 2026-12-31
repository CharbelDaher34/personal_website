import data from "@/data/portfolio.json";
import { PortfolioData } from "@/types/portfolio";

/** All of the site's content. The build fails here if portfolio.json is missing a required field. */
export const portfolio: PortfolioData = data;

export const cvUrl = portfolio.personalInfo.cv_url || "/cv.pdf";
export const cvFileName = `${portfolio.personalInfo.name.replace(/\s+/g, "_")}_CV.pdf`;
