export interface Course {
  slug: string;
  /** Value used in the enquiry form dropdown (must exist in COURSE_OPTIONS). */
  option: string;
  h1: string;
  title: string;
  description: string;
  card: string;
  answer: string;
  intro: string[];
  who: string[];
  modules: { name: string; topics: string }[];
  projects: [string, string][];
  tools: string[];
  after: string;
  compareHeading: string;
  compare: string[][];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
}

export const FEE_OFFLINE = 10000;
export const FEE_ONLINE = 2000;
export const COURSES_UPDATED = '2027-01-01';

export const courses: Course[] = [
  {
    slug: 'embedded-systems-course-in-bangalore',
    option: 'Embedded Systems',
    h1: 'Embedded Systems Course in Bangalore',
    title: 'Embedded Systems Course in Bangalore | From ₹2,000',
    description:
      'Hands-on embedded systems course in Bangalore: Embedded C, Arduino, ESP32, STM32, sensors and protocols. Offline from ₹10,000, online from ₹2,000, with certificate.',
    card: 'Embedded C, microcontrollers, sensors, UART, I2C and SPI. Write firmware that runs on a real board.',
    answer:
      'WEBUILDPRO runs a paid embedded systems course in Peenya, Bangalore, for students and working professionals. Fees start from ₹10,000 offline and ₹2,000 online. You learn Embedded C, microcontroller peripherals and communication protocols, build a project and receive a certificate.',
    intro: [
      'Embedded systems is the skill of making a small computer control a real thing: a motor, a meter, a medical device, a car window. You cannot learn it from slides. You learn it when the sensor reads garbage and you have to find out why.',
      'That is how this course is taught. Every topic ends on a board, and the last part of the course is a project you design, wire, code and explain yourself.',
    ],
    who: [
      'ECE, EEE, EI and mechatronics students preparing for core company interviews',
      'CSE students who want to work close to hardware',
      'Diploma and BSc Electronics students',
      'Working professionals moving into firmware or product development',
    ],
    modules: [
      { name: '1. Electronics you actually need', topics: 'Voltage, current, pull-ups, transistors as switches, reading a datasheet, safe power supplies' },
      { name: '2. C for microcontrollers', topics: 'Data types, bit masking, pointers, structures, volatile, header files, modular code' },
      { name: '3. GPIO, timers and interrupts', topics: 'Debouncing, non-blocking code, PWM, external interrupts, watchdog' },
      { name: '4. Analog and sensors', topics: 'ADC resolution, calibration, averaging, temperature, distance, current and motion sensors' },
      { name: '5. Communication protocols', topics: 'UART, I2C and SPI with a logic-level view, RS-485 and CAN overview' },
      { name: '6. Motors and displays', topics: 'DC, servo and stepper control, motor drivers, LCD, OLED and TFT' },
      { name: '7. From Arduino to STM32 and ESP32', topics: 'HAL, clock setup, DMA basics, FreeRTOS tasks, low-power modes' },
      { name: '8. Project and review', topics: 'Block diagram, schematic, firmware, testing, documentation, interview-style review' },
    ],
    projects: [
      ['Digital energy or current monitor', 'ADC scaling, calibration, display'],
      ['RFID access control', 'SPI, EEPROM storage, relay safety'],
      ['Motor speed controller', 'PWM, encoder feedback, PID'],
      ['Multi-sensor data logger', 'I2C, SPI, SD card, real-time clock'],
      ['FreeRTOS machine monitor', 'Tasks, queues and priorities'],
    ],
    tools: ['Embedded C', 'Arduino Uno', 'ESP32', 'STM32', 'STM32CubeIDE', 'FreeRTOS', 'Proteus', 'Multimeter', 'Serial debugging'],
    after:
      'The course prepares you for entry-level roles such as embedded engineer trainee, firmware intern, test engineer and hardware support engineer. We do not promise a job. We do make sure that you can explain and change your own code, which is what core company interviewers test.',
    compareHeading: 'Embedded systems course or IoT course?',
    compare: [
      ['Choose embedded systems if', 'Choose IoT if'],
      ['You enjoy circuits, timing and registers', 'You want devices, cloud and apps together'],
      ['You want firmware or automotive roles', 'You want connected products or smart systems'],
      ['You are ECE, EEE or mechatronics', 'You are from any branch, including CSE and mechanical'],
    ],
    faqs: [
      { q: 'What is the fee for an embedded systems course in Bangalore?', a: 'At WEBUILDPRO the embedded systems course starts from ₹10,000 offline in Bangalore and ₹2,000 online. The final fee depends on depth, duration and the hardware you need, and it is confirmed in writing before you pay.' },
      { q: 'Is an embedded systems course useful for ECE students?', a: 'Yes. Embedded C, microcontroller peripherals and protocols such as UART, I2C and SPI are common interview topics for core electronics roles. A project you can explain adds more value than a certificate alone.' },
      { q: 'Can a beginner join the embedded systems course?', a: 'Yes. The course starts with basic electronics and C. If you already know Arduino, we skip ahead and spend more time on STM32, RTOS and protocols.' },
      { q: 'Can I learn embedded systems online?', a: 'Yes. Online learners use a board at home and get help with code and wiring over video. Tell us which board you already own before you join so that the exercises match it.' },
      { q: 'Do you offer an embedded systems course with an internship?', a: 'Yes. Choose "Internship + Course" in the form. You complete the course first and then work on a longer embedded project as an intern.' },
      { q: 'Do you guarantee placement after the course?', a: 'No. We do not sell job guarantees. You leave with working firmware, a documented project, a certificate and practice in explaining your work.' },
    ],
    related: [
      { href: '/blog/embedded-systems-internship-bangalore', label: 'Embedded systems internship in Bangalore' },
      { href: '/blog/stm32-projects-for-final-year', label: 'STM32 and ESP32 projects for final year' },
      { href: '/blog/embedded-systems-projects-for-final-year', label: 'Embedded systems projects for final year' },
      { href: '/projects/ece/embedded-systems-projects-in-bangalore', label: 'Embedded projects we build in Bangalore' },
    ],
  },
  {
    slug: 'iot-course-in-bangalore',
    option: 'IoT',
    h1: 'IoT Course in Bangalore',
    title: 'IoT Course in Bangalore | Offline & Online, From ₹2,000',
    description:
      'Practical IoT course in Bangalore with ESP32, sensors, MQTT, cloud dashboards and alerts. Offline from ₹10,000, online from ₹2,000. Build a device and get a certificate.',
    card: 'ESP32, sensors, Wi-Fi, MQTT, cloud dashboards and alerts. Build a device that reports to your phone.',
    answer:
      'WEBUILDPRO offers a paid, project-based IoT course in Peenya, Bangalore. Fees start from ₹10,000 offline and ₹2,000 online. You connect sensors to an ESP32, send data over Wi-Fi and MQTT, build a dashboard with alerts and finish with a working IoT device and a certificate.',
    intro: [
      'An IoT system has four parts: the device, the firmware, the network and the dashboard. Most courses teach one of them. Here you build all four, because faults in real IoT systems usually sit at the joins.',
      'By the end you will have a device that takes a reading, survives a Wi-Fi drop, stores data in the cloud and sends an alert to a phone.',
    ],
    who: [
      'Students from ECE, EEE, CSE, ISE and mechanical who want a cross-branch skill',
      'BCA, MCA and BSc students who know some coding but no hardware',
      'Final year students planning an IoT project',
      'Engineers in factories and facilities who want to monitor machines or energy',
    ],
    modules: [
      { name: '1. How IoT systems fit together', topics: 'Device, gateway, cloud and user; choosing Wi-Fi, BLE, LoRa or 4G' },
      { name: '2. ESP32 and NodeMCU basics', topics: 'GPIO, ADC, flashing, serial monitor, power options' },
      { name: '3. Sensors and actuators', topics: 'Temperature, gas, soil, motion, current; relays and safe switching' },
      { name: '4. Getting online', topics: 'Wi-Fi setup, reconnect logic, HTTP requests, JSON' },
      { name: '5. MQTT', topics: 'Broker, topics, publish and subscribe, QoS, retained messages' },
      { name: '6. Dashboards and alerts', topics: 'Blynk, ThingSpeak, Google Sheets, email and phone alerts' },
      { name: '7. Reliability and security', topics: 'Offline buffering, deep sleep, OTA updates, credentials, basic TLS' },
      { name: '8. Final device', topics: 'Enclosure, field test, results, documentation and demo' },
    ],
    projects: [
      ['Smart energy meter with daily report', 'Current sensing, cloud logging'],
      ['Gas and fire alert system', 'Thresholds, alerts, fail-safe design'],
      ['Automatic plant watering', 'Calibration, relay control, schedule'],
      ['RFID attendance to Google Sheets', 'SPI, HTTP, web API'],
      ['Machine temperature and vibration monitor', 'Trends, limits, dashboards'],
    ],
    tools: ['ESP32', 'NodeMCU', 'Arduino IDE', 'MQTT', 'Blynk', 'ThingSpeak', 'Google Sheets', 'LoRa', 'REST APIs'],
    after:
      'IoT skills are used in product startups, building automation, agriculture, energy and manufacturing. Typical entry roles are IoT developer trainee, field application support and embedded intern. We do not guarantee placement, but you will have a real device to show.',
    compareHeading: 'What you can build before and after the course',
    compare: [
      ['Before', 'After'],
      ['Copy a sketch and hope it connects', 'Write reconnect logic and know why it dropped'],
      ['Read one sensor on the serial monitor', 'Send several sensors to a cloud dashboard'],
      ['A breadboard on a table', 'A tested device in an enclosure'],
    ],
    faqs: [
      { q: 'What is the IoT course fee in Bangalore?', a: 'The WEBUILDPRO IoT course starts from ₹10,000 offline in Bangalore and ₹2,000 online. The final fee depends on duration, depth and hardware, and you get it in writing before paying.' },
      { q: 'Which IoT course is best for beginners?', a: 'Choose one that starts with a real board, covers Wi-Fi and MQTT, and ends with your own device. If a course has no hardware practice, it will teach you IoT words but not IoT troubleshooting.' },
      { q: 'Do I need coding knowledge for the IoT course?', a: 'Basic programming helps, but it is not required. We start with simple Arduino code and add networking step by step.' },
      { q: 'Can CSE or mechanical students learn IoT?', a: 'Yes. CSE students usually find the dashboard part easy and the wiring new. Mechanical students are often the reverse. The course covers both sides from the basics.' },
      { q: 'Can I use the course project as my college project?', a: 'You can use what you build if your college allows it. Tell us your college format and review dates at the start so that the scope fits.' },
      { q: 'Is there an offline IoT class near Peenya?', a: 'Yes. Offline IoT training is at WEBUILDPRO, Peenya 2nd Stage, Bengaluru 560058. WhatsApp +91 95382 08573 for the next batch date.' },
    ],
    related: [
      { href: '/projects/ece/iot-projects-in-bangalore', label: 'IoT projects in Bangalore' },
      { href: '/blog/iot-projects-for-final-year', label: 'IoT projects for final year' },
      { href: '/blog/iot-based-mini-projects', label: 'IoT based mini projects' },
      { href: '/blog/iot-workshop-for-engineering-students', label: 'IoT workshop for colleges' },
    ],
  },
  {
    slug: 'pcb-design-course-in-bangalore',
    option: 'PCB Design',
    h1: 'PCB Design Course in Bangalore',
    title: 'PCB Design Course in Bangalore | KiCad, From ₹2,000',
    description:
      'PCB design course in Bangalore using KiCad: schematic, footprints, layout, DRC, Gerber files and board testing. Offline from ₹10,000, online from ₹2,000, with certificate.',
    card: 'KiCad schematic, layout, design rules and Gerber files. Take a circuit from breadboard to board.',
    answer:
      'WEBUILDPRO teaches a paid PCB design course in Peenya, Bangalore, using KiCad. Fees start from ₹10,000 offline and ₹2,000 online. You take one circuit from schematic to layout, run design rule checks, generate Gerber files and learn how to test the board.',
    intro: [
      'A breadboard proves the idea. A PCB makes it a product. This course covers the step between the two: choosing footprints that match real parts, placing components so that the board can be assembled, and routing it so that it works the first time.',
      'We use KiCad because it is free, used professionally and stays on your laptop after the course. You do not need a paid licence to keep practising.',
    ],
    who: [
      'ECE and EEE students who want a hardware design skill on their resume',
      'Students whose final year project is still on a breadboard',
      'Hobbyists and makers ready to order their first board',
      'Startup founders and engineers who need to review PCB files',
    ],
    modules: [
      { name: '1. From circuit to schematic', topics: 'Symbols, nets, power flags, annotation, electrical rules check' },
      { name: '2. Parts and footprints', topics: 'Through-hole and SMD, reading mechanical drawings, making a custom footprint' },
      { name: '3. Board setup', topics: 'Layers, stack-up, outline, mounting holes, design rules from the fabricator' },
      { name: '4. Placement', topics: 'Connectors first, decoupling capacitors, heat, assembly and hand-solder access' },
      { name: '5. Routing', topics: 'Track width for current, clearance, vias, ground planes, return paths' },
      { name: '6. Checks and outputs', topics: 'DRC, 3D view, Gerber and drill files, bill of materials' },
      { name: '7. Ordering and assembly', topics: 'Fabrication options, soldering order, stencil overview' },
      { name: '8. Bring-up and debugging', topics: 'Visual check, shorts test, power rails, staged testing' },
    ],
    projects: [
      ['5 V and 3.3 V regulated supply board', 'Track width, heat, connectors'],
      ['Arduino-compatible board', 'Crystal, reset, decoupling'],
      ['ESP32 sensor node', 'Antenna keep-out, USB, battery input'],
      ['Relay control board', 'Creepage, isolation, flyback protection'],
      ['Motor driver shield', 'High current routing and grounding'],
    ],
    tools: ['KiCad', 'Gerber viewer', 'Datasheets', 'Multimeter', 'Soldering station', 'Proteus or LTspice for simulation'],
    after:
      'PCB design is used in product companies, electronics manufacturing, service firms and research labs. Typical entry roles are PCB design trainee, hardware intern and test engineer. Your schematic, layout and test notes together make a useful portfolio.',
    compareHeading: 'What is included and what is separate',
    compare: [
      ['In the course', 'Charged separately'],
      ['Design practice in KiCad', 'Fabricating extra copies of your board'],
      ['Review of your schematic and layout', 'Special parts for your own project'],
      ['Gerber files that you own', 'Designing a complete product for you'],
    ],
    faqs: [
      { q: 'What is the PCB design course fee in Bangalore?', a: 'The course starts from ₹10,000 offline in Bangalore and ₹2,000 online at WEBUILDPRO. Board fabrication, if you want your design made, is quoted separately before you order.' },
      { q: 'Which software is taught in the PCB design course?', a: 'KiCad. It is free and covers schematic, layout, 3D view and Gerber output. The concepts carry over to Altium and other tools.' },
      { q: 'Do I need electronics knowledge first?', a: 'You should know basic components and be able to read a simple circuit. If you cannot yet, tell us and we will start with a short electronics refresher.' },
      { q: 'Can I design the PCB for my final year project in the course?', a: 'Yes, if the circuit is already tested on a breadboard. Bring the circuit diagram and part numbers on the first day.' },
      { q: 'Can PCB design be learned online?', a: 'Yes. The design part works well online because KiCad runs on your own laptop. Soldering and board testing are easier to learn in person.' },
      { q: 'Will I get a certificate?', a: 'Yes, after you complete the course work and your board design review.' },
    ],
    related: [
      { href: '/blog/pcb-design-and-manufacturing-bangalore', label: 'PCB design and manufacturing in Bangalore' },
      { href: '/blog/electronics-projects-for-students', label: 'Electronics projects for students' },
      { href: '/blog/electronics-prototyping-bangalore', label: 'Electronics prototyping in Bangalore' },
      { href: '/blog/internship-for-eee-students-bangalore', label: 'Internship for EEE students in Bangalore' },
    ],
  },
  {
    slug: 'robotics-arduino-course-in-bangalore',
    option: 'Robotics & Arduino',
    h1: 'Robotics and Arduino Course in Bangalore',
    title: 'Robotics & Arduino Course in Bangalore | From ₹2,000',
    description:
      'Robotics and Arduino course in Bangalore for students: motors, sensors, Bluetooth rovers, robotic arms and PID. Offline from ₹10,000, online from ₹2,000, with certificate.',
    card: 'Arduino, motors, sensors, Bluetooth rovers and robotic arms. Build a robot and understand every wire.',
    answer:
      'WEBUILDPRO runs paid robotics and Arduino classes in Peenya, Bangalore. Fees start from ₹10,000 offline and ₹2,000 online. Beginners start with Arduino programming and sensors, then build a Bluetooth rover, an obstacle avoider or a small robotic arm.',
    intro: [
      'Robotics is the quickest way to see electronics, mechanics and code meet. It is also where beginners get stuck, because three things can be wrong at once. This course teaches you to test one part at a time until the robot behaves.',
      'You will not assemble a sealed kit and follow a manual. You choose the motors, work out the supply, write the control code and fix it when it turns the wrong way.',
    ],
    who: [
      'First and second year engineering students from any branch',
      'Mechanical and mechatronics students who want coding and control',
      'Diploma students preparing a working model',
      'Students entering robotics competitions',
    ],
    modules: [
      { name: '1. Arduino from zero', topics: 'Pins, digital and analog input, serial monitor, functions' },
      { name: '2. Sensors for robots', topics: 'IR, ultrasonic, encoder, IMU, colour and line sensors' },
      { name: '3. Motors and drivers', topics: 'DC, servo and stepper motors, L293D and L298N, torque and current' },
      { name: '4. Power and wiring', topics: 'Battery choice, regulators, common ground, noise and brownouts' },
      { name: '5. Remote control', topics: 'HC-05 Bluetooth, phone apps, ESP32 Wi-Fi control' },
      { name: '6. Control logic', topics: 'State machines, PID line following, smooth motion' },
      { name: '7. Arms and mechanisms', topics: 'Degrees of freedom, servo sequencing, grippers, basic kinematics' },
      { name: '8. Build and demo', topics: 'Chassis, testing plan, failure log, demonstration' },
    ],
    projects: [
      ['Bluetooth controlled rover', 'Motor drivers, serial commands'],
      ['Obstacle avoiding robot', 'Sensor logic, turning strategy'],
      ['PID line follower', 'Feedback control and tuning'],
      ['Three-servo robotic arm', 'Sequencing and calibration'],
      ['Patrol rover with camera', 'Integration and power planning'],
    ],
    tools: ['Arduino Uno', 'ESP32', 'L293D', 'L298N', 'HC-05', 'MPU6050', 'Servo and DC motors', '3D printed parts'],
    after:
      'This course is a base for a stronger mini project, a competition robot or an internship in automation. If you want to go further, the next steps are embedded systems for firmware depth and Python with OpenCV for robot vision.',
    compareHeading: 'Where should you start?',
    compare: [
      ['Your level today', 'Start here'],
      ['Never used Arduino', 'Module 1, then the Bluetooth rover'],
      ['Blinked LEDs and read one sensor', 'Motors, power and the obstacle avoider'],
      ['Built a basic rover already', 'PID, robotic arm and camera work'],
    ],
    faqs: [
      { q: 'What is the fee for a robotics course in Bangalore?', a: 'At WEBUILDPRO, robotics and Arduino classes start from ₹10,000 offline in Bangalore and ₹2,000 online. The final fee depends on the robot you build and the duration, and it is confirmed before you pay.' },
      { q: 'Are there Arduino classes near me in Bangalore?', a: 'Offline Arduino classes are at WEBUILDPRO, Peenya 2nd Stage, Bengaluru 560058. If you live far from Peenya, you can join online from ₹2,000.' },
      { q: 'Can I join robotics training without coding knowledge?', a: 'Yes. The course begins with Arduino from zero and adds one concept at a time.' },
      { q: 'Do I need to buy a robot kit?', a: 'Not before you speak to us. We tell you exactly which parts are needed for your chosen robot and whether they are included in your fee, so that you do not buy the wrong kit.' },
      { q: 'Is this course useful for mechanical engineering students?', a: 'Yes. It adds motors, sensors and control code to your mechanical knowledge, which is what automation and mechatronics projects need.' },
      { q: 'Do you teach PLC or industrial robot programming?', a: 'This course covers mobile robots and small arms with Arduino and ESP32. It is not a PLC or industrial robot certification. Ask us first if PLC is your main goal.' },
    ],
    related: [
      { href: '/blog/robotics-projects-for-engineering-students', label: 'Robotics projects for engineering students' },
      { href: '/blog/robotics-and-ai-project-ideas-for-btech-students', label: 'Robotics and AI project ideas for B.Tech' },
      { href: '/blog/arduino-projects-for-engineering-students', label: 'Arduino projects for engineering students' },
      { href: '/blog/robotics-workshop-for-students', label: 'Robotics workshop for colleges' },
    ],
  },
  {
    slug: 'full-stack-development-course-in-bangalore',
    option: 'Full Stack Development',
    h1: 'Full Stack Development Course in Bangalore',
    title: 'Full Stack Development Course in Bangalore | From ₹2,000',
    description:
      'Project-based full stack development course in Bangalore: HTML, CSS, JavaScript, React, Node.js, databases and deployment. Offline from ₹10,000, online from ₹2,000.',
    card: 'JavaScript, React, Node.js, databases and deployment. Build and host a complete web application.',
    answer:
      'WEBUILDPRO offers a paid full stack development course in Peenya, Bangalore, and online. Fees start from ₹10,000 offline and ₹2,000 online. You learn HTML, CSS, JavaScript, React, Node.js, databases, APIs and deployment by building one complete web application.',
    intro: [
      'Most beginners can follow a tutorial and still cannot start a blank project. This coding course fixes that. You plan one application in the first week and keep improving it, so that every new topic has a place to go.',
      'You finish with a hosted app, a clean repository and the ability to explain how a click in the browser becomes a row in the database.',
    ],
    who: [
      'CSE, ISE, AIML, BCA, MCA and BSc students who want a real project',
      'ECE and mechanical students moving towards software roles',
      'Final year students who need to understand their web project',
      'Working professionals changing track, with weekend availability',
    ],
    modules: [
      { name: '1. Web basics', topics: 'HTML, CSS, responsive layout, browser tools, Git' },
      { name: '2. JavaScript properly', topics: 'Functions, arrays, objects, promises, fetch, modules' },
      { name: '3. React', topics: 'Components, state, effects, forms, routing' },
      { name: '4. Node.js and Express', topics: 'REST APIs, validation, error handling, file upload' },
      { name: '5. Databases', topics: 'MySQL or PostgreSQL, MongoDB, schema design, joins, indexes' },
      { name: '6. Login and security', topics: 'Password hashing, sessions and tokens, roles, common attacks' },
      { name: '7. Deployment', topics: 'Environment variables, hosting, domains, logs, simple CI' },
      { name: '8. Final application', topics: 'Testing, README, code review, demo' },
    ],
    projects: [
      ['Job portal with resume upload', 'Roles, files, search'],
      ['Clinic appointment system', 'Calendar logic, reminders'],
      ['Online store with admin panel', 'Cart, orders, test payments'],
      ['IoT dashboard for a live device', 'Real-time data, charts'],
      ['College event portal with QR entry', 'QR codes, reports'],
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Git', 'GitHub'],
    after:
      'Common entry roles are frontend developer, backend developer, full stack trainee and web development intern. We do not promise placement. Your hosted project, code history and ability to change it during an interview are what count.',
    compareHeading: 'How this course compares with learning alone',
    compare: [
      ['Learning alone', 'In this course'],
      ['Ten half-finished tutorials', 'One application taken to deployment'],
      ['Stuck on an error for two days', 'A mentor looks at your code with you'],
      ['Unsure what to learn next', 'Fixed order with a project for each stage'],
    ],
    faqs: [
      { q: 'What is the full stack development course fee in Bangalore?', a: 'The WEBUILDPRO full stack course starts from ₹10,000 offline and ₹2,000 online. The final fee depends on duration and depth and is shared in writing before you pay.' },
      { q: 'Is this a MERN stack course?', a: 'Yes, the main path is MongoDB, Express, React and Node.js. We also cover SQL with MySQL or PostgreSQL, because many companies and college projects use it.' },
      { q: 'Can I join the coding course without experience?', a: 'Yes. The course begins with HTML, CSS and JavaScript. Expect to practise between classes, because coding is learned by writing code.' },
      { q: 'Can I learn full stack development online?', a: 'Yes. You only need a laptop and a stable internet connection. Code review and help are done over screen share.' },
      { q: 'How long does it take to learn full stack development?', a: 'The basics and one guided project fit into a short course. Becoming job-ready normally takes several months of regular practice. Tell us your goal and weekly hours and we will suggest a realistic plan.' },
      { q: 'Can I take the full stack course with an internship?', a: 'Yes. Choose "Internship + Course" in the form. You learn the stack first and then build a larger application as your internship project.' },
    ],
    related: [
      { href: '/blog/internship-for-cse-students-bangalore', label: 'Internship for CSE students in Bangalore' },
      { href: '/blog/final-year-project-ideas-for-cse', label: 'Final year projects for CSE' },
      { href: '/blog/industry-oriented-mini-project-for-cse-students', label: 'Industry oriented mini projects for CSE' },
      { href: '/blog/java-projects-for-final-year', label: 'Java projects for final year' },
    ],
  },
  {
    slug: 'python-machine-learning-course-in-bangalore',
    option: 'Python & Machine Learning',
    h1: 'Python and Machine Learning Course in Bangalore',
    title: 'Python & Machine Learning Course in Bangalore',
    description:
      'Python and machine learning course in Bangalore: pandas, scikit-learn, image processing, OpenCV and model deployment. Offline from ₹10,000, online from ₹2,000.',
    card: 'Python, pandas, scikit-learn, OpenCV and deployment. Train a model and put it in front of a user.',
    answer:
      'WEBUILDPRO offers a paid Python and machine learning course in Peenya, Bangalore, and online. Fees start from ₹10,000 offline and ₹2,000 online. You start with Python, move to data handling, machine learning and image processing, and finish by deploying a model as a small app.',
    intro: [
      'Training a model takes three lines of code. Knowing whether to trust it takes skill. This course spends its time on the second part: clean data, honest testing and clear explanation.',
      'You begin with Python itself, so there is no need to know programming already. By the end you will have a model running inside an app that someone else can use.',
    ],
    who: [
      'CSE, ISE, AIML and data science students',
      'ECE students interested in image processing and edge AI',
      'BCA, MCA, BSc and MTech students with an ML project',
      'Professionals who work with spreadsheets and want to automate',
    ],
    modules: [
      { name: '1. Python basics', topics: 'Variables, lists, dictionaries, functions, files, errors' },
      { name: '2. Data handling', topics: 'NumPy, pandas, cleaning, missing values, charts' },
      { name: '3. Machine learning foundations', topics: 'Train and test split, regression, classification, clustering' },
      { name: '4. Judging a model', topics: 'Precision, recall, confusion matrix, overfitting, data leakage' },
      { name: '5. Image processing', topics: 'OpenCV, filters, contours, face and object detection' },
      { name: '6. Deep learning introduction', topics: 'Neural networks, CNNs, transfer learning' },
      { name: '7. Language models in practice', topics: 'Prompts, APIs, retrieval with your own documents, limits' },
      { name: '8. Deploy and present', topics: 'Flask or Streamlit app, hosting, report with results' },
    ],
    projects: [
      ['Student result predictor', 'Data cleaning, feature importance'],
      ['Plant leaf disease classifier', 'Transfer learning, class balance'],
      ['Face based attendance', 'OpenCV, database, privacy'],
      ['Number plate reader', 'Detection and OCR'],
      ['Document question answering app', 'Retrieval and source citation'],
    ],
    tools: ['Python', 'Jupyter', 'pandas', 'scikit-learn', 'OpenCV', 'TensorFlow or PyTorch', 'Flask', 'Streamlit', 'Google Colab'],
    after:
      'The course supports internships and junior roles in data analysis, Python development and computer vision, and it gives you a base for an ML final year project. We do not promise a job or a salary figure.',
    compareHeading: 'Python only, or Python with machine learning?',
    compare: [
      ['Your goal', 'What to take'],
      ['Automate files, reports and spreadsheets', 'Modules 1 and 2'],
      ['Complete an ML college project', 'Modules 1 to 4, then 8'],
      ['Work on cameras and vision', 'Modules 1 to 6'],
    ],
    faqs: [
      { q: 'What is the Python and machine learning course fee in Bangalore?', a: 'The course starts from ₹10,000 offline in Bangalore and ₹2,000 online at WEBUILDPRO. The final fee depends on the modules and duration, and you receive it in writing before you pay.' },
      { q: 'Can I learn machine learning without knowing Python?', a: 'Yes. The course starts with Python basics. If you already program, we move faster through the first module.' },
      { q: 'How much maths do I need?', a: 'School-level algebra, averages and basic probability are enough to begin. We explain the maths behind each method with examples.' },
      { q: 'Do I need a powerful laptop?', a: 'No. Python and scikit-learn run on an ordinary laptop, and Google Colab can be used for deep learning exercises.' },
      { q: 'Is image processing included?', a: 'Yes. OpenCV, detection and an introduction to CNNs are included, which also helps with VTU-style and IEEE image processing projects.' },
      { q: 'Does the course include generative AI?', a: 'Yes, at a practical level: using a language model API, retrieving answers from your own documents and understanding where the model can be wrong.' },
    ],
    related: [
      { href: '/blog/machine-learning-projects-for-final-year', label: 'Machine learning projects for final year' },
      { href: '/blog/python-projects-for-final-year', label: 'Python projects for final year' },
      { href: '/blog/final-year-project-ideas-for-aiml', label: 'AIML final year project ideas' },
      { href: '/blog/mini-projects-for-aiml', label: 'Mini projects for AIML students' },
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
