export const projects = [

    {
        id: "spmms",
        category: "Academic · Agile project management",
        number: "01",
        name: "SPMMS",
        status: "Completed",
        statusClass: "",

        description: "Smart Project Milestone Management System (SPMMS) is a web-based Agile/Scrum project management platform developed to centralize project planning, milestone tracking, sprint coordination, task assignments, and project progress monitoring.",

        features: [
            "Role-based access for Project Manager, Product Owner, Scrum Master, and Developer",
            "Project and milestone management",
            "Product backlog refinement and sprint scheduling",
            "Task management, assignment, and dependency tracking",
            "Dynamic Scrum board and project analytics",
            "Project document management",
            "Gantt chart and supporting API integrations"
        ],

        contribution: "Full-stack development involving requirements analysis, system design, Java web application development, relational database design, core module implementation, and API integrations.",

        tags: [
            "Java",
            "JSP / Servlets",
            "MySQL",
            "MVC",
            "DAO",
            "Agile / Scrum",
            "AI Risk Prediction",
            "Machine Learning",
            "Gmail API Integration"
        ],

        link: "https://github.com/SelanJaya/SPMMS",
        linkText: "View repository ↗",

        details: {
            type: "Academic · Final Year Project",
            duration: "October 2025 – June 2026",
            role: "Full-stack developer",

            overview: "SPMMS is a Smart Project Milestone Management System developed to support structured Agile/Scrum project management. The platform provides role-based workflows for project planning, product backlog refinement, sprint scheduling, task management, team assignments, document management, and project analytics. The system was designed to improve project coordination and progress monitoring through a centralized web-based environment.",

            problem: "The Digital Ecosystem Center (PED) relied on manual project management documentation and processes, including project initiation documents, SRS, SDD, development initiation and completion forms, deployment forms, and user acceptance forms. Managing these documents and project activities manually created challenges in coordinating milestones, assignments, and progress tracking.",

            objective: "Develop a centralized web-based project management system that digitizes project management workflows, supports Agile/Scrum practices, provides role-based access, and improves project planning, task coordination, and progress monitoring.",

            users: "Project Managers, Product Owners, Scrum Masters, and Developers.",

            responsibilities: [
                "Conducted stakeholder requirement elicitation and system analysis",
                "Designed system architecture, UML diagrams, and database ERD",
                "Developed Java JSP and Servlet-based application workflows",
                "Implemented role-based project management functionality",
                "Developed project, milestone, backlog, sprint, and task workflows",
                "Designed and implemented relational database structures with normalization to 3NF",
                "Implemented Service and DAO layers for business logic and database operations",
                "Integrated supporting APIs for project management functionality",
                "Developed project analytics and dynamic Scrum board functionality"
            ],

            frontend: "JSP, HTML, CSS, and JavaScript were used to develop server-rendered interfaces, project dashboards, forms, project folders, Scrum boards, and interactive project management workflows.",

            backend: "Java Servlets handled HTTP requests and responses, while Service classes enforced business rules and coordinated application operations. DAO classes encapsulated database CRUD operations, and JavaBeans represented and transferred application data between layers.",

            integrations: "Google API for Gantt chart functionality, Gmail API, and GitHub API. AI/ML-based bottleneck detection was explored during the project, but the machine-learning implementation was not carried forward into the final deployment.",

            stack: {
                languages: "Java, SQL, JavaScript, HTML, CSS",
                frameworks: "JSP / Servlets, MVC architecture",
                database: "MySQL · Relational database normalized to 3NF",
                apis: "Google API, Gmail API, GitHub API",
                tools: "NetBeans IDE, VS Code, Apache Tomcat, JDK 17, Git"
            },

            featureDetails: [
                {
                    name: "Profile and Authentication Management",
                    description: "Provides user registration, login, and profile management. Users are directed to role-specific dashboards after successful authentication."
                },
                {
                    name: "Project Management",
                    description: "Allows Project Managers to create, view, update, and delete project information while organizing project details and related documents."
                },
                {
                    name: "Project Assignment",
                    description: "Enables Project Managers to assign team members to projects and manage project-level team participation."
                },
                {
                    name: "Product Backlog Refinement",
                    description: "Allows Product Owners to create, update, prioritize, view, and delete backlog items. Developers can create and update their own backlog items according to role permissions."
                },
                {
                    name: "Document Management",
                    description: "Supports uploading, viewing, updating, and deleting project-related and product backlog documents."
                },
                {
                    name: "Sprint Scheduling",
                    description: "Enables Scrum Masters to create, update, and delete sprint information while organizing sprint goals, schedules, and retrospective records."
                },
                {
                    name: "Task Management and Assignment",
                    description: "Allows Scrum Masters to create, update, delete, assign, and manage tasks, including defining task dependencies. Developers can update the status of their assigned tasks."
                },
                {
                    name: "Dynamic Scrum Board",
                    description: "Displays sprint tasks through a dynamically rendered Scrum board using JSON data exchange between the servlet layer and the interface."
                },
                {
                    name: "Project Analytics",
                    description: "Provides project insights and progress monitoring through analytics generated from the latest project data when the analytics interface is loaded."
                }
            ],

            screenshots: [
                "SPMMS login screen",
                "Project management dashboard",
                "Backlog refinement interface",
                "Sprint management interface"
            ],

            screenshotImages: [
                "assets/SPMMS/Login.png",
                "assets/SPMMS/ProjectManagementDahsboard.png",
                "assets/SPMMS/Backlog.png",
                "assets/SPMMS/SprintUI.png"
            ],

            architecture: {
                description: "SPMMS follows a layered MVC-based Java web application architecture. The presentation layer provides JSP-based interfaces, the Servlet layer handles HTTP requests and application flow, the Service layer manages business rules and transaction coordination, and the DAO layer performs database operations. JavaBeans represent application entities and transfer data across layers. MySQL provides persistent storage, while external APIs support additional system functionality.",

                frontend: "Presentation layer consisting of JSP, HTML, CSS, and JavaScript for user interfaces and project workflows.",

                backend: "Servlet, Service, DAO, and JavaBeans layers. Servlets manage requests, Services enforce business logic, DAOs handle database access, and JavaBeans represent system entities.",

                dataApi: "MySQL relational database stores users, projects, milestones, backlogs, sprints, tasks, assignments, and document-related records. Supporting external APIs provide additional integration capabilities.",

                diagramCaption: "JSP / HTML → Java Servlets → Service Layer → DAO Layer → MySQL",
                diagrams: [
                    {
                        type: "Use case diagram",
                        image: "assets/SPMMS/Use Case Updated SPMMS.png",
                        caption: "UML use-case diagram showing the Project Manager, Product Owner, Scrum Master, and Developer workflows."
                    },
                    {
                        type: "Architecture diagram",
                        image: "assets/SPMMS/SPMMSArchitectralDiagram.drawio .png",
                        caption: "Layered SPMMS architecture connecting JSP/HTML, Servlets, JavaBeans, application logic, DAO, MySQL, and an external API."
                    },
                    {
                        type: "Entity relationship diagram (ERD)",
                        image: "assets/SPMMS/SPMMSERD.png",
                        caption: "SPMMS relational data model for users, projects, backlogs, sprints, tasks, assignments, and documents."
                    }
                ],

                useCase: {
                    description: "The UML use case diagram presents eight primary use cases derived from stakeholder requirements. The diagram illustrates interactions between the Project Manager, Product Owner, Scrum Master, and Developer, including profile management, backlog refinement, document management, project management, project assignments, task assignments, sprint scheduling, and task management.",

                    diagramCaption: "Project Manager · Product Owner · Scrum Master · Developer → SPMMS Use Cases",

                    actors: [
                        "Project Manager",
                        "Product Owner",
                        "Scrum Master",
                        "Developer"
                    ],

                    useCases: [
                        "Manage Profile",
                        "Refine Product Backlog",
                        "Maintain Document",
                        "Manage Project",
                        "Maintain Project Assignment",
                        "Maintain Task Assignment",
                        "Schedule Sprint",
                        "Manage Task"
                    ]
                }
            },

            challenge: "Designing and coordinating interconnected Agile/Scrum project management modules while enforcing role-based access control and maintaining consistency across project, backlog, sprint, task, assignment, and document records.",

            approach: "Applied requirements elicitation through stakeholder interviews and document analysis. Translated functional requirements into UML models and database designs, then implemented the application using a layered MVC architecture with dedicated Service and DAO components.",

            solution: "Developed a centralized Java-based project management system with role-specific workflows, structured relational data management, dynamic Scrum board functionality, project analytics, document management, and supporting external API integrations.",

            learned: "Gained practical experience in software requirements engineering, stakeholder analysis, UML modeling, Java web development, layered architecture, relational database normalization, role-based access control, API integration, and Agile/Scrum project management.",

            outcome: "Completed a Final Year Project delivering a web-based Agile/Scrum project management platform with core project planning, backlog refinement, sprint scheduling, task management, project assignment, document management, and analytics functionality.",

            skills: "Java, JSP, Servlets, MVC architecture, Service and DAO patterns, MySQL, database normalization to 3NF, UML, requirements analysis, Agile/Scrum, API integration, and full-stack software development.",

            next: "Potential enhancements include production deployment, automated integration testing, advanced project analytics, and further development of AI-assisted milestone risk prediction."
        }
    },
    {
        id: "kca",
        category: "Industry · Food-commerce platform",
        number: "02",
        name: "KCA",
        status: "Industry",
        statusClass: "",

        description: "Food-commerce business platform developed and enhanced during internship at Alfatech, involving web administration modules, mobile REST APIs, delivery fee processing, inventory workflows, and POS integration.",

        features: [
            "Fuzzy rule-based delivery fee calculation pipeline",
            "Complex inventory management workflows",
            "Product image cropping functionality",
            "Loyverse POS receipt retrieval, pagination, and reporting",
            "Web administration modules and mobile REST API enhancements"
        ],

        contribution: "Implemented and refined business workflows across web administration and mobile APIs, including delivery fee calculation, inventory operations, image handling, and POS reporting.",

        tags: ["Laravel", "Livewire", "PHP", "REST APIs", "MySQL", "Loyverse POS"],

        link: "",
        linkText: "View Project ↗",

        details: {
            type: "Internship · Industry",
            duration: "3 August 2026 – 18 January 2027",
            role: "Software engineering intern",

            overview: "KCA is a food-commerce platform supporting business operations through web administration and mobile API workflows. My contributions focused on enhancing operational modules, implementing delivery fee processing, handling inventory-related workflows, and integrating Loyverse POS receipt data for reporting.",

            problem: "Commerce operations involve interconnected workflows such as delivery fee determination, inventory management, product image handling, order processing, and POS reporting. These workflows require consistent business logic and reliable data retrieval across web and mobile interfaces.",

            objective: "Enhance the KCA platform by implementing business-specific functionality, improving existing workflows, and supporting reliable data processing across administrative interfaces and mobile APIs.",

            users: "Business administrators, operational staff, and customers interacting with commerce workflows.",

            responsibilities: [
                "Implemented area- and block-based delivery fee calculation using fuzzy rule-based logic.",
                "Worked on complex inventory management workflows and related business logic.",
                "Implemented product image cropping functionality.",
                "Enhanced Loyverse receipt retrieval, pagination, and report presentation.",
                "Explored queue-based receipt synchronization as a prototype, which was not adopted.",
                "Developed and enhanced web administration modules.",
                "Updated mobile REST API endpoints and response structures."
            ],

            frontend: "Laravel Livewire and Blade-based web administration interfaces, with interactive components for business operations and reporting.",

            backend: "Laravel application logic and REST APIs handle commerce operations, delivery fee processing, inventory workflows, and integration-related data processing.",

            integrations: "Loyverse POS receipt integration, mobile REST APIs, and payment-related business workflows.",

            stack: {
                languages: "PHP, JavaScript, SQL",
                frameworks: "Laravel, Livewire, Blade",
                database: "MySQL",
                apis: "REST APIs, Loyverse POS API",
                tools: "Git, Postman, VS Code, ApexCharts"
            },

            featureDetails: [
                {
                    name: "Fuzzy Rule-Based Delivery Fee Pipeline",
                    description: "Implemented a delivery fee calculation pipeline using area- and block-based pricing rules. Address normalization was applied to support variations in English and Malay address inputs, while checkout-preview API logic was updated to determine delivery fees based on delivery locations."
                },
                {
                    name: "Inventory Management Workflows",
                    description: "Worked on complex inventory-related business flows within TANICART/KCA commerce operations, involving interconnected product and inventory processing logic."
                },
                {
                    name: "Product Image Cropping",
                    description: "Implemented image cropping functionality to support product image handling within the commerce platform."
                },
                {
                    name: "Loyverse POS Receipt Retrieval and Reporting",
                    description: "Enhanced Loyverse receipt retrieval and display workflows, including pagination with Livewire WithPagination, handling 100 records per page, and maintaining summary counts independently from the displayed page."
                },
                {
                    name: "Queue-Based Receipt Synchronization Prototype",
                    description: "Implemented a queue-based synchronization mechanism for POS receipt processing, incorporating asynchronous job execution and failure handling. The prototype was later discontinued in favour of a separate implementation."
                },
                {
                    name: "Web Administration and Mobile APIs",
                    description: "Developed and enhanced multiple business modules, including Station Management, Payment Management, Order Management, and Company Profile Management. Implemented Laravel web administration interfaces and mobile REST API endpoints to support order processing, station information retrieval, and company profile functionality."
                },

            ],

            screenshots: [
                "KCA business administration dashboard",
                "Delivery fee configuration and checkout workflow"
            ],

            architecture: {
                description: "KCA supports web administration and mobile clients through Laravel application services and REST APIs. Business logic processes commerce and delivery workflows, while MySQL persists operational records and external services support POS-related functionality.",

                frontend: "Laravel, Blade, Livewire, and JavaScript-based administration interfaces.",

                backend: "Laravel application services, business logic, and mobile REST APIs.",

                dataApi: "MySQL database, mobile REST APIs, and Loyverse POS API integration.",

                diagramCaption: "Web Administration / Mobile Clients → Laravel Application & REST APIs → MySQL / Loyverse POS"
            },

            challenge: "Implementing business-specific delivery fee rules, handling complex inventory workflows, and retrieving and displaying large volumes of POS receipt data while maintaining accurate reporting.",

            approach: "Investigated existing business logic and data flows, implemented the required functionality incrementally, and optimized receipt retrieval and presentation using pagination. Queue-based synchronization was explored separately as a prototype.",

            solution: "Enhanced delivery fee processing, inventory workflows, product image handling, POS receipt reporting, and web/mobile API functionality. The queue-based synchronization prototype was not adopted.",

            learned: "Gained practical experience with fuzzy rule-based business logic, complex commerce workflows, REST API development, POS integration, pagination, data processing, and production-oriented Laravel development.",

            outcome: "Contributed to the enhancement of KCA's web administration and mobile API workflows across delivery processing, inventory operations, product handling, and POS reporting.",

            skills: "Laravel, Livewire, REST APIs, fuzzy rule-based logic, inventory workflows, POS integration, pagination, MySQL, debugging, and collaborative development.",

            next: "Further improve integration reliability, inventory workflow consistency, and reporting performance."
        }
    },


    {
        id: "tanicart",
        category: "Industry · E-commerce Platform",
        number: "03",
        name: "TANICART",
        status: "Industry",
        statusClass: "",

        description: "E-commerce platform supporting product management, shopping cart operations, checkout, order processing, payment transactions, and customer management across web and mobile interfaces.",

        features: [
            "Mobile REST API development for e-commerce operations",
            "ToyyibPay payment gateway integration",
            "Cart and product variation management",
            "Order, refund, and wallet transaction workflows",
            "Inventory and stock management",
            "Web-based product management enhancements"
        ],

        contribution: "Developed and enhanced backend REST APIs and web administration features across multiple e-commerce modules. Contributed to cart and order management, checkout processing, payment gateway integration, refund and wallet workflows, inventory handling, and database schema enhancements.",

        tags: [
            "Laravel",
            "PHP",
            "MySQL",
            "REST APIs",
            "Livewire",
            "Blade",
            "ToyyibPay",
            "Git"
        ],

        link: "",
        linkText: "View internship experience ↗",

        details: {
            type: "Internship · Industry",
            duration: "3 August 2026 – 18 January 2027",
            role: "Software Engineering Intern",

            overview: "TANICART is an e-commerce platform supporting product management, cart operations, checkout, order processing, and payment transactions across web and mobile interfaces. Contributed to backend REST API development and web administration enhancements across multiple business modules, including payment gateway integration, refund processing, wallet management, inventory handling, and database operations.",

            problem: "Developing and maintaining an e-commerce platform requires reliable coordination between client interfaces, backend services, database operations, inventory management, and external payment providers. Maintaining consistent transaction records, handling product variations, managing stock changes, and supporting different customer workflows introduces complex application development challenges.",

            objective: "To develop and enhance e-commerce functionality across web and mobile platforms through backend REST API development, business logic implementation, database enhancements, and third-party payment integration.",

            users: "Customers using the e-commerce platform and administrators managing products, orders, payments, and business operations.",

            responsibilities: [
                "Developed and enhanced mobile REST API endpoints across multiple e-commerce modules.",
                "Implemented cart and product variation handling, including variation-level pricing and quantities.",
                "Enhanced checkout, order processing, and inventory-related business logic.",
                "Integrated ToyyibPay payment workflows across web and mobile interfaces.",
                "Implemented refund and wallet-related functionality with supporting database structures.",
                "Enhanced web administration product management using Laravel Livewire and Blade.",
                "Modified database schemas, models, and relationships to support evolving business requirements.",
                "Investigated application issues and maintained existing API functionality."
            ],

            frontend: "Laravel web administration interfaces using Livewire and Blade, alongside mobile client integrations through REST APIs.",

            backend: "Laravel application logic and REST APIs supporting cart operations, checkout, order management, payments, refunds, wallet transactions, and inventory handling.",

            integrations: "ToyyibPay payment gateway integration for bill creation, payment callbacks, transaction tracking, and retry-payment workflows. iSMS was present in the OTP delivery system, but personal authorship of that integration is not established by the available Git history.",

            stack: {
                languages: "PHP, JavaScript, SQL",
                frameworks: "Laravel, Livewire",
                database: "MySQL",
                apis: "REST APIs, ToyyibPay",
                tools: "Git, GitHub, Postman, VS Code"
            },

            architecture: {
                description: "TANICART web administration and mobile clients communicate with Laravel application logic through web workflows and REST APIs. The application coordinates product, cart, order, payment, refund, wallet, and inventory operations, with MySQL persisting platform data and ToyyibPay handling payment transactions.",
                frontend: "Laravel web administration interfaces built with Livewire and Blade, alongside mobile client applications.",
                backend: "Laravel application logic and REST APIs for products, carts, checkout, orders, payments, refunds, wallets, and inventory.",
                dataApi: "MySQL stores commerce and transaction records; ToyyibPay supports bill creation, payment callbacks, and transaction tracking.",
                diagramCaption: "Web Administration / Mobile Clients → Laravel Application & REST APIs → MySQL / ToyyibPay"
            },

            featureDetails: [
                {
                    name: "Mobile REST API Development",
                    description: "Developed and enhanced REST API functionality across cart management, product details, company and customer orders, customer profiles, company profiles, operating hours, and OTP verification workflows."
                },
                {
                    name: "Cart and Product Variation Management",
                    description: "Enhanced cart and product handling to support product variations, variation-level pricing, quantity management, and associated database structures."
                },
                {
                    name: "ToyyibPay Payment Integration",
                    description: "Implemented payment gateway workflows across web and mobile interfaces, including bill creation, callback processing, payment tracking, and retry-payment functionality."
                },
                {
                    name: "Refund and Wallet Management",
                    description: "Implemented refund and wallet-related functionality, including transaction records, wallet credits, supporting APIs, database models, and stock restoration logic."
                },
                {
                    name: "Order and Inventory Management",
                    description: "Enhanced order processing, variation-level stock handling, aggregate product stock calculations, customer cancellation requests, and receipt-related functionality."
                },
                {
                    name: "Web Product Management",
                    description: "Enhanced the web administration product-management workflow through Livewire and Blade, including product detail views and dynamic product variation inputs."
                }
            ],

            challenge: "Maintaining consistency across complex e-commerce workflows involving product variations, cart quantities, inventory updates, payment transactions, refunds, and multiple client interfaces.",

            approach: "Investigated existing application workflows, modified Laravel controllers and services, introduced supporting models and database migrations, and enhanced REST API and web administration functionality.",

            solution: "Extended the platform's e-commerce capabilities through backend API enhancements, payment gateway integration, transaction management, inventory handling, and web administration improvements.",

            learned: "Gained practical experience in Laravel backend development, REST API architecture, payment gateway integration, database schema design, transaction processing, inventory management, and maintaining an existing production-oriented application.",

            outcome: "Contributed to multiple core e-commerce modules, expanding backend API functionality, payment and refund workflows, inventory handling, and web administration capabilities.",

            skills: "Laravel, PHP, REST API development, MySQL, Livewire, ToyyibPay, database migrations, transaction management, inventory handling, debugging, and collaborative software development."
        }
    },

    {
        id: "careeriq", category: "Full-stack application", number: "04", name: "CareerIQ", status: "In Progress", statusClass: "progress",
        description: "A career-oriented web application built with a Spring Boot backend and React frontend, with a focus on authentication and structured application design.",
        features: ["Authentication and registration workflows", "REST API and frontend integration", "Backend security configuration and session/JWT concepts"],
        contribution: "Full-stack implementation and hands-on exploration of backend security.", tags: ["Spring Boot", "Java", "React", "JWT"], link: "#contact", linkText: "View repository ↗",
        details: {
            type: "Personal / Academic", duration: "Sample dates — replace with actual dates", role: "Full-stack developer", overview: "CareerIQ is a career-oriented web application that brings user accounts and career-related workflows together through a React interface and Spring Boot services.",
            problem: "Career-related tools can be fragmented, making it difficult for users to manage their information and activities consistently.", objective: "Build a structured application foundation with secure account workflows and a modern frontend.", users: "Users exploring and organizing career opportunities.",
            responsibilities: ["Built backend and frontend foundations", "Implemented registration and authentication flows", "Integrated React screens with REST endpoints"], frontend: "React components provide the interactive client experience.", backend: "Spring Boot services implement REST endpoints and authentication logic.", integrations: "REST API communication and JWT/security concepts.",
            stack: { languages: "Java, JavaScript", frameworks: "Spring Boot, React", database: "[Add database]", apis: "REST API, JWT", tools: "Git, Postman, VS Code" },
            featureDetails: [{ name: "Account registration", description: "Provide a structured user registration and sign-in experience." }, { name: "Frontend and API integration", description: "Connect React workflows to backend REST endpoints." }, { name: "Security foundation", description: "Explore authentication configuration and token-based security patterns." }],
            screenshots: ["Career dashboard and user workspace", "Registration and authentication workflow"],
            architecture: { description: "The React client communicates with Spring Boot REST endpoints, which apply application and security logic before accessing persistent data.", frontend: "React renders the client workflows.", backend: "Spring Boot exposes REST endpoints and security configuration.", dataApi: "REST API connects client and server; database details can be filled in when finalized.", diagramCaption: "React client → Spring Boot REST API → Application data" },
            challenge: "Keeping client-side authentication state and backend security behavior aligned.", approach: "Separated client workflows from server responsibilities and tested API behavior incrementally.", solution: "Implemented registration and authentication workflows around the REST integration.", learned: "Gained hands-on experience with Spring Boot, React integration, and web security concepts.", outcome: "An in-progress full-stack application foundation with working authentication and API workflows.", skills: "Java, Spring Boot, React, REST API design, and security fundamentals.", next: "Complete remaining career features and add comprehensive integration tests."
        },

        link: "",
        linkText: "View Project ↗",
    },
    {
        id: "hrms", category: "Internship · HR system", number: "04", name: "HRMS", status: "In Progress", statusClass: "progress",
        description: "Human Resource Management System supporting employee administration and leave-related processes, currently under active development.",
        features: ["Leave application and approval workflows", "Leave eligibility and balance handling", "Interactive interfaces using Livewire and Alpine.js"], contribution: "Implementing features and refining employee/leave workflows during internship.", tags: ["Laravel", "Livewire", "Alpine.js", "MySQL"], link: "#contact", linkText: "View repository ↗",
        details: {
            type: "Internship", duration: "Sample dates — replace with actual dates", role: "Software engineering intern", overview: "The HRMS supports employee administration and leave-related processes through interactive workflows for staff and administrators.",
            problem: "Manual or fragmented leave processes can make eligibility checks, submissions, and approvals difficult to track.", objective: "Improve employee and leave workflows with consistent system-backed processes.", users: "Employees, HR administrators, and leave approvers.",
            responsibilities: ["Implemented and refined leave-related features", "Worked with Laravel and Livewire interfaces", "Improved validation and employee workflow behavior"], frontend: "Livewire and Alpine.js provide interactive HR workflows.", backend: "Laravel handles application rules, validation, and leave processing.", integrations: "Internal HR system modules and database-backed workflows.",
            stack: { languages: "PHP, JavaScript, SQL", frameworks: "Laravel, Livewire, Alpine.js", database: "MySQL", apis: "Internal application services", tools: "Git, VS Code" },
            featureDetails: [{ name: "Leave applications", description: "Employees can submit requests through a guided application workflow." }, { name: "Approval process", description: "Approvers can review requests and record decisions." }, { name: "Eligibility and balance", description: "Apply leave eligibility and balance rules to requests." }],
            screenshots: ["Employee leave request form", "Leave review and approval interface"],
            architecture: { description: "Livewire interactions communicate with Laravel application logic, which validates leave rules and persists records in MySQL.", frontend: "Livewire and Alpine.js power responsive employee and administrator screens.", backend: "Laravel processes requests, validation, and leave business rules.", dataApi: "MySQL stores employee and leave records.", diagramCaption: "HR user → Livewire / Laravel → MySQL" },
            challenge: "Implementing leave rules consistently across the application and user workflows.", approach: "Traced the existing leave process, verified relevant data and validation paths, and refined the implementation in small increments.", solution: "Updated leave application and approval workflows with eligibility and balance handling.", learned: "Built practical experience working in an existing codebase, debugging, and collaborating during an internship.", outcome: "Ongoing improvements to employee administration and leave workflows.", skills: "Laravel, Livewire, Alpine.js, debugging, and collaborative development.", next: "Expand automated coverage and refine employee self-service features."
        },

        link: "",
        linkText: "View Project ↗",
    },
    // {
    //     id: "dailydose",
    //     category: "Full-stack application",
    //     number: "05",
    //     name: "DailyDoseAPP",
    //     status: "Completed",
    //     statusClass: "completed",

    //     description: "A web-based daily information platform that integrates multiple RESTful APIs to deliver real-time weather updates, motivational advice, news headlines, random jokes, and task management in one centralized application.",

    //     features: [
    //         "Real-time weather information",
    //         "Daily motivational advice and news headlines",
    //         "Random joke generator",
    //         "To-Do List management",
    //         "Multiple RESTful API integrations",
    //         "Responsive user interface",
    //         "API error handling"
    //     ],

    //     contribution: "Full-stack development involving Java Servlets, JSP, API integration, MVC architecture, and responsive interface implementation.",

    //     tags: ["Java", "JSP", "Servlets", "JavaBeans", "Bootstrap", "REST API"],

    //     link: "https://github.com/itsRaviiTech/DailyDose",
    //     linkText: "View repository ↗",

    //     details: {
    //         type: "Academic / Group Project",
    //         duration: "Sample dates — replace with actual dates",
    //         role: "Full-stack developer",

    //         overview: "DailyDoseAPP is a web-based application designed to help users start their day with useful and positive information. It combines weather updates, motivational advice, news headlines, random jokes, and task management through a centralized and interactive platform.",

    //         problem: "Users often need to access multiple platforms to obtain daily information such as weather updates, news, motivational advice, and personal task management.",

    //         objective: "Develop a centralized web application that integrates multiple RESTful APIs and provides users with convenient access to daily information and task management features.",

    //         users: "Users seeking a centralized platform for daily information, motivation, and personal task organization.",


    //         responsibilities: [
    //             "Developed responsive frontend components using HTML, CSS, JavaScript, Bootstrap, JSP, and Servlets",
    //             "Integrated OpenWeather API to retrieve real-time weather information based on the user's current location",
    //             "Implemented location search functionality to retrieve weather information for user-specified locations",
    //             "Used JavaScript Geolocation API to detect the user's current geographic coordinates",
    //             "Implemented temperature unit conversion between metric and alternative measurement units",
    //             "Developed interactive weather graphs to visualize temperature, humidity, and wind speed",
    //             "Integrated external REST APIs for weather, news, advice, and jokes",
    //             "Implemented dynamic content rendering and error handling for API requests"
    //         ],

    //         frontend: "JSP, HTML5, CSS3, JavaScript, and Bootstrap were used to build responsive and interactive user interfaces.",

    //         backend: "Java Servlets handled client requests, API communication, and application logic. JavaBeans were used to manage data retrieved from external APIs.",

    //         integrations: "Integrated OpenWeatherMap API, Advice Slip API, GNews API, Joke API, and To-Do List API for dynamic information retrieval and task management.",

    //         stack: {
    //             languages: "Java, JavaScript, HTML5, CSS3",
    //             frameworks: "Java Servlet, JSP, Bootstrap",
    //             database: "Not specified",
    //             apis: "OpenWeatherMap API, Advice Slip API, GNews API, Joke API, To-Do List API",
    //             tools: "NetBeans IDE, Apache Tomcat, GitHub"
    //         },

    //         featureDetails: [
    //             {
    //                 name: "Weather Information",
    //                 description: "Retrieves real-time weather information using the OpenWeatherMap API."
    //             },
    //             {
    //                 name: "Daily Motivational Advice",
    //                 description: "Displays motivational advice using the Advice Slip API to provide users with positive daily inspiration."
    //             },
    //             {
    //                 name: "News Headlines",
    //                 description: "Fetches the latest news headlines using the GNews API."
    //             },
    //             {
    //                 name: "Random Joke Generator",
    //                 description: "Integrates the Joke API to provide random jokes for entertainment."
    //             },
    //             {
    //                 name: "To-Do List Management",
    //                 description: "Provides task management functionality to help users organize their daily activities."
    //             },
    //             {
    //                 name: "RESTful API Integration",
    //                 description: "Communicates with multiple external APIs to retrieve and display dynamic content."
    //             }
    //         ],

    //         screenshots: [
    //             "DailyDoseAPP home page",
    //             "Weather information interface",
    //             "News headlines interface",
    //             "To-Do List management interface"
    //         ],

    //         screenshotImages: ["assets/DailyDose/DailyDose1.png", "assets/DailyDose/DailyDose2.png"],

    //         architecture: {
    //             sectionTitle: "System architecture",
    //             description: "DailyDoseAPP follows the Model-View-Controller (MVC) architecture. The client interacts with Java Servlets, which handle requests, communicate with external APIs, and prepare data for JSP-based presentation.",

    //             frontend: "JSP and HTML pages provide the interactive user interface.",

    //             backend: "Java Servlets handle client requests, API communication, and application logic.",

    //             dataApi: "JavaBeans manage API response data, while RESTful APIs provide external information.",

    //             diagramType: "Use case diagram",
    //             diagramImage: "assets/DailyDose/DD_UseCase.png",
    //             diagramCaption: "DailyDoseAPP use case diagram showing the user workflows and external API interactions."
    //         },

    //         challenge: "Integrating multiple external APIs into a single web application while maintaining consistent data presentation and handling unsuccessful API requests.",

    //         approach: "Applied MVC architecture to separate request handling, data management, and presentation. Integrated external APIs through Java Servlets and used JavaBeans to organize retrieved data.",

    //         solution: "Developed a centralized daily information platform that combines weather, motivational advice, news, jokes, and task management with dynamic JSP rendering and API error handling.",

    //         learned: "Gained practical experience in Java web development, Servlet implementation, JSP rendering, RESTful API integration, MVC architecture, backend and frontend communication, and responsive web design.",

    //         outcome: "Successfully developed an academic web application that integrates multiple RESTful APIs and provides several daily information and task management features within a single platform.",

    //         skills: "Java, Java Servlets, JSP, JavaBeans, RESTful API integration, MVC architecture, Java web development, Bootstrap, and frontend-backend integration.",

    //         next: "Potential improvements include user authentication, persistent task storage, enhanced API caching, and additional personalized daily information features."
    //     }
    // },



    {
        id: "dailydose",
        category: "Full-stack application",
        number: "05",
        name: "DailyDoseAPP",
        status: "Completed",
        statusClass: "completed",

        description: "A web-based daily information platform integrating multiple RESTful APIs to deliver real-time weather updates, motivational advice, news headlines, random jokes, and task management through a centralized and interactive application.",

        features: [
            "Real-time weather information using OpenWeather API",
            "Automatic weather detection based on current location",
            "Weather search by user-specified location",
            "Temperature unit conversion",
            "Graphical visualization of temperature, humidity, and wind speed",
            "Daily motivational advice and news headlines",
            "Random joke generator",
            "To-Do List management",
            "Multiple RESTful API integrations",
            "Responsive user interface"
        ],

        contribution: "Focused on frontend development and OpenWeather API integration, implementing browser-based geolocation, current-location weather retrieval, location search, temperature unit conversion, and graphical visualization of weather conditions.",

        tags: ["Java", "JSP", "Servlets", "JavaBeans", "JavaScript", "Bootstrap", "OpenWeather API", "REST API", "Geolocation API", "Data Visualization"],

        link: "https://github.com/itsRaviiTech/DailyDose",
        linkText: "View repository ↗",

        details: {
            type: "Academic / Group Project",
            duration: "Sample dates — replace with actual dates",
            role: "Frontend Developer · API Integration",

            overview: "DailyDoseAPP is a web-based daily information platform designed to bring useful information and everyday utilities into one centralized application. It combines real-time weather updates, motivational advice, news headlines, random jokes, and task management through multiple external RESTful APIs. My primary contribution focused on frontend development and interactive weather functionality, particularly location-based weather retrieval and graphical data visualization.",

            problem: "Users often need to access multiple platforms to obtain daily information such as weather updates, news, motivational advice, and personal task management. Providing location-aware weather information also requires coordinating browser geolocation, external API requests, measurement conversions, and dynamic data presentation.",

            objective: "Develop a centralized web application that integrates multiple RESTful APIs and provides interactive daily information features, with particular emphasis on location-based weather retrieval, temperature conversion, and weather data visualization.",

            users: "Users seeking a centralized platform for daily information, location-based weather updates, motivation, and personal task organization.",

            responsibilities: [
                "Developed responsive frontend components using HTML, CSS, JavaScript, Bootstrap, JSP, and Servlets.",
                "Integrated OpenWeather API to retrieve real-time weather information based on the user's current location.",
                "Implemented location search functionality to retrieve weather information for user-specified locations.",
                "Used JavaScript Geolocation API to obtain the user's current geographic coordinates.",
                "Implemented JavaScript-based temperature unit conversion to display weather measurements in different units.",
                "Developed graphical visualizations to display temperature, humidity, and wind speed.",
                "Integrated external RESTful APIs for weather, news, motivational advice, and random jokes.",
                "Implemented dynamic content rendering and error handling for unsuccessful API requests."
            ],

            frontend: "HTML5, CSS3, JavaScript, Bootstrap, and JSP were used to build responsive and interactive user interfaces. JavaScript handled browser geolocation, location searches, temperature conversion, and graphical weather visualization.",

            backend: "Java Servlets handled application requests and external API communication, while JavaBeans organized retrieved API response data for JSP-based presentation.",

            integrations: "Integrated OpenWeather API for real-time weather information, Advice Slip API for motivational advice, GNews API for news headlines, Joke API for random jokes, and To-Do List API for task management.",

            stack: {
                languages: "Java, JavaScript, HTML5, CSS3",
                frameworks: "None",
                database: "None",
                apis: "OpenWeather API, JavaScript Geolocation API, Advice Slip API, GNews API, Joke API, To-Do List API",
                tools: "NetBeans IDE, Apache Tomcat, GitHub"
            },

            featureDetails: [
                {
                    name: "Location-Based Weather Retrieval",
                    description: "Integrated OpenWeather API with the JavaScript Geolocation API to obtain the user's current geographic coordinates and retrieve real-time weather information based on their location."
                },
                {
                    name: "Weather Location Search",
                    description: "Implemented location search functionality allowing users to retrieve weather information for manually specified locations."
                },
                {
                    name: "Weather Unit Conversion",
                    description: "Implemented JavaScript-based temperature conversion to allow users to view weather measurements in different units."
                },
                {
                    name: "Weather Data Visualization",
                    description: "Developed graphical representations of weather information, displaying temperature, humidity, and wind speed for easier interpretation of weather conditions."
                },
                {
                    name: "Daily Motivational Advice",
                    description: "Integrated the Advice Slip API to retrieve and display motivational advice within the application."
                },
                {
                    name: "News Headlines",
                    description: "Integrated the GNews API to retrieve and display news headlines."
                },
                {
                    name: "Random Joke Generator",
                    description: "Integrated the Joke API to retrieve random jokes for entertainment."
                },
                {
                    name: "To-Do List Management",
                    description: "Implemented task management functionality to help users organize their daily activities."
                }
            ],

            screenshots: [
                "DailyDoseAPP home page",
                "Weather information interface",
                "Location-based weather search",
                "Weather data visualization",
                "News headlines interface",
                "To-Do List management interface"
            ],

            screenshotImages: ["assets/DailyDose/DailyDose1.png", "assets/DailyDose/DailyDose2.png"],

            architecture: {
                sectionTitle: "System architecture",
                description: "DailyDoseAPP follows the Model-View-Controller (MVC) architecture. The client interacts with Java Servlets, which handle requests, communicate with external APIs, and prepare data for JSP-based presentation. JavaScript manages client-side interactions, including geolocation, location searches, temperature conversion, and weather visualization.",

                frontend: "HTML5, CSS3, JavaScript, and Bootstrap provide responsive user interfaces and interactive client-side functionality, including geolocation, location search, temperature conversion, and weather data visualization.",

                backend: "Not applicable. The project primarily focuses on frontend development and client-side integration with external REST APIs.",

                dataApi: "External RESTful APIs provide weather, news, motivational advice, jokes, and task management information. The JavaScript Geolocation API provides geographic coordinates for current-location weather retrieval.",

                diagramType: "Use case diagram",
                diagramImage: "assets/DailyDose/DD_UseCase.png",
                diagramCaption: "DailyDoseAPP use case diagram showing user workflows and external API interactions."
            },

            challenge: "Implementing location-aware weather functionality required coordinating browser geolocation, external API requests, and dynamic interface updates. Additional challenges included supporting manual location searches, converting temperature measurements, and presenting temperature, humidity, and wind speed through graphical visualizations.",

            approach: "Integrated the OpenWeather API with JavaScript Geolocation to retrieve weather information using the user's current coordinates. Implemented manual location searches, JavaScript-based temperature conversion, and graphical weather representations. Used Java Servlets and JavaBeans to support API communication and organize retrieved data for JSP rendering.",

            solution: "Developed interactive weather functionality supporting automatic current-location detection, manual location searches, temperature unit conversion, and graphical visualization of weather conditions. Combined these capabilities with additional API-powered features for daily information and task management.",

            learned: "Gained practical experience in frontend development, JavaScript geolocation, external REST API integration, asynchronous data retrieval, weather data visualization, measurement conversion, Java Servlets, JSP rendering, MVC architecture, and responsive web design.",

            outcome: "Successfully contributed to an interactive daily information platform featuring location-aware weather retrieval, manual location searches, temperature conversion, and graphical weather visualization alongside multiple external API-powered features.",

            skills: "JavaScript, Java, JSP, Java Servlets, JavaBeans, OpenWeather API, Geolocation API, REST API integration, data visualization, Bootstrap, HTML5, CSS3, MVC architecture, and frontend-backend integration.",

            next: "Potential improvements include weather forecast visualization, historical weather trends, improved geolocation error handling, API response caching, and personalized weather preferences."
        }
    },



    {
        id: "Risk Prediction ML",
        category: "Academic · Machine Learning",
        number: "06",
        name: "SPMMS ML Risk Prediction",
        status: "Experimental - ML",
        statusClass: "",
        description: "Experimental machine learning component exploring project risk prediction for the Smart Project Milestone Management System (SPMMS).",

        features: [
            "Project risk prediction experimentation",
            "Data preprocessing using Pandas",
            "Predictive modelling with XGBoost"
        ],

        contribution: "Explored machine learning techniques and predictive analytics for identifying potential project risks.",

        tags: ["Python", "Pandas", "Scikit-learn", "XGBoost"],

        link: "https://github.com/SelanJaya/RiskPredictionML_SPPMS",
        linkText: "View project↗",

        details: {
            type: "Academic · Machine Learning Experiment",
            duration: "October 2025 – June 2026",
            role: "Machine Learning Experimentation",

            overview: "An experimental machine learning component associated with SPMMS, exploring the use of predictive analytics to identify potential project risks and support project management decisions.",

            problem: "Project management risks can affect milestone completion and project progress. Predictive analytics was explored as a potential approach to identify risk patterns from project-related data.",

            objective: "Investigate the feasibility of applying machine learning techniques to project-related data for risk prediction.",

            users: "Intended to support project managers in identifying potential project risks.",

            responsibilities: [
                "Explored project-related datasets for machine learning experimentation",
                "Performed data processing and preparation using Pandas",
                "Experimented with Scikit-learn and XGBoost",
                "Investigated the feasibility of predictive modelling for project risk analysis"
            ],

            frontend: "The machine learning component was explored independently from the main SPMMS user interface.",

            backend: "Python-based data processing and machine learning experimentation.",

            integrations: "Experimental machine learning component associated with the Smart Project Milestone Management System.",

            stack: {
                languages: "Python",
                frameworks: "Scikit-learn, XGBoost",
                database: "Project-related dataset",
                apis: "Experimental predictive modelling",
                tools: "Pandas, Jupyter Notebook"
            },

            featureDetails: [
                {
                    name: "Data Preparation",
                    description: "Explored and processed project-related data using Pandas for machine learning experimentation."
                },
                {
                    name: "Predictive Modelling",
                    description: "Experimented with XGBoost and Scikit-learn to investigate potential project risk prediction."
                },
                {
                    name: "Risk Prediction Exploration",
                    description: "Investigated the potential use of machine learning to support project risk identification."
                }
            ],

            screenshots: [
                "Machine learning data preprocessing and experimentation",
                "XGBoost model experimentation"
            ],

            architecture: {
                description: "The experimental workflow involved dataset processing, feature preparation, and machine learning model experimentation using Python-based tools.",

                frontend: "No dedicated frontend was completed for the experimental ML component.",

                backend: "Python data processing and machine learning experimentation.",

                dataApi: "Project-related dataset used for model exploration.",

                diagramCaption: "Project Dataset → Pandas Processing → Model Experimentation → Risk Prediction Exploration"
            },

            challenge: "Processing a large dataset of approximately 985 MB resulted in memory-related issues during experimentation, affecting the feasibility of further model development.",

            approach: "Explored data processing and machine learning approaches using Pandas, Scikit-learn, and XGBoost while investigating the technical limitations encountered.",

            solution: "The ML component remained experimental. Development efforts were redirected toward completing the core SPMMS project management functionality.",

            learned: "Gained practical exposure to data preprocessing, machine learning experimentation, predictive analytics, and memory limitations when handling large datasets.",

            outcome: "Explored the feasibility of machine learning-based project risk prediction as an extension of SPMMS. The component was not completed as a fully deployed prediction feature.",

            skills: "Python, Pandas, Scikit-learn, XGBoost, data processing, machine learning experimentation, and problem-solving.",

            next: "Further optimize dataset processing, continue model experimentation, and evaluate the feasibility of integrating a prediction model into SPMMS."
        }
    },
];
