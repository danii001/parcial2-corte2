CREATE DATABASE DB_talent;
CREATE DATABASE DB_jobs;

USE DB_talent;

CREATE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    status VARCHAR(20)  
);

CREATE TABLE skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE candidate_skill (
    id_candidate INT,
    id_skill INT,
    level INT
);




USE DB_jobs;

CREATE TABLE job_offers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(50)
);

CREATE TABLE offer_skill (
    id_offer INT,
    id_skill INT,
    min_level INT
);

CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_candidate INT,
    id_offer INT,
    status VARCHAR(20)
);


-- TEST DATA


-- candidate
INSERT INTO DB_talent.candidates VALUES (1, 'Daniela', 'active');

-- skills
INSERT INTO DB_talent.skills VALUES (1, 'SQL');

-- candidate-skill relationship
INSERT INTO DB_talent.candidate_skill VALUES (1, 1, 3);

-- job offer
INSERT INTO DB_jobs.job_offers VALUES (1, 'Programmer');

-- job requirement
INSERT INTO DB_jobs.offer_skill VALUES (1, 1, 2);


-- SIMPLE VALIDATIONS



SELECT *
FROM DB_talent.candidates
WHERE id = 1 AND status = 'active';


SELECT *
FROM DB_talent.candidate_skill cs
JOIN DB_jobs.offer_skill os
ON cs.id_skill = os.id_skill
WHERE cs.id_candidate = 1
AND os.id_offer = 1
AND cs.level >= os.min_level;


-- INSERT APPLICATION


INSERT INTO DB_jobs.applications
VALUES (1, 1, 1, 'in process');


-- CHECK RESULT


SELECT *
FROM DB_jobs.applications;

