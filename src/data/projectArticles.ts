// Editorial presentation of the existing project notes; source data stays in projects.ts.
interface ProjectArticle {
  introduction: string;
  sections: { title: string; paragraphs: string[] }[];
}

export const projectArticles: Record<string, ProjectArticle> = {
  medivio: {
    introduction: 'Healthcare often means moving between different services, records, and appointments. MediVio brings those pieces into one digital experience.',
    sections: [
      { title: 'Starting with a fragmented journey', paragraphs: [
        'Finding health information, booking a consultation, and keeping medical records can each require a different service. That fragmentation becomes harder to manage when someone is caring for a family member or needs help quickly.',
        'The project used Sarah, a 40-year-old project manager in Jakarta, as a persona. Her journey connected pediatric skin triage, an online consultation, saved medical records, and a vaccination locator. Limited time, uncertainty about health apps, and emergency access shaped the design problem.',
      ] },
      { title: 'Bringing care into one place', paragraphs: [
        'MediVio connects online consultations, digital medical records, and vaccination management in a single app. An AI Camera concept supports advisory wound triage, while maps help people find vaccination services.',
        'The wider scope includes hospital reservations, online pharmacy services, and emergency access. Keeping these steps connected was central to the concept: a consultation should not feel disconnected from the records or follow-up care it creates.',
      ] },
      { title: 'Designing and testing the experience', paragraphs: [
        'My role was UI/UX Designer in Team ReViLan. The project followed a Design Thinking process, moving from understanding the problem to low- and high-fidelity prototypes, a demo, and usability testing.',
        'The reported System Usability Scale score was 78 out of 100. The prototype, presentation, and demo below document the proposed experience and its evaluation.',
      ] },
    ],
  },
  'meth-math-solver': {
    introduction: 'A student takes a photo of a handwritten equation. Meth explores how that image can become a readable expression, a result, and a set of steps to follow.',
    sections: [
      { title: 'Reading the problem comes first', paragraphs: [
        'Before a system can solve handwritten math, it has to understand what is on the page. A missed symbol can change the entire expression, so recognition is as important as the calculation itself.',
        'The project combines computer vision with symbolic computation. Its initial scope covers arithmetic, introductory algebra, and geometry, with an emphasis on helping students follow the solution.',
      ] },
      { title: 'From a photo to a solution', paragraphs: [
        'The workflow starts with an uploaded image. OCR and a convolutional neural network recognize text and mathematical symbols, then the expression is passed to SymPy for symbolic computation.',
        'For an expression such as “2x + 5 = 15”, the intended journey is upload, recognition, solving, and displaying the answer with its working. A lightweight web interface makes that pipeline accessible without exposing the underlying tools.',
      ] },
      { title: 'Building the recognition pipeline', paragraphs: [
        'My role was Machine Learning Engineer. The development notes cover collecting handwriting examples, preprocessing images, and training symbol recognition against CROHME-style data.',
        'The technical scope includes a Tesseract OCR baseline, optional Mathpix integration, SymPy, and a Flask web interface. Evaluation considers recognition accuracy and whether the parsed expression produces a correct solution. These are separate checks: a correct solver cannot recover an equation that was read incorrectly.',
      ] },
    ],
  },
  'iris-recognition-app': {
    introduction: 'IRIS is an assistive-vision app for elderly people and people with visual impairments. It turns information from a phone camera into spoken feedback.',
    sections: [
      { title: 'Making visual information accessible', paragraphs: [
        'Medication labels, documents, and public signs can be difficult to access with low vision. IRIS focuses on everyday situations where reading text or identifying a nearby object can help someone act more independently.',
        'The project context includes users in Tangerang and Tangerang Selatan, with low- to mid-range Android devices. Language, connectivity, and device performance are therefore part of the design problem.',
      ] },
      { title: 'Point, recognize, and listen', paragraphs: [
        'The main workflow connects the camera to text or object recognition, then returns the result as speech. A person can point their phone at a label to hear its text, or scan their surroundings for object information.',
        'The app combines YOLOv11 object detection, Google Cloud Vision OCR, and text-to-speech in Indonesian and English. Voice reminders and an emergency contact button extend the experience beyond recognition alone.',
      ] },
      { title: 'Building for everyday devices', paragraphs: [
        'My role was Computer Vision Developer. The client uses Flutter, with Firebase services for authentication, preferences, history, and notifications. The repository also includes a Python service for object detection.',
        'Development followed an iterative process with module branches, sprints, and reviews. The testing scope covers camera-to-speech integration, reminders, emergency behavior, and use with elderly and low-vision users. Recognition quality, latency, and resource use are all relevant to this experience.',
      ] },
    ],
  },
  'cura-web3-health': {
    introduction: 'Cura explores a connected healthcare experience built around specialized AI agents, with a decentralized layer for data and identity.',
    sections: [
      { title: 'Connecting the steps of care', paragraphs: [
        'Getting guidance, finding a doctor, checking medication, and following a care plan are related tasks, but they often happen separately. Cura brings them into one proposed workflow.',
        'One scenario in the project follows a parent seeking help for a child’s late-night cough. The journey moves from symptom analysis to scheduling a consultation, medication checks, and wellness tracking.',
      ] },
      { title: 'Giving each agent a focused role', paragraphs: [
        'Cura uses specialized services for health coordination, doctors, pharmacies, and wellness. Fetch.ai’s uAgents framework provides the agent layer, while Internet Computer canisters and Internet Identity support the data and identity architecture.',
        'A React frontend connects these services. The initial scope centers on four capabilities: symptom analysis, doctor scheduling, pharmaceutical purchase checks, and wellness tracking.',
      ] },
      { title: 'Bringing the pieces together', paragraphs: [
        'My role was Full Stack Developer. The work spans connecting the frontend to the agent gateway, integrating ICP identity, and coordinating the separate services.',
        'The development notes describe a Plan → Build → Run process. A key implementation challenge is making React, ICP, and Fetch.ai work together through consistent APIs and inter-agent communication. The repository, demo, and DoraHacks entry provide more detail on the project.',
      ] },
    ],
  },
  'terra-climate-ai': {
    introduction: 'Terra brings climate, air-quality, and satellite data into a shared interface for urban planning. The aim is to make environmental information easier to explore and use.',
    sections: [
      { title: 'From scattered data to a planning question', paragraphs: [
        'Environmental information is distributed across agencies and formats. A planner investigating heat, air quality, or flood risk may need several tools before they can understand a location.',
        'Terra starts with that location. A planner selects an area on the map, explores its environmental metrics, checks forecasts, and asks questions about the site through a conversational assistant.',
      ] },
      { title: 'Giving the data a shared context', paragraphs: [
        'The platform combines NASA POWER climate data, WAQI air-quality information, and NASA GIBS satellite layers. Interactive maps connect these sources to a place, while forecasts and visualizations help explain changing conditions.',
        'TerraBot uses Google Gemini to support questions about the data. The interface also includes map overlays, nearest-station context, and a 3D globe. Together, these features support exploration rather than requiring users to move between isolated datasets.',
      ] },
      { title: 'Building the interface', paragraphs: [
        'My role was Frontend Developer. The project notes describe a Next.js and TypeScript frontend, Tailwind styling, and React-Leaflet for maps, deployed on Vercel.',
        'The application connects chat and prediction endpoints with external climate, air-quality, and geographic services. Handling unavailable upstream data is part of the implementation, alongside presenting the available information clearly.',
      ] },
    ],
  },
};
