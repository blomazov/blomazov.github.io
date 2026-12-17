export const site = {
    email: {
        label: "borys.lomazov@stud.h-da.de",
        href: "mailto:borys.lomazov@stud.h-da.de",
    },

    orcid: {
        label: "0009-0002-2379-5312",
        href: "https://orcid.org/0009-0002-2379-5312",
    },

    linkedin: {
        label: "linkedin.com/in/borys-lomazov",
        href: "https://www.linkedin.com/in/borys-lomazov",
    },

    documents: {
        cvGerman: "/documents/lebenslauf.pdf",
        cvEnglish: "/documents/cv.pdf",
    },

    venues: {
        wscg2026: "https://www.wscg.cz/",
        ftc2026: "https://saiconference.com/Conferences/FTC2026",
        itcon: "https://itcon.org/volume/2026",
    },

    publications: {
        wscg2026: "https://doi.org/10.24132/CSRN.2026-D73",
        ftc2026: null as string | null,
        itconArticle: "https://doi.org/10.36680/j.itcon.2026.065",
    },
} as const;