document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Simplified for this version)
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    // Note: In a full version, we'd add logic here to show/hide the menu on mobile.

    // AI Companion Logic
    const chatToggle = document.getElementById('chat-toggle');
    const aiChat = document.getElementById('ai-companion');
    const closeChat = document.getElementById('close-chat');
    const sendBtn = document.getElementById('sendBtn');
    const userInput = document.getElementById('userInput');
    const chatBody = document.getElementById('chatBody');

    chatToggle.addEventListener('click', () => {
        aiChat.classList.add('active');
    });

    closeChat.addEventListener('click', () => {
        aiChat.classList.remove('active');
    });

    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.textContent = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const getBotResponse = (input) => {
        const query = input.toLowerCase();

        // Knowledge Base Keys
        const database = [
            {
                keywords: ['who are you', 'what is codetech', 'about the company', 'mission', 'moto', 'purpose'],
                response: "CodeTech Technologies is a forward-thinking tech collective. Our mission is to empower entrepreneurs by building their business foundations for free. We now focus on Ethical Growth, Future-Proofing, and User-Centricity."
            },
            {
                keywords: ['cost', 'free', 'money', 'payment', 'price', 'charge'],
                response: "Exactly as our mission states: we do NOT charge entrepreneurs for their initial project development. We provide the technical foundation to get your business started without any upfront investment."
            },
            {
                keywords: ['project', 'portfolio', 'work', 'done', 'e-commerce', 'examples', 'six', '6'],
                response: "We have 6 core projects: Zenith Storefront, Neon Market, EcoSphere, Nexus CRM, Nova Wallet, and StreamLine (Global Logistics). Which one specifically interests you?"
            },
            {
                keywords: ['zenith'],
                response: "Zenith Storefront is our premier e-commerce project featuring a high-end aesthetic and a revolutionary integrated AI shopping assistant."
            },
            {
                keywords: ['neon'],
                response: "Neon Market focuses on the streetwear niche, handling high-traffic 'drops' with real-time notifications and lightning-fast checkout."
            },
            {
                keywords: ['ecosphere'],
                response: "EcoSphere is built for the green economy, integrating carbon-neutral fulfillment APIs to minimize digital footprints."
            },
            {
                keywords: ['nexus'],
                response: "Nexus CRM is a specialized tool we built to help new entrepreneurs manage their customer relationships and scale efficiently."
            },
            {
                keywords: ['nova wallet', 'wallet'],
                response: "Nova Wallet is our solution for digital asset management, allowing businesses to accept modern payment methods securely."
            },
            {
                keywords: ['streamline', 'logistics'],
                response: "StreamLine is our newest project—a global logistics and tracking dashboard designed for high-volume vendors to manage their supply chain."
            },
            {
                keywords: ['team', 'member', 'architect', 'alex', 'sarah', 'marcus', 'elena', 'julian', 'leo', 'aria', 'victor'],
                response: "Our elite team now features 8 specialists: Alex (CEO), Sarah (Lead Architect), Marcus (Creative), Elena (Growth), Julian (Security), Leo (Backend), Aria (Design), and Victor (Ops)."
            },
            {
                keywords: ['julian', 'security'],
                response: "Julian Reed is our Security Expert. He ensures that every project we build is protected with the latest enterprise-grade security protocols."
            },
            {
                keywords: ['leo', 'backend'],
                response: "Leo Carter is our Backend Guru, specializing in high-performance server architectures that can handle massive user traffic."
            },
            {
                keywords: ['aria', 'design', 'ui', 'ux'],
                response: "Aria Sterling is our lead UI/UX Designer. She creates the 'amazing' visual experiences that make our websites stand out in the New World."
            },
            {
                keywords: ['victor', 'ops', 'director'],
                response: "Victor Hale is our Ops Director, overseeing the entire project lifecycle to ensure seamless delivery for our entrepreneurs."
            },
            {
                keywords: ['ethical', 'growth', 'partnership'],
                response: "Ethical Growth means we prioritize long-term partnerships over short-term gains, growing alongside your business success."
            },
            {
                keywords: ['future', 'proof', 'modular'],
                response: "Future-Proofing involves building with modular technology that can evolve and scale as your business expands globally."
            },
            {
                keywords: ['user', 'centric', 'customer'],
                response: "User-Centricity ensures every line of code is written with the ultimate end-user experience and customer journey in mind."
            },
            {
                keywords: ['contact', 'mail', 'message', 'reach', 'email', 'hello', 'talk'],
                response: "You can reach out to us right here! Scroll down to the 'Launch Your Business' section and send us a message through the contact form."
            },
            {
                keywords: ['service', 'ecosystem', 'do you do', 'offer'],
                response: "Our ecosystem covers E-commerce Forge, AI Integration, Brand Identity, and Cyber Shield security. We offer a full suite of services for digital dominance."
            }
        ];

        // Find the best match
        for (const item of database) {
            if (item.keywords.some(key => query.includes(key))) {
                return item.response;
            }
        }

        // Default response for unrecognized queries
        return "I'm Nova, specialized in CodeTech Technologies. I can tell you about our free entrepreneurship mission, our team (Alex, Sarah), our e-commerce projects like Zenith and Neon, or our services like the E-commerce Forge. Could you rephrase your question to focus on those?";
    };

    const handleSend = () => {
        const text = userInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        userInput.value = '';

        setTimeout(() => {
            const response = getBotResponse(text);
            addMessage(response, 'bot');
        }, 500);
    };

    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // Contact Form Mocking
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;

        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Your message has been sent to CodeTech Technologies! Our team will review your project soon.');
            btn.textContent = originalText;
            btn.disabled = false;
            contactForm.reset();
        }, 1500);
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
