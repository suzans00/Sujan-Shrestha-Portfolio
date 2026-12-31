/** Everything the site says lives in this file. Edit it here and the pages follow. */

export interface Project {
  id: string;
  name: string;
  title: string;
  category: string;
  description: string;
  status: string;
  technologies: string[];
  features: string[];
  /** Shown separately, so nobody mistakes these for finished work. */
  notBuiltYet: string[];
  how: { title: string; text: string }[];
  /** File names in src/assets/projects, without the extension. The first is the thumbnail. */
  images: { file: string; alt: string }[];
  /** A real public link, or null. With null the site says there is no public repository yet. */
  repo: string | null;
  playable?: boolean;
}

export const profile = {
  name: 'Sujan Shrestha',
  logo: 'SUJAN',
  title: 'Computer Engineering Student | Aspiring Software Engineer',
  tagline: 'Building Intelligent Experiences Through Code.',
  intro: 'Computer Engineering student passionate about Software Development, Artificial Intelligence, Computer Vision, and innovative technologies.',
  location: 'Nepal',
  email: 'suzannewar049@gmail.com',
  phone: '+977 9869215168',
  cv: 'Sujan-Shrestha-CV.pdf', // file inside /public
  focus: ['Software development', 'Computer vision', 'Full-stack web'],
};

/** Add LinkedIn here when you have the address: { name: 'LinkedIn', handle: 'your-name', url: 'https://...' } */
export const socials = [
  { name: 'GitHub', handle: 'suzans00', url: 'https://github.com/suzans00' },
  { name: 'Facebook', handle: 'suzan.shrestha.45479', url: 'https://www.facebook.com/suzan.shrestha.45479' },
    { name: 'Instagram', handle: 'suzzanshresthaa', url: 'https://www.instagram.com/suzzanshresthaa/' },
];

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'services', label: 'Services' },
  { id: 'cv', label: 'CV' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  panelHeading: 'Turning ideas into practical applications',
  panelText: 'I study Computer Engineering in Nepal and build software that sees, counts and connects.',
  introduction:
    'I am a Computer Engineering student and aspiring Software Engineer passionate about building innovative digital experiences and intelligent software solutions. My interests include Artificial Intelligence, Computer Vision, Full-Stack Development, Blockchain Technology, and emerging technologies. I enjoy transforming ideas into practical applications through creativity, continuous learning, and problem-solving.',
  parts: [
    { title: 'Education', text: 'B.E. Computer Engineering at Himalaya College of Engineering, Tribhuvan University, Nepal. Expected graduation in 2027.' },
    { title: 'How I work', text: 'I learn by building. I pick a real problem, make something that runs, then improve it through testing and small, steady changes.' },
    { title: 'Where I am heading', text: 'I want to become a skilled and innovative software engineer who develops intelligent, efficient and impactful technology solutions.' },
  ],
  interests: ['Artificial Intelligence', 'Computer Vision', 'Full-Stack Development', 'Blockchain Technology', 'Computer Networks', 'Software Engineering'],
};

/** `where` names the project or course a skill comes from. Leave it out when there is nothing to point to. */
export const skills: { name: string; items: { name: string; icon: string; where?: string }[] }[] = [
  { name: 'Programming', items: [
    { name: 'Python', icon: 'python', where: 'EDUwatch, Shrestha Mens Accessories' },
    { name: 'JavaScript', icon: 'javascript', where: 'EDUwatch, UNIVOTE' },
    { name: 'C', icon: 'c' },
    { name: 'C++', icon: 'cplusplus', where: 'Car Game' },
    { name: 'Java', icon: 'java' },
  ] },
  { name: 'Frontend', items: [
    { name: 'HTML', icon: 'html5', where: 'EDUwatch, UNIVOTE, Shrestha Mens Accessories' },
    { name: 'CSS', icon: 'css', where: 'EDUwatch, UNIVOTE, Shrestha Mens Accessories' },
    { name: 'Bootstrap', icon: 'bootstrap', where: 'Shrestha Mens Accessories' },
    { name: 'React.js', icon: 'react', where: 'EDUwatch' },
  ] },
  { name: 'Backend & Database', items: [
    { name: 'Node.js', icon: 'node', where: 'UNIVOTE' },
    { name: 'MySQL', icon: 'mysql', where: 'EDUwatch, UNIVOTE' },
    { name: 'SQL', icon: 'database', where: 'EDUwatch, UNIVOTE' },
  ] },
  { name: 'AI & Computer Vision', items: [
    { name: 'OpenCV', icon: 'opencv', where: 'EDUwatch' },
    { name: 'MediaPipe', icon: 'mediapipe', where: 'EDUwatch' },
    { name: 'YOLO', icon: 'yolo', where: 'EDUwatch' },
    { name: 'InsightFace', icon: 'face' },
  ] },
  { name: 'Tools', items: [
    { name: 'Git', icon: 'git', where: 'All projects' },
    { name: 'GitHub', icon: 'github', where: 'All projects' },
    { name: 'VS Code', icon: 'editor' },
    { name: 'Docker', icon: 'docker', where: 'EDUwatch' },
    { name: 'MySQL Workbench', icon: 'table' },
    { name: 'XAMPP', icon: 'xampp', where: 'EDUwatch, UNIVOTE' },
  ] },
  { name: 'Other Knowledge', items: [
    { name: 'Blockchain Technology', icon: 'blocks', where: 'UNIVOTE' },
    { name: 'Computer Networks', icon: 'network', where: 'Cisco CCNA, in progress' },
    { name: 'IPv4 and IPv6', icon: 'globe', where: 'APNIC Academy' },
    { name: 'Prompt Engineering', icon: 'prompt', where: 'NAVT' },
  ] },
];

