// Source: https://ufa.hh.ru/employer/10682801?tab=VACANCIES
// Verified against HH.ru open vacancies on 2026-12-04.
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
        "id": "139424125",
        "title": "Electrical Panel Assembly Technician — Power and Low-Current Systems",
        "experience": "Experience: 1–3 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "electrical panel assembly technician — power and low-current systems ufa"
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
        "id": "140102018",
        "title": "Chief Metrologist",
        "experience": "Experience: 3–6 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "chief metrologist ufa"
    },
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
        "id": "140007243",
        "title": "Band Saw Operator",
        "experience": "No experience required",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off; 3 days on, 3 days off; 2 days on, 2 days off",
        "type": "ufa",
        "searchText": "band saw operator ufa"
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
        "id": "139649339",
        "title": "Loader (Nizhegorodka, Ufa)",
        "experience": "No experience required",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "loader (nizhegorodka, ufa) ufa"
    },
    {
        "id": "139148330",
        "title": "Design Engineer",
        "experience": "Experience: 1–3 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "design engineer ufa"
    },
    {
        "id": "139165422",
        "title": "Executive Assistant",
        "experience": "Experience: 1–3 years",
        "employment": "Full-time",
        "schedule": "Schedule: 5 days on, 2 days off",
        "type": "ufa",
        "searchText": "executive assistant ufa"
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
        "id": "139167838",
        "title": "Instrumentation and Automation Technician (Surgut)",
        "experience": "Experience: 1–3 years",
        "employment": "Rotational work: 30 days",
        "schedule": "Schedule: 6 days on, 1 day off",
        "type": "shift",
        "searchText": "instrumentation and automation technician (surgut) shift"
    },
    {
        "id": "139572612",
        "title": "Category C Driver — Purneftegas Well Dewaxing Operations",
        "experience": "Experience: 3–6 years",
        "employment": "Rotational work: 30 days",
        "schedule": "Schedule: Other schedule options",
        "type": "shift",
        "searchText": "category c driver — purneftegas well dewaxing operations shift"
    },
    {
        "id": "139167948",
        "title": "Instrumentation and Automation Supervisor (Surgutneftegas)",
        "experience": "Experience: 1–3 years",
        "employment": "Rotational work: 30 or 60 days",
        "schedule": "Schedule: Other schedule options",
        "type": "shift",
        "searchText": "instrumentation and automation supervisor (surgutneftegas) shift"
    }
];

export const vacancyLinks: Record<string, string> = {
    "139148330": "https://ufa.hh.ru/vacancy/139148330",
    "139165422": "https://ufa.hh.ru/vacancy/139165422",
    "139167838": "https://ufa.hh.ru/vacancy/139167838",
    "139167948": "https://ufa.hh.ru/vacancy/139167948",
    "139293796": "https://ufa.hh.ru/vacancy/139293796",
    "139424125": "https://ufa.hh.ru/vacancy/139424125",
    "139523037": "https://ufa.hh.ru/vacancy/139523037",
    "139572612": "https://ufa.hh.ru/vacancy/139572612",
    "139649339": "https://ufa.hh.ru/vacancy/139649339",
    "140007243": "https://ufa.hh.ru/vacancy/140007243",
    "140102018": "https://ufa.hh.ru/vacancy/140102018",
    "140104937": "https://ufa.hh.ru/vacancy/140104937",
    "140139398": "https://ufa.hh.ru/vacancy/140139398"
};
