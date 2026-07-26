### Project Demo video
project running video:
https://drive.google.com/file/d/1Dq1Ix76mQeuRq8YMO1MJ_DtsNdSnRGM6/view?usp=sharing

\# Student Scholarship Application Tracker



\## Project Overview



The Student Scholarship Application Tracker is a web-based application that helps manage and monitor scholarship applications from submission to disbursement. It provides a simple interface to track application progress, monitor waiting time, and identify applications that require attention.



\---



\## Problem Statement



Managing scholarship applications manually is time-consuming and makes it difficult to track application status and progress. This project provides a centralized system for monitoring scholarship applications efficiently.



\---



\## Features



\- Dashboard showing application statistics

\- Search applications by student name

\- Filter applications by current stage

\- View detailed application information

\- View stage history

\- Waiting time calculation

\- Rule-based prediction (On Track / Monitor / Needs Attention)

\- Reset filters

\- Responsive user interface



\---



\## Technologies Used



\- HTML

\- CSS

\- JavaScript

\- JSON



\---



\## Project Structure



```text

Scholarship Tracker/

│

├── index.html

├── style.css

├── script.js

├── README.md

├── data/

│   └── applications.json

└── ml/

&#x20;   └── predictions.json

```



\---



\## Working Process



1\. The application loads scholarship data from the JSON file.

2\. Dashboard cards display the total, pending, approved, and needs-attention applications.

3\. Users can search applications using the student name.

4\. Users can filter applications based on the current stage.

5\. Clicking \*\*View Details\*\* displays complete application information and stage history.

6\. The system checks the number of days at the current stage and predicts:

&#x20;  - \*\*0–5 days → On Track\*\*

&#x20;  - \*\*6–10 days → Monitor\*\*

&#x20;  - \*\*More than 10 days → Needs Attention\*\*

7\. Users can reset the filters to display all applications again.



\---



\## Execution Steps



1\. Open the project in Visual Studio Code.

2\. Open `index.html` using \*\*Live Server\*\*.

3\. The application loads all scholarship data.

4\. Use the search box, filters, and View Details button to explore applications.



\---



\## Future Enhancements



\- Database integration

\- User login system

\- Real machine learning prediction

\- Email notifications

\- Charts and analytics

\- Online deployment



\---



\## Conclusion



The Student Scholarship Application Tracker provides an easy-to-use interface for monitoring scholarship applications, tracking their progress, and identifying applications that require attention.



