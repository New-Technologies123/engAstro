// Source: https://ufa.hh.ru/employer/10682801?tab=VACANCIES
// Verified against HH.ru open vacancies on 2026-12-08.
// English translations; refresh this snapshot when the employer updates its listings.
export type VacancyType = 'ufa' | 'nefteyugansk' | 'shift';

export type VacancyData = {
    id: string;
    title: string;
    experience: string;
    employment: string;
    schedule: string;
    type: VacancyType;
    searchText: string;
};

export const vacancies: VacancyData[] = [
    {
        "id": "140139398",
        "title": "Welding and Installation Crew",
        "experience": "Experience: 1–3 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "welding and installation crew ufa"
    },
    {
        "id": "140212085",
        "title": "Chief Design Engineer",
        "experience": "Experience: 3–6 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "chief design engineer ufa"
    },
    {
        "id": "140102018",
        "title": "Chief Metrologist",
        "experience": "Experience: 3–6 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "chief metrologist ufa"
    },
    {
        "id": "139424125",
        "title": "Electrical Panel Assembly Technician — Power and Low-Current Systems",
        "experience": "Experience: 1–3 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "electrical panel assembly technician — power and low-current systems ufa"
    },
    {
        "id": "140007243",
        "title": "Band Saw Operator",
        "experience": "No experience required",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off; 3 days on, 3 days off; 2 days on, 2 days off",
        "type": "ufa",
        "searchText": "band saw operator ufa"
    },
    {
        "id": "140211012",
        "title": "Head of Quality Control",
        "experience": "Experience: 3–6 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "head of quality control ufa"
    },
    {
        "id": "139523037",
        "title": "HR Administration Specialist",
        "experience": "Experience: 1–3 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "hr administration specialist ufa"
    },
    {
        "id": "139293796",
        "title": "Oilfield Equipment Technician (Nefteyugansk)",
        "experience": "No experience required",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "nefteyugansk",
        "searchText": "oilfield equipment technician (nefteyugansk) nefteyugansk"
    },
    {
        "id": "139649339",
        "title": "Loader (Nizhegorodka, Ufa)",
        "experience": "No experience required",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "loader (nizhegorodka, ufa) ufa"
    },
    {
        "id": "140104937",
        "title": "Category C Driver (Orenburg and Samara Regions)",
        "experience": "Experience: 1–3 years",
        "employment": "Rotational work: 30 days",
        "schedule": "Schedule: Other schedule options",
        "type": "shift",
        "searchText": "category c driver (orenburg and samara regions) shift"
    },
    {
        "id": "139572612",
        "title": "Category C Driver — Purneftegas Well Dewaxing Operations",
        "experience": "Experience: 3–6 years",
        "employment": "Rotational work: 30 days",
        "schedule": "Schedule: Other schedule options",
        "type": "shift",
        "searchText": "category c driver — purneftegas well dewaxing operations shift"
    }
];

export const vacancyLinks: Record<string, string> = {
    "139293796": "https://ufa.hh.ru/vacancy/139293796",
    "139424125": "https://ufa.hh.ru/vacancy/139424125",
    "139523037": "https://ufa.hh.ru/vacancy/139523037",
    "139572612": "https://ufa.hh.ru/vacancy/139572612",
    "139649339": "https://ufa.hh.ru/vacancy/139649339",
    "140007243": "https://ufa.hh.ru/vacancy/140007243",
    "140102018": "https://ufa.hh.ru/vacancy/140102018",
    "140104937": "https://ufa.hh.ru/vacancy/140104937",
    "140139398": "https://ufa.hh.ru/vacancy/140139398",
    "140211012": "https://ufa.hh.ru/vacancy/140211012",
    "140212085": "https://ufa.hh.ru/vacancy/140212085"
};
