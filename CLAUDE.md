# Kids event finder and aggregator web app 

This is a web application designed to help parents and guardians find local(first focused in finland) events and activities for children. 
The app aggregates event information from various sources, providing a comprehensive and user-friendly platform for discovering kid-friendly events in the area.

It can use web scraping techniques to gather event data from multiple websites, ensuring that users have access to the latest information on upcoming events.

## Core Features
- **Event Aggregation**: The app collects event data from various online sources, including community centers, schools, and local event listings.
- **Event Search**: Users can search for events based on location, date, age group, and type of activity.
- **Event Details**: Each event listing includes detailed information such as date, time, location, description, and contact information.
- **Personalized Recommendations**: The app can provide personalized event recommendations based on user preferences and past activity.
- **Notifications**: Users can opt-in to receive notifications about upcoming events and new listings.
- **Mobile-Friendly Design**: The app is optimized for use on both desktop and mobile devices.

## Nice to Have Features
- **Multilingual Support**: The app supports multiple languages to cater to a diverse user base.
- **User Reviews and Ratings**: Users can leave reviews and rate events they have attended, helping others make informed decisions.     
- **Calendar Integration**: Users can add events to their personal calendars directly from the app.

## Technologies Used
- **Monorepo Structure**: The project is organized as a monorepo to manage multiple packages and services efficiently.
- **Frontend**: Built with Next.js 14 and React for a responsive and interactive user interface with server-side rendering.
- **Backend**: Node.js 24 with Express for handling API requests and server-side logic.
- **Database**: PostgreSQL 15 for storing event metadata and user information.
- **ORM**: Prisma for type-safe database access and migrations.
- **Caching**: Redis for caching and session management.
- **Web Scraping**: Puppeteer and Cheerio for scraping event data from various websites.
- **Package Management**: pnpm for efficient dependency management and faster installations.
- **Styling**: Tailwind CSS for responsive and modern UI design.
- **State Management**: Zustand for client-side state management.
- **Deployment**: Docker for containerization and easy deployment across different environments.
- **Version Control**: Git for source code management and collaboration.
