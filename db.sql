CREATE TABLE Company (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    symbol TEXT NOT NULL UNIQUE
);

CREATE TABLE JobOffer (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_title TEXT NOT NULL,
    company_id INTEGER NOT NULL,
    time_availability TEXT CHECK(time_availability IN ('full_time', 'part_time', 'contract')) NOT NULL,
    yearly_salary INTEGER,
    location TEXT NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES Company(id) ON DELETE CASCADE
);

CREATE TABLE CompanyReviews (
    review_id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id INTEGER NOT NULL,
    review TEXT NOT NULL,
    FOREIGN KEY (company_id) REFERENCES Company(id) ON DELETE CASCADE
);

CREATE TABLE Qualifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    qualification TEXT NOT NULL
);

CREATE TABLE QualificationsForJobOffer (
    job_offer_id INTEGER NOT NULL,
    qualification_id INTEGER NOT NULL,
    optional INTEGER NOT NULL DEFAULT 0 CHECK(optional IN (0, 1)),
    PRIMARY KEY (job_offer_id, qualification_id),
    FOREIGN KEY (job_offer_id) REFERENCES JobOffer(id) ON DELETE CASCADE,
    FOREIGN KEY (qualification_id) REFERENCES Qualifications(id) ON DELETE CASCADE
);








































