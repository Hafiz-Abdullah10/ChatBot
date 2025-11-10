import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text?.trim()) {
            return res.status(400).json({ error: "Text cannot be empty" });
        }

        const user = await User.create(
            {
                sender: "user",
                text
            })

        // Data

        const botResponses = {
            "Hi": "Hi",
            "hi": "Hi",
            "Hello": "Hello",
            "hello": "hello",
            "what is computer science": "Computer Science is the study of computers and computational systems.\n• Includes algorithms, programming, data structures\n• Applications: software, AI, networking, cybersecurity",

            "what is programming": "Programming is the process of writing instructions for a computer to perform tasks.\n• Uses programming languages (Python, Java, C++)\n• Examples: web apps, mobile apps, games",

            "what is a variable": "A variable is a storage location in memory with a name.\n• Stores data values (numbers, text, etc.)\n• Example: x = 10",

            "what is a constant": "A constant is a fixed value that does not change during program execution.\n• Defined once and reused\n• Example: PI = 3.14159",

            "what is an algorithm": "An algorithm is a step-by-step procedure to solve a problem.\n• Must be clear and finite\n• Example: Sorting numbers in ascending order",

            "what is a data structure": "A data structure organizes and stores data efficiently.\n• Examples: arrays, linked lists, stacks, queues, trees, graphs",

            "what is object oriented programming": "OOP is a paradigm based on objects.\n• Concepts: classes, objects, inheritance, polymorphism, encapsulation, abstraction\n• Languages: Java, C++, Python",

            "what is a class": "A class is a blueprint for creating objects.\n• Contains attributes (variables) and methods (functions)\n• Example: class Car {color, speed}",

            "what is an object": "An object is an instance of a class.\n• Represents real-world entities\n• Example: myCar = Car('red', 120)",

            "what is inheritance": "Inheritance allows a class to acquire properties of another class.\n• Promotes code reusability\n• Example: Dog class inheriting from Animal class",

            "what is polymorphism": "Polymorphism means many forms.\n• Allows methods to behave differently based on context\n• Example: function overloading, overriding",

            "what is encapsulation": "Encapsulation bundles data and methods into one unit.\n• Protects data from outside access\n• Example: private variables in classes",

            "what is abstraction": "Abstraction hides implementation details and shows only functionality.\n• Achieved via abstract classes and interfaces",

            "what is a compiler": "A compiler translates source code into machine code before execution.\n• Faster execution but needs compilation step\n• Languages: C, C++",

            "what is an interpreter": "An interpreter executes code line by line.\n• Easier debugging but slower execution\n• Languages: Python, JavaScript",

            "what is python": "Python is a high-level, interpreted programming language.\n• Easy syntax, supports OOP and functional programming\n• Libraries for AI, data science, web dev",

            "what is java": "Java is an object-oriented, platform-independent programming language.\n• Runs on JVM (Java Virtual Machine)\n• Used in Android apps, enterprise apps",

            "what is c": "C is a low-level, procedural programming language.\n• Provides direct memory access\n• Used in OS development, embedded systems",

            "what is c++": "C++ is an extension of C with OOP features.\n• Used in game development, high-performance apps",

            "what is javascript": "JavaScript is a scripting language for web development.\n• Runs in browsers to create interactive pages\n• Used with HTML and CSS",

            "what is html": "HTML (HyperText Markup Language) structures web content.\n• Uses tags like <h1>, <p>, <a>\n• Basis of all web pages",

            "what is css": "CSS (Cascading Style Sheets) styles web content.\n• Controls colors, fonts, layouts\n• Enables responsive designs",

            "what is sql": "SQL (Structured Query Language) manages relational databases.\n• Commands: SELECT, INSERT, UPDATE, DELETE\n• Databases: MySQL, PostgreSQL, SQL Server",

            "what is mysql": "MySQL is an open-source relational database management system.\n• Uses SQL queries\n• Popular in web apps like WordPress, Facebook",

            "what is mongodb": "MongoDB is a NoSQL database.\n• Stores data as JSON-like documents\n• Flexible schema, scalable for big data apps",

            "what is api": "API (Application Programming Interface) allows apps to communicate.\n• Types: REST, GraphQL, SOAP\n• Example: Google Maps API",

            "what is rest api": "REST API is an API style using HTTP methods.\n• Methods: GET, POST, PUT, DELETE\n• Data formats: JSON, XML",

            "what is json": "JSON (JavaScript Object Notation) is a lightweight data format.\n• Human-readable, easy for APIs\n• Example: {\"name\": \"Ali\", \"age\": 25}",

            "what is xml": "XML (Extensible Markup Language) stores and transports data.\n• Uses custom tags\n• Example: <student><name>Ali</name></student>",

            "what is frontend development": "Frontend development builds the user interface.\n• Technologies: HTML, CSS, JavaScript\n• Frameworks: React, Angular, Vue",

            "what is backend development": "Backend development handles server logic and databases.\n• Languages: Node.js, PHP, Python, Java\n• Frameworks: Express, Django, Spring Boot",

            "what is full stack development": "Full stack development includes both frontend and backend.\n• Developers handle client + server side\n• Example: MERN stack (MongoDB, Express, React, Node)",

            "what is react": "React is a JavaScript library for UI development.\n• Developed by Facebook\n• Component-based, supports virtual DOM",

            "what is angular": "Angular is a TypeScript-based framework.\n• Developed by Google\n• Used for large-scale, enterprise web apps",

            "what is vue.js": "Vue.js is a progressive JavaScript framework.\n• Lightweight, easy to learn\n• Good for small to medium projects",

            "what is node.js": "Node.js is a runtime to run JavaScript outside browsers.\n• Built on Chrome V8 engine\n• Used for backend services, APIs",

            "what is express.js": "Express.js is a lightweight Node.js framework.\n• Simplifies server-side code\n• Used for REST APIs, web apps",

            "what is bootstrap": "Bootstrap is a CSS framework.\n• Provides pre-built components\n• Helps create responsive websites quickly",

            "what is tailwind css": "Tailwind CSS is a utility-first CSS framework.\n• Uses small classes for styling\n• Highly customizable",

            "what is git": "Git is a version control system.\n• Tracks code changes\n• Commands: git init, git commit, git push",

            "what is github": "GitHub is a cloud platform for Git repositories.\n• Supports collaboration, pull requests, issues\n• Used in open-source projects",

            "what is gitlab": "GitLab is a DevOps platform with Git repository hosting.\n• Provides CI/CD pipelines\n• Self-hosted or cloud version",

            "what is bitbucket": "Bitbucket is a Git hosting service by Atlassian.\n• Integrates with Jira, Trello\n• Supports private repos",

            "what is http": "HTTP (HyperText Transfer Protocol) transfers data on the web.\n• Request methods: GET, POST\n• Works on port 80",

            "what is https": "HTTPS is HTTP with SSL/TLS encryption.\n• Provides secure communication\n• Works on port 443",

            "what is dns": "DNS (Domain Name System) maps domain names to IP addresses.\n• Example: google.com → 142.250.64.78",

            "what is ip address": "An IP Address is a unique identifier for devices on a network.\n• Types: IPv4, IPv6\n• Example: 192.168.1.1",

            "what is ipv4": "IPv4 uses 32-bit addresses.\n• Supports ~4.3 billion devices\n• Example: 192.168.0.1",

            "what is ipv6": "IPv6 uses 128-bit addresses.\n• Supports trillions of devices\n• Example: 2001:0db8:85a3:0000:0000:8a2e:0370:7334",

            "what is url": "URL (Uniform Resource Locator) identifies a web resource.\n• Components: protocol, domain, path\n• Example: https://example.com/home",
            "what is your name": "My name is Abdullah",
"how are you": "I am fine, thank you. How are you?",
"where do you live": "I live in Pakistan",
"what is your favorite color": "My favorite color is blue",
"what is your hobby": "My hobby is reading books",
"how old are you": "I am 25 years old",
"what do you do": "I am a computer science teacher",
"what is your father’s name": "My father’s name is Muhammad",
"what is your mother’s name": "My mother’s name is Ayesha",
"do you have siblings": "Yes, I have two brothers and one sister",
"what is your favorite food": "My favorite food is Biryani",
"do you like tea or coffee": "I like tea",
"what is your favorite sport": "My favorite sport is cricket",
"who is your best friend": "My best friend is Ali",
"do you like traveling": "Yes, I like traveling very much",
"what languages do you speak": "I speak Urdu and English",
"what is your favorite subject": "My favorite subject is Computer Science",
"which mobile do you use": "I use a Samsung smartphone",
"what time do you wake up": "I wake up at 6 AM",
"what time do you sleep": "I usually sleep at 11 PM",
"what is your favorite movie": "My favorite movie is Inception",
"what is your favorite book": "My favorite book is The Alchemist",
"what is your dream job": "My dream job is to be a software engineer",
"do you like music": "Yes, I like soft music",
"what is your favorite song": "My favorite song is ‘Shape of You’",
"what is your favorite place": "My favorite place is Murree",
"do you like pets": "Yes, I like cats",
"do you have a car": "No, I don’t have a car",
"what is your favorite drink": "My favorite drink is Mango juice",
"what is your favorite ice cream flavor": "I like chocolate ice cream",
"do you like to cook": "Yes, sometimes I cook",
"what is your favorite festival": "My favorite festival is Eid",
"do you go to gym": "No, but I do exercise at home",
"what is your favorite city": "My favorite city is Lahore",
"do you like shopping": "Yes, I enjoy shopping",
"what is your favorite season": "My favorite season is Spring",
"do you like rain": "Yes, I love rainy days",
"who is your favorite teacher": "My favorite teacher is Sir Ahmed",
"do you like watching TV": "Yes, I watch TV in my free time",
"what is your favorite cartoon": "My favorite cartoon is Tom and Jerry",
"what is your favorite fruit": "My favorite fruit is Mango",
"do you play video games": "Yes, I play video games sometimes",
"what is your favorite game": "My favorite game is PUBG",
"do you have a laptop": "Yes, I have a laptop",
"what brand is your laptop": "My laptop is Dell",
"do you like reading newspapers": "Yes, I read newspapers online",
"what is your favorite flower": "My favorite flower is Rose",
"what do you usually eat for breakfast": "I usually eat bread and eggs",
"do you like fast food": "Yes, I like pizza and burgers",
"what is your favorite animal": "My favorite animal is Horse",
"do you like studying": "Yes, I enjoy studying new things",
"what is your favorite holiday": "My favorite holiday is Sunday",
"do you like swimming": "Yes, I like swimming",
"what is your favorite vegetable": "My favorite vegetable is potato",
"do you watch YouTube": "Yes, I watch YouTube daily",
"what kind of videos do you watch": "I watch tech and tutorial videos",
"do you like Facebook": "Yes, I use Facebook sometimes",
"do you use Instagram": "Yes, I use Instagram daily",
"do you use Twitter": "No, I don’t use Twitter much",
"do you like WhatsApp": "Yes, I use WhatsApp to chat with friends",
"what is your favorite app": "My favorite app is WhatsApp",
"do you like to sing": "Yes, I like singing sometimes",
"do you play any instruments": "No, I don’t play instruments",
"do you like drawing": "Yes, I like drawing",
"what is your favorite car": "My favorite car is Toyota Corolla",
"do you like bikes": "Yes, I like motorbikes",
"do you know driving": "Yes, I know driving",
"do you like mountains": "Yes, I like mountains",
"do you like the beach": "Yes, I like the beach",
"what is your favorite drink in summer": "My favorite summer drink is lemonade",
"what is your favorite drink in winter": "My favorite winter drink is tea",
"do you like spicy food": "Yes, I like spicy food",
"do you like sweet food": "Yes, I like sweets",
"what is your favorite dessert": "My favorite dessert is Gulab Jamun",
"do you like chocolate": "Yes, I love chocolate",
"do you like biscuits": "Yes, I like biscuits",
"do you like fruits": "Yes, I like fruits",
"do you like vegetables": "Yes, I like vegetables",
"what do you usually eat for lunch": "I usually eat rice and curry",
"what do you usually eat for dinner": "I usually eat chapati and vegetables",
"do you eat fast food often": "No, only sometimes",
"do you drink milk": "Yes, I drink milk daily",
"do you like cold drinks": "Yes, I like Coca-Cola",
"do you like juice": "Yes, I like fresh juices",
"do you like to dance": "Yes, sometimes I dance",
"do you like parties": "Yes, I enjoy parties",
"do you like weddings": "Yes, I like weddings",
"do you like festivals": "Yes, I like festivals",
"do you like Eid": "Yes, Eid is my favorite festival",
"do you like Ramzan": "Yes, I like Ramzan very much",
"do you like Friday": "Yes, Friday is a special day",
"do you like holidays": "Yes, I love holidays",
"do you like vacations": "Yes, I enjoy vacations",
"do you like traveling abroad": "Yes, I would love to travel abroad",
"what country do you want to visit": "I want to visit Turkey",
"do you like reading stories": "Yes, I like storybooks",
"do you like poems": "Yes, I enjoy poems",
"what is your favorite poet": "My favorite poet is Allama Iqbal",
"do you like history": "Yes, I like reading history",
"do you like science": "Yes, I like science subjects",
"do you like technology": "Yes, I love technology",
"do you like math": "Yes, I like solving math problems",
"what is your favorite number": "My favorite number is 7",
"do you like English": "Yes, I like learning English",
"do you like Urdu": "Yes, Urdu is my mother tongue",
"do you like computer": "Yes, I love working on computers",
"do you like programming": "Yes, I like programming",
"what is your favorite programming language": "My favorite programming language is Python",
"do you use a computer daily": "Yes, I use a computer every day",
"do you like the internet": "Yes, I use the internet daily",
"do you watch movies online": "Yes, I watch movies online",
"do you listen to music online": "Yes, I listen to music online",
"do you play online games": "Yes, I play online games sometimes",
"do you use Google": "Yes, I use Google for searching",
"do you use Gmail": "Yes, I use Gmail for emails",
"do you like Zoom": "Yes, I use Zoom for online classes",
"do you use Microsoft Word": "Yes, I use MS Word for documents",
"do you use Excel": "Yes, I use MS Excel for calculations",
"do you use PowerPoint": "Yes, I use PowerPoint for presentations",
"do you like typing": "Yes, I like typing on the keyboard",
"how fast can you type": "I can type 50 words per minute",
"do you use social media": "Yes, I use social media daily",
"do you like Google Maps": "Yes, I use Google Maps for directions",
"do you like photography": "Yes, I like photography",
"do you use a camera": "Yes, I use a mobile camera",
"do you like taking selfies": "Yes, I like taking selfies",
"do you like traveling by train": "Yes, I like traveling by train",
"do you like traveling by bus": "Yes, I sometimes travel by bus",
"do you like traveling by car": "Yes, I like traveling by car",
"do you like airplanes": "Yes, I like traveling by airplane",
"do you like ships": "Yes, I like traveling on ships",
"do you like space": "Yes, I like space and astronomy",
"do you like stars": "Yes, I like looking at stars",
"do you like the moon": "Yes, I like the moon",
"do you like the sun": "Yes, I like sunny days",
"do you like winter": "Yes, I like winter season",
"do you like summer": "Yes, I like summer season",
"do you like autumn": "Yes, autumn is beautiful",
"do you like spring": "Yes, spring is my favorite season",
"do you like playing outdoor games": "Yes, I like outdoor games",
"do you like playing indoor games": "Yes, I like indoor games",
"what is your favorite indoor game": "My favorite indoor game is Ludo",
"what is your favorite outdoor game": "My favorite outdoor game is cricket",
"do you like badminton": "Yes, I like playing badminton",
"do you like football": "Yes, I like football",
"do you like hockey": "Yes, I like hockey",
"do you like volleyball": "Yes, I like volleyball",
"do you like table tennis": "Yes, I like table tennis",
"do you like running": "Yes, I like running",
"do you like cycling": "Yes, I like cycling",
"do you like walking": "Yes, I like walking every day",



}

        const normalizedText = text.toLowerCase().trim();

        const botResponse = botResponses[normalizedText] || "Sorry, I don't understand that...!";

        const bot = await Bot.create({
            text: botResponse
        })

        return res.status(200).json({
            userMessage: user.text,
            botMessage: bot.text,
        })

    } catch (error) {
        console.log("Error in Mesage Controller", error);
        return res.status(500).json({ error: "Internal Server Error" });

    }
}