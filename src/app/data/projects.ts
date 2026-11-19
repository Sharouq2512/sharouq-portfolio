import { Project } from '../core/models/project.model';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Nafadh Training & Professional Development Platform',

    shortDescription:
      'A centralized digital platform developed by a software development team to manage trainees, training programs, learning activities, progress, and professional development processes.',

    description:
      'Nafadh is a centralized digital platform developed for the Telecommunications Regulatory Authority (TRA) to digitally manage and organize trainee programs and professional development processes. The platform provides an integrated environment connecting trainees, training companies, supervisors, and relevant departments, while supporting trainee profiles, CVs, training programs, lessons, tasks, projects, attendance, progress tracking, notifications, announcements, support requests, achievements, and certificates. I worked as a .NET Full-Stack Trainee / Developer as part of the development team, contributing to both frontend and backend development, API integration, database-related tasks, feature implementation, testing, debugging, and continuous improvement of the trainee portal throughout the software development lifecycle.',

    role: '.NET Full-Stack Trainee / Developer',

    technologies: [
      // Frontend
      'Angular 19',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Bootstrap',

      // Backend
      'C#',
      'ASP.NET Core Web API',
      'RESTful APIs',
      'Entity Framework Core',
      'LINQ',

      // Database
      'SQL Server',
      'SQL',
      'Database Design',
      'Entity Relationships',

      // Authentication & Security
      'JWT Authentication',
      'Role-Based Authorization',
      'API Authorization',

      // Development & Collaboration
      'Git',
      'GitHub',
      'Visual Studio',
      'Visual Studio Code',
      'Postman',
      'Swagger / OpenAPI',

      // Development Practices
      'CRUD Operations',
      'API Integration',
      'Form Validation',
      'Error Handling',
      'Responsive Web Design',
      'Debugging',
      'Software Development Lifecycle',
    ],

    features: [
      'Trainee Portal',
      'Trainee Profile Management',
      'CV Management',
      'Training Programs',
      'Lessons Management',
      'Tasks Management',
      'Projects Management',
      'Attendance Tracking',
      'Trainee Progress Dashboard',
      'Program Status Tracking',
      'Notifications',
      'Announcements',
      'Support Requests',
      'Achievements',
      'Certificate Management',
      'Responsive User Interface',
    ],

    responsibilities: [
      'Worked as part of a software development team to develop and enhance the Nafadh platform throughout the software development lifecycle.',
      'Developed and maintained responsive trainee portal interfaces using Angular 19, TypeScript, HTML5, CSS3, and Bootstrap.',
      'Implemented frontend components, pages, forms, dashboards, data views, and user interactions based on system requirements and UI designs.',
      'Integrated Angular frontend features with backend services through RESTful APIs and handled API requests, responses, loading states, validation, and error handling.',
      'Contributed to backend development using C# and ASP.NET Core by implementing and modifying assigned APIs and application functionality.',
      'Worked with Entity Framework Core and SQL Server for retrieving, managing, and updating application data.',
      'Contributed to the development of trainee profile and CV management functionality.',
      'Contributed to training program, lessons, tasks, projects, attendance, and trainee progress functionality.',
      'Developed and enhanced trainee dashboard features for displaying training progress, program status, activities, and relevant information.',
      'Implemented and integrated notification features, including trainee notifications, unread notification counts, marking notifications as read, and marking all notifications as read.',
      'Contributed to announcements and support request functionality within the trainee portal.',
      'Contributed to achievements and certificate-related functionality within the platform.',
      'Developed and integrated dynamic help and user guidance functionality to assist trainees in navigating and using the portal.',
      'Worked on data validation, UI improvements, bug fixing, debugging, and resolving issues across frontend and backend components.',
      'Tested implemented features and verified communication between the Angular frontend, RESTful APIs, and SQL Server database.',
      'Used Git and GitHub for source control, collaborative development, version management, and maintaining changes across the development team.',
      'Participated in the software development lifecycle, including requirement understanding, development, integration, testing, debugging, and continuous improvement.',
      'Collaborated with team members to implement assigned features, integrate changes, investigate technical issues, and maintain consistency across the system.',
    ],

    image: 'assets/nafadh/nd.png',

    screenshots: [
      'assets/nafadh/nd.png',
      'assets/nafadh/nd1.png',
      'assets/nafadh/nd2.png',
      'assets/nafadh/nd3.png',
      'assets/nafadh/nd4.png',
      'assets/nafadh/nd5.png',
      'assets/nafadh/nd6.png',
      'assets/nafadh/nd7.png',
      'assets/nafadh/nd8.png',
      'assets/nafadh/nd9.png',
      'assets/nafadh/nd10.png',
    ],
  },
  //====================================================================================================
  {
    id: 2,
    title: 'Municipality Inspection System (MIS)',

    shortDescription:
      'A full-stack digital initiative designed to modernize and automate municipality inspection operations through a centralized platform for managing establishments, inspections, violations, and enforcement processes.',

    description:
      'Municipality Inspection System (MIS) is a full-stack digital initiative independently proposed and developed as a modernization solution for municipality inspection operations. The project aims to transform traditional inspection procedures into a centralized, structured, and traceable digital workflow that enables inspection teams and municipality departments to manage establishments, inspection visits, checklists, violations, warnings, payments, samples, closures, attachments, notifications, and audit records through a unified platform. The system is designed around role-based access, permissions, geographical assignments, licensing sections, risk levels, and structured inspection workflows. The project is currently under development, with the goal of presenting the system and its proposed solution to municipality officials for evaluation and potential adoption.',

    role: 'Initiator & Full-Stack Developer',

    technologies: [
      // Frontend
      'Angular',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Responsive Web Design',

      // Backend
      'C#',
      'ASP.NET Core Web API',
      'RESTful APIs',
      'LINQ',
      'Entity Framework Core',
      'AutoMapper',
      'FluentValidation',

      // Database
      'Microsoft SQL Server',
      'SQL',
      'Database Seeding',
      'Indexes',

      // Authentication & Security
      'JWT Authentication',
      'Role-Based Authorization',
      'Permission-Based Authorization',
      'Password Hashing',
      'BCrypt',

      // API & Documentation
      'Swagger',
      'OpenAPI',

      // Backend Architecture
      'Repository Pattern',
      'Service Layer',
      'DTOs',
      'Dependency Injection',
      'Middleware',
      'Exception Handling',
      'Model Validation',

      // Application Features
      'Soft Delete',
      'Audit Logging',
      'Search & Filtering',
      'File & Attachment Management',

      // Development & Testing

      'Visual Studio',
      'Visual Studio Code',
      'SQL Server Management Studio (SSMS)',

      // Version Control & Collaboration
      'Git',
      'GitHub',

      // UI/UX & Design
      'Figma',

      // Logging & Monitoring
      'Serilog',
      'Console Logging',
      'File Logging',

      // Development Practices
      'Software Development Lifecycle (SDLC)',
      'Separation of Concerns',
      'Debugging',
    ],

    features: [
      'Centralized Municipality Inspection Management',
      'User, Role & Permission Management',
      'Role-Based Access Control',
      'Region, Wilayat & Sector Management',
      'Licensing Section Management',
      'Establishment Management',
      'Establishment Search by License & Commercial Register',
      'Advanced Establishment Filtering',
      'Establishment Location & Geographic Data',
      'Risk-Based Establishment Classification',
      'Inspection Visit Management',
      'Digital Inspection Forms',
      'Shared, Food & Health Checklists',
      'Checklist-Based Inspection Workflow',
      'Violation Management',
      'Warning Management',
      'Payment Management',
      'Material Action Management',
      'Sample Collection & Tracking',
      'Closure Management',
      'Evidence & Document Attachments',
      'Inspection History',
      'Notifications',
      'Comprehensive Audit Logging',
      'Soft Delete & Record Recovery',
      'Data Integrity & Relational Database Design',
    ],

    responsibilities: [
      'Initiated the project as a personal development initiative to propose a digital solution for improving and modernizing municipality inspection operations.',
      'Analyzed the inspection process and translated operational requirements into a structured digital system and workflow.',
      'Designed and developed the full-stack application architecture using Angular and ASP.NET Core.',
      'Designed the relational database architecture covering users, roles, permissions, regions, wilayats, sectors, establishments, inspections, violations, warnings, payments, samples, closures, attachments, notifications, and audit records.',
      'Developed RESTful APIs to support the core municipality inspection workflows and system operations.',
      'Developed establishment management functionality with search, filtering, licensing information, activity type, risk level, geographical location, and related inspection records.',
      'Designed a structured digital inspection workflow covering inspection visits, forms, checklist items, violations, warnings, material actions, samples, payments, and closures.',
      'Implemented role-based access control and permission management to ensure users can access functionality according to their responsibilities and assigned geographical areas.',
      'Implemented soft-delete functionality to preserve historical records while allowing active, deleted, and complete record views.',
      'Designed audit logging to provide traceability of important system actions and changes to records.',
      'Implemented DTOs, repositories, services, interfaces, controllers, mappings, validation, and supporting application layers following a structured backend architecture.',
      'Worked with Entity Framework Core and LINQ for database operations, relationships, queries, migrations, indexes, and data management.',
      'Implemented JWT-based authentication and authorization for securing system access.',
      'Prepared seed data and database configurations to support development and demonstration of the system.',
      'Used Swagger / OpenAPI for documenting and testing the system APIs.',
      'Used Figma to plan and design the system interfaces and user experience.',
      'Used Git and GitHub for source control, version management, and organizing the project development process.',
      'Continuously improving the system based on the proposed municipality workflow and requirements in preparation for presenting the project to municipality officials.',
    ],

    image: 'assets/municipality/my1.png',

    screenshots: [
      'assets/municipality/my1.png',
      'assets/municipality/my2.png',
      'assets/municipality/my3.png',
      'assets/municipality/my4.png',
      'assets/municipality/my6.png',
      'assets/municipality/my7.png',
      'assets/municipality/my8.png',
      'assets/municipality/my9.png',
      'assets/municipality/my10.png',
    ],
  },
  //====================================================================================================
  {
    id: 3,
    title: 'School Bus Child Safety & Tracking System',

    shortDescription:
      'An IoT and GPS-based school bus safety prototype designed to monitor children and prevent them from being left behind on buses.',

    description:
      'A graduation project developed as a fully working IoT prototype that combines sensors, computer vision, GPS tracking, and a mobile application to improve child safety on school buses. The system monitors seat occupancy, tracks buses in real time, and provides parents with location information and alerts.',

    role: 'Co-Developer / Team Member',

    technologies: [
      'Raspberry Pi',
      'Grove IR Sensors',
      'Pi Camera',
      'Grove GPS',
      'Python',
      'Flutter',
      'Dart',
      'Firebase Cloud Messaging',
      'Google Maps SDK',
    ],

    features: [
      'Real-Time Bus Tracking',
      'Seat Occupancy Detection',
      'IR Sensor Integration',
      'Camera-Based Monitoring',
      'GPS Location Tracking',
      'Parent Mobile Application',
      'Google Maps Integration',
      'Real-Time Notifications',
      'Child Safety Monitoring',
      'IoT System Integration',
    ],

    responsibilities: [
      'Co-developed a fully working IoT prototype for school bus child safety.',
      'Contributed to integrating Raspberry Pi with IR sensors and Pi Camera.',
      'Contributed to seat occupancy detection and monitoring.',
      'Worked on real-time GPS bus tracking.',
      'Contributed to the Flutter mobile application.',
      'Worked with Python and IoT system integration.',
      'Contributed to Google Maps integration for location tracking.',
      'Worked with Firebase Cloud Messaging for real-time alerts.',
      'Participated in the complete development and system integration process.',
    ],

    image: 'assets/bus/bs7.jpg',

    screenshots: [
      'assets/bus/bs1.jpg',
      'assets/bus/bs2.jpg',
      'assets/bus/bs3.jpg',
      'assets/bus/bs4.jpg',
      'assets/bus/bs5.jpg',
      'assets/bus/bs6.jpg',
      'assets/bus/bs7.jpg',
      'assets/bus/bs8.jpg',
      'assets/bus/bs9.jpg',
      'assets/bus/bs10.jpg',
    ],
  },
];
