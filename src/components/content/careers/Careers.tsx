import Styles from './careers.module.scss';
import { Vacancy } from '../../ui/vacancy/Vacancy';
import { useMemo, useState } from 'react';

import { vacancies, vacancyLinks, type VacancyType } from './vacanciesData';

export const Careers = () => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | VacancyType>('all');

    const filteredVacancies = useMemo(() => {
        const query = search.trim().toLowerCase();

        return vacancies.filter((vacancy) => {
            const matchesFilter =
                filter === 'all' || vacancy.type === filter;

            const matchesSearch =
                query === '' ||
                vacancy.searchText.includes(query) ||
                vacancy.title.toLowerCase().includes(query) ||
                vacancy.experience.toLowerCase().includes(query) ||
                vacancy.employment.toLowerCase().includes(query) ||
                vacancy.schedule.toLowerCase().includes(query);

            return matchesFilter && matchesSearch;
        });
    }, [search, filter]);

    const groups: { type: VacancyType; title: string; description: string; location: string }[] = [
        { type: 'ufa', title: 'Work in Ufa', description: 'Office and production roles', location: 'Ufa, Russia' },
        { type: 'nefteyugansk', title: 'Work in Nefteyugansk', description: 'Regional opportunities', location: 'Nefteyugansk, Russia' },
        { type: 'shift', title: 'Rotational Work', description: 'Projects across Russia', location: 'Rotational work' },
    ];

    const openVacancy = (vacancy: string) => {
        window.open(
            vacancyLinks[vacancy],
            '_blank',
            'noopener,noreferrer'
        );
    };

    const clearSearch = () => {
        setSearch('');
    };

    const resetFilters = () => {
        setSearch('');
        setFilter('all');
    };

    const getVacancyWord = (count: number) => {
        return count === 1 ? 'vacancy' : 'vacancies';
    };

    return (
        <main className={Styles.careers}>

            {/* HERO */}

            <section className={Styles.hero}>
                <div className={Styles.heroInner}>

                    <div className={Styles.heroContent}>
                        <div className={Styles.eyebrow}>
                            <span className={Styles.eyebrowDot} />
                            CAREERS AT NEW TECHNOLOGIES
                        </div>

                        <h1>
                            Work where
                            <br />
                            <span>solutions are created</span>
                        </h1>

                        <p>
                            Join a team that designs, manufactures and
                            implements equipment for the oil and gas
                            industry.
                        </p>

                        <a
                            href="#vacancies"
                            className={Styles.heroButton}
                        >
                            View vacancies
                            <span>↓</span>
                        </a>
                    </div>

                    <div className={Styles.heroVisual}>
                        <div className={Styles.visualCard}>
                            <div className={Styles.visualNumber}>
                                01
                            </div>

                            <div className={Styles.visualLine} />

                            <div className={Styles.visualText}>
                                <strong>Team</strong>

                                <span>
                                    specialists, engineers
                                    and production experts
                                </span>
                            </div>
                        </div>

                        <div className={Styles.heroOrb} />
                    </div>

                </div>
            </section>

            {/* INTRO */}

            <section className={Styles.intro}>
                <div className={Styles.introHeading}>
                    <span className={Styles.sectionLabel}>
                        ABOUT THE TEAM
                    </span>

                    <h2>
                        More than just a job.
                        <br />
                        <span>A shared mission.</span>
                    </h2>
                </div>

                <div className={Styles.introText}>
                    <p>
                        We bring together people who value results,
                        professional growth and the opportunity to see
                        the practical impact of their work.
                    </p>

                    <p>
                        Our team includes specialists from different
                        fields — from engineering and manufacturing
                        to economics, design and management.
                    </p>
                </div>
            </section>

            {/* STATS */}

            <section className={Styles.stats}>
                <div className={Styles.stat}>
                    <strong>20+</strong>
                    <span>
                        years in
                        <br />
                        the industry
                    </span>
                </div>

                <div className={Styles.stat}>
                    <strong>100+</strong>
                    <span>
                        completed
                        <br />
                        projects
                    </span>
                </div>

                <div className={Styles.stat}>
                    <strong>{groups.length}</strong>
                    <span>
                        employment
                        <br />
                        formats
                    </span>
                </div>

                <div className={Styles.stat}>
                    <strong>{vacancies.length}</strong>
                    <span>
                        current
                        <br />
                        vacancies
                    </span>
                </div>
            </section>

            {/* VACANCIES */}

            <section
                className={Styles.vacanciesSection}
                id="vacancies"
            >
                <div className={Styles.sectionHeader}>
                    <div>
                        <span className={Styles.sectionLabel}>
                            VACANCIES
                        </span>

                        <h2>
                            Find your
                            <br />
                            <span>direction</span>
                        </h2>
                    </div>

                    <p>
                        Choose a position you are interested in
                        to view the details and apply.
                    </p>
                </div>

                {/* SEARCH + FILTERS */}

                <div className={Styles.vacancyControls}>
                    <div className={Styles.searchWrapper}>
                        <span
                            className={Styles.searchIcon}
                            aria-hidden="true"
                        >
                            ⌕
                        </span>

                        <input
                            type="search"
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                            placeholder="Search vacancies"
                            aria-label="Search vacancies"
                        />

                        {search && (
                            <button
                                type="button"
                                className={Styles.clearButton}
                                onClick={clearSearch}
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    <div className={Styles.filterWrapper}>
                        <div className={Styles.filters}>
                            <button
                                type="button"
                                className={
                                    filter === 'all'
                                        ? Styles.filterActive
                                        : ''
                                }
                                onClick={() => setFilter('all')}
                            >
                                All
                            </button>

                            <button
                                type="button"
                                className={
                                    filter === 'ufa'
                                        ? Styles.filterActive
                                        : ''
                                }
                                onClick={() => setFilter('ufa')}
                            >
                                Ufa
                            </button>

                            <button
                                type="button"
                                className={filter === 'nefteyugansk' ? Styles.filterActive : ''}
                                onClick={() => setFilter('nefteyugansk')}
                            >
                                Nefteyugansk
                            </button>

                            <button
                                type="button"
                                className={
                                    filter === 'shift'
                                        ? Styles.filterActive
                                        : ''
                                }
                                onClick={() => setFilter('shift')}
                            >
                                Rotational work
                            </button>
                        </div>

                        <span className={Styles.vacancyCount}>
                            {filteredVacancies.length}{' '}
                            {getVacancyWord(
                                filteredVacancies.length
                            )}
                        </span>
                    </div>
                </div>

                {/* EMPTY STATE */}

                {filteredVacancies.length === 0 && (
                    <div className={Styles.emptyState}>
                        <div className={Styles.emptyStateIcon}>
                            ⌕
                        </div>

                        <h3>No vacancies found</h3>

                        <p>
                            Try changing your search query
                            or selecting another filter.
                        </p>

                        <button
                            type="button"
                            onClick={resetFilters}
                        >
                            Reset search
                        </button>
                    </div>
                )}

                {groups.map((group, index) => {
                    const groupVacancies = filteredVacancies.filter((vacancy) => vacancy.type === group.type);
                    if (groupVacancies.length === 0) return null;

                    return (
                        <div className={Styles.vacancyGroup} key={group.type}>
                            <div className={Styles.groupHeader}>
                                <div>
                                    <span className={Styles.groupIndex}>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <div>
                                        <h3>{group.title}</h3>
                                        <p>{group.description}</p>
                                    </div>
                                </div>
                                <span className={Styles.location}>{group.location}</span>
                            </div>
                            <div className={Styles.team}>
                                {groupVacancies.map((vacancy) => (
                                    <Vacancy
                                        key={vacancy.id}
                                        header={vacancy.title}
                                        title={vacancy.experience}
                                        experience={vacancy.employment}
                                        employmentType={vacancy.schedule}
                                        onClick={() => openVacancy(vacancy.id)}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* CTA */}

            <section className={Styles.cta}>
                <div className={Styles.ctaContent}>

                    <div className={Styles.ctaText}>
                        <span className={Styles.sectionLabel}>
                            DIDN'T FIND A SUITABLE VACANCY?
                        </span>

                        <h2>
                            Perhaps we are looking for
                            <br />
                            <span>you.</span>
                        </h2>

                        <p>
                            Follow our current opportunities
                            and submit your CV through our vacancies.
                        </p>
                    </div>

                    <a
                        href="https://ufa.hh.ru/employer/10682801?hhtmFrom=vacancy&tab=VACANCIES"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={Styles.ctaButton}
                    >
                        <span className={Styles.ctaButtonText}>
                            Go to HH.ru
                        </span>

                        <span className={Styles.ctaButtonIcon}>
                            ↗
                        </span>
                    </a>

                </div>

                <div className={Styles.ctaDecor}>
                    <span>NT</span>
                </div>
            </section>

        </main>
    );
};