export const projects: Project[] = [
  {
    id: 'suzaris',
    name: 'SUZARIS',
    title: 'An AI Voice Assistant That Runs Your Windows Computer',
    category: 'AI and desktop',
    description: 'A desktop assistant you talk to. Say "Hey SUZARIS" and it opens apps, finds files, sets reminders and answers questions out loud.',
    status: 'Working, runs locally on Windows',
    technologies: ['Python', 'FastAPI', 'WebSockets', 'React.js', 'TypeScript', 'Three.js', 'Electron', 'Whisper', 'SQLite', 'Gemini and Claude APIs'],
    features: [
      'Wakes up when you say "Hey SUZARIS"',
      'Speech recognition and voice on the computer itself',
      'Opens apps, websites, files and folders',
      'File search by name, type, date or words inside',
      'Notes, reminders, weather and a system monitor',
      'Asks before it deletes files or runs programs',
    ],
    notBuiltYet: ['Signed installer', 'macOS and Linux versions'],
    how: [
      { title: 'A wake phrase without a wake model', text: 'No ready-made model knows the name SUZARIS, so Whisper transcribes short phrases on the computer and sound-alike spellings are matched.' },
      { title: 'The AI only picks tools', text: 'The model chooses from a fixed list of actions. It can never run a command it wrote itself.' },
      { title: 'Approval in code', text: 'Every action passes one gate that checks it, asks when it is risky and records what really happened.' },
      { title: 'You can interrupt it', text: 'Talking over a reply lowers the voice at once. If it was only an echo, the reply carries on.' },
    ],
    images: [
      { file: 'suzaris-1', alt: 'SUZARIS answering a question aloud in its dark theme' },
      { file: 'suzaris-2', alt: 'SUZARIS home screen: Your Computer. Your Voice.' },
      { file: 'suzaris-3', alt: 'SUZARIS listening, with cyan rings around the core' },
    ],
    repo: 'https://github.com/suzans00/SUZARIS-AI-Desktop-Voice-Assistant',
  },
  {
    id: 'eduwatch',
    name: 'EDUwatch',
    title: 'Real-Time Virtual Student Monitoring and Attendance System Using Computer Vision',
    category: 'AI and computer vision',
    description: 'An intelligent virtual classroom monitoring platform that uses computer vision to monitor student attendance and engagement during online classes.',
    status: 'Version 7.0, runs locally or on a server',
    technologies: ['Python', 'Flask', 'React.js', 'OpenCV', 'MediaPipe', 'YOLOv8', 'MySQL', 'WebRTC'],
    features: [
      'Real-time monitoring in live online classes',
      'Face recognition that verifies attendance',
      'Present, Absent, Distracted and Sleeping status',
      'Camera permissions: students ask, the teacher approves or revokes',
      'Webcam monitoring, plus one camera for a whole classroom',
      'React meeting app with a monitoring view for instructors',
      'Attendance and attention reports as CSV and PDF',
    ],
    notBuiltYet: ['IP camera streams', 'InsightFace recognition (YuNet and SFace do this job today)'],
    how: [
      { title: 'A decision every 3 seconds', text: 'Eye closure, yawning, head pose and gaze are read from a face mesh, and a new problem state must last 6 seconds before it is shown.' },
      { title: 'Calibrated per student', text: 'Eye closure is compared with that student’s own open-eye level, not one fixed number for everyone.' },
      { title: 'Phones and books', text: 'YOLOv8 spots phones, books, laptops and people, with a separate threshold for phones because they are small.' },
      { title: 'Fair attendance', text: 'Only verified time counts as present. Approved camera-off, camera trouble and lost connections are measured separately.' },
      { title: 'Video that gets through', text: 'Browsers connect directly with WebRTC. When a network blocks that, EDUwatch relays the video itself.' },
    ],
    images: [
      { file: 'eduwatch-1', alt: 'EDUwatch landing page: Teach live from anywhere. Know who is really there.' },
      { file: 'eduwatch-2', alt: 'EDUwatch explaining its monitoring steps and four student states' },
    ],
    repo: 'https://github.com/suzans00/eduwatch',
  },
  {
    id: 'univote',
    name: 'UNIVOTE',
    title: 'A Blockchain-Powered Voting System for Universities',
    category: 'Blockchain and web',
    description: 'A university-focused digital voting platform designed to make student elections more transparent, secure, and accessible through blockchain technology.',
    status: 'Working local demo on a test blockchain',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Solidity', 'Hardhat', 'Web3.js', 'Node.js', 'Express', 'MySQL'],
    features: [
      'Separate logins for voters, candidates and the admin',
      'Candidate management by the admin',
      'Manifestos that candidates write and voters read',
      'One vote per wallet in each round, enforced by a smart contract',
      'Vote counts read from the blockchain',
      'Voting rounds that open, close and reset',
    ],
    notBuiltYet: ['Instructor accounts', 'Password hashing and a server-side admin login', 'Deployment to a public blockchain'],
    how: [
      { title: 'The contract counts', text: 'A Solidity contract stores candidates and votes, and rejects a second vote from the same wallet in a round.' },
      { title: 'The database knows people', text: 'An Express server with MySQL handles logins, profiles and manifestos.' },
      { title: 'Voting with MetaMask', text: 'Voters connect a wallet and confirm the transaction themselves.' },
      { title: 'Honest limits', text: 'It is a learning project for local demos, not for a real election.' },
    ],
    images: [
      { file: 'univote-1', alt: 'UNIVOTE home page with Voter, Admin and Candidate entrances' },
      { file: 'univote-2', alt: 'UNIVOTE voter login' },
    ],
    repo: 'https://github.com/suzans00/univote',
  },
  {
    id: 'shrestha-mens-accessories',
    name: 'Shrestha Mens Accessories',
    title: 'An Online Store for Men’s Clothing and Accessories',
    category: 'E-commerce',
    description: 'A Django store where customers browse by category, fill a cart and place cash-on-delivery orders, while staff manage products and orders from an admin panel.',
    status: 'Working, runs locally',
    technologies: ['Python', 'Django', 'SQLite', 'Bootstrap', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Categories, search and paged product listings',
      'Size and colour options on product pages',
      'Cart with quantities and 13% tax',
      'Checkout with cash on delivery',
      'Customer accounts and order history',
      'Admin panel for products, stock and orders',
    ],
    notBuiltYet: ['Online payment', 'Password reset', 'Size and price filters', 'Real customer reviews'],
    how: [
      { title: 'All or nothing orders', text: 'Saving the order, reducing stock and emptying the cart happen as one step. If any item has run out, nothing changes.' },
      { title: 'Orders that stay correct', text: 'Each order keeps its own copy of the product name, options and price, so later edits do not change old orders.' },
      { title: 'Variations per product', text: 'Sizes and colours belong to each product, and the cart keeps the ones the customer picked.' },
      { title: 'Order status', text: 'Staff move an order from new to confirmed, shipped and delivered in the admin panel.' },
    ],
    images: [
      { file: 'shrestha-1', alt: 'Shrestha Mens Accessories store page with categories and product cards' },
      { file: 'shrestha-2', alt: 'Checkout page with delivery details and an order summary' },
      { file: 'shrestha-3', alt: 'Order confirmation with products, tax and grand total' },
    ],
    repo: 'https://github.com/suzans00/shrestha-mens-accessories',
  },
  {
    id: 'car-game',
    name: 'Car Game',
    title: 'A Two-Player Driving Game Made with Computer Graphics',
    category: 'Computer graphics',
    description: 'An academic computer graphics project: two drivers share one keyboard and dodge the same blocks. Play a browser version in the details.',
    status: 'Finished',
    technologies: ['C++', 'graphics.h (WinBGIm)', 'Dev-C++'],
    features: ['Two players on one keyboard', 'Cars, lanes and blocks drawn from basic shapes', 'Crash detection by reading pixel colours', 'Playable here in the browser'],
    notBuiltYet: [],
    how: [
      { title: 'Drawn from primitives', text: 'Everything is a line, circle, rectangle or flood fill. There are no image files.' },
      { title: 'Collision by colour', text: 'The game reads the pixels at the car’s corners. Blue means it has hit a block.' },
    ],
    images: [
      { file: 'car-game-cover', alt: 'Two cars in their lanes with blue blocks ahead, from the browser version' },
      { file: 'car-game-1', alt: 'Car, truck and mountains drawn with graphics.h' },
      { file: 'car-game-2', alt: 'Original game over screen' },
    ],
    repo: 'https://github.com/suzans00/car-game',
    playable: true,
  },
    {
    id: 'midnight-avenue',
    name: 'Midnight Avenue',
    title: 'A 3D Night Driving Game for the Browser',
    category: '3D web game',
    description: 'An endless driving game on a rainy neon avenue. Weave through traffic, pass close to cars for bonus points and use boost. Play it in the details.',
    status: 'Working, plays in the browser',
    technologies: ['JavaScript', 'Three.js', 'WebGL', 'GLSL', 'Web Audio', 'HTML', 'CSS'],
    features: ['Wet road that reflects signs, lamps and cars', 'Traffic and levels that get faster', 'Near-miss bonuses that charge the boost', 'Keyboard and touch controls'],
    notBuiltYet: [],
    how: [
      { title: 'A city that recycles', text: 'Eight street blocks move past the car and return at the far end, so the avenue never stops.' },
      { title: 'Built with AI assistance', text: 'I made this game with Claude, inspired by a TikTok by @dimitrii_swan.' },
    ],
    images: [
      { file: 'midnight-avenue-1', alt: 'Orange sports car on a wet neon street at night' },
      { file: 'midnight-avenue-2', alt: 'The same street in a tall phone view' },
    ],
    repo: 'https://github.com/suzans00/Midnight-Avenue-driving-game',
  },
];

