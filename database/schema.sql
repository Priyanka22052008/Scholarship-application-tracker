CREATE TABLE STUDENT (
    student_id VARCHAR(10) PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(15)
);

CREATE TABLE APPLICATION (
    application_id VARCHAR(10) PRIMARY KEY,
    student_id VARCHAR(10) NOT NULL,
    scholarship VARCHAR(100) NOT NULL,
    application_date DATE NOT NULL,
    current_stage VARCHAR(30) NOT NULL,
    days_at_stage INT DEFAULT 0,
    status VARCHAR(30),

    FOREIGN KEY (student_id)
        REFERENCES STUDENT(student_id)
);

CREATE TABLE APPLICATION_STAGE_HISTORY (
    history_id INT PRIMARY KEY,
    application_id VARCHAR(10) NOT NULL,
    stage VARCHAR(30) NOT NULL,
    stage_date DATE NOT NULL,

    FOREIGN KEY (application_id)
        REFERENCES APPLICATION(application_id)
);