/** Panels of the sideways journey. `ghost` is the giant word that drifts behind each one. */
export const journey = [
  { tab: 'Degree', when: 'Now, until 2027', title: 'Computer Engineering', place: 'Himalaya College of Engineering, Tribhuvan University', text: 'Bachelor of Engineering in Computer Engineering. Expected graduation in 2027.', ghost: 'Engineering' },
  { tab: 'APNIC', when: 'May to June 2026', title: 'Internet Foundations', place: 'APNIC Academy', text: 'Four courses: IPv6 Fundamentals, IPv6 Address Planning, Internet Resource Management and Policy Development Process.', ghost: 'IPv6' },
  { tab: 'NAVT', when: 'November 2026', title: 'Prompt Engineering', place: 'National Academy of Vocational Training', text: 'Mastering AI with Effective Prompt Engineering, an online training course.', ghost: 'Prompt' },
  { tab: 'Cisco', when: 'In progress', title: 'CCNA', place: 'Cisco', text: 'Working through networking fundamentals on the way to the CCNA certification.', ghost: 'Network' },
];

/** `image` is a file name in src/assets/certificates. */
export const certificates: { name: string; issuer: string; date: string; image?: string }[] = [
  { name: 'Prompt Engineering', issuer: 'NAVT', date: '17 November 2026', image: 'navt-prompt-engineering' },
  { name: 'IPv6 Fundamentals', issuer: 'APNIC Academy', date: '24 June 2026', image: 'apnic-ipv6-fundamentals' },
  { name: 'IPv6 Address Planning', issuer: 'APNIC Academy', date: '24 June 2026', image: 'apnic-ipv6-address-planning' },
  { name: 'Policy Development', issuer: 'APNIC Academy', date: '26 May 2026', image: 'apnic-policy-development-process' },
  { name: 'Resource Management', issuer: 'APNIC Academy', date: '24 May 2026', image: 'apnic-internet-resource-management' },
  { name: 'CCNA', issuer: 'Cisco', date: 'In progress' },
];

export const services: { title: string; text: string; tools: string; project?: string }[] = [
  { title: 'Frontend Web Development', text: 'Interfaces that are clear to read, quick to use and pleasant to move through.', tools: 'HTML, CSS, JavaScript, React.js', project: 'eduwatch' },
  { title: 'Full-Stack Web Development', text: 'Web apps from page to server to database, with accounts, forms and stored data.', tools: 'Python, Node.js, MySQL', project: 'shrestha-mens-accessories' },
  { title: 'Responsive Website Development', text: 'Layouts that hold together from a small phone to a wide monitor.', tools: 'CSS, Bootstrap, React.js' },
  { title: 'AI and Computer Vision Solutions', text: 'Camera features such as face recognition, attention states and object detection.', tools: 'OpenCV, MediaPipe, YOLO', project: 'eduwatch' },
  { title: 'Database Integration', text: 'Tables, relations and queries planned around the app that uses them.', tools: 'MySQL, SQL', project: 'univote' },
  { title: 'Blockchain-Based Application Development', text: 'Web apps that read from and write to smart contracts.', tools: 'Solidity, Web3.js', project: 'univote' },
  { title: 'AI Automation', text: 'Existing AI models wired into an app, so routine steps such as taking attendance run on their own.', tools: 'Python, computer vision models', project: 'eduwatch' },
];

export const contact = {
  heading: 'Have an idea, project or opportunity?',
  text: 'Tell me about it. I would love to connect and see what we can build.',
};
