document.addEventListener('DOMContentLoaded', () => {
    const magic8Ball = document.getElementById('magic8Ball');
    const questionInput = document.getElementById('questionInput');
    const answerDisplay = document.getElementById('answer');
    const askButton = document.getElementById('askButton');

    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const navLinks = document.querySelectorAll('.mobile-nav a');

    // Array of possible answers
    const answers = [
        "It is certain.",
        "It is decidedly so.",
        "Without a doubt.",
        "Yes - definitely.",
        "You may rely on it.",
        "As I see it, yes.",
        "Most likely.",
        "Outlook good.",
        "Yes.",
        "Signs point to yes.",
        "Reply hazy, try again.",
        "Ask again later.",
        "Better not tell you now.",
        "Cannot predict now.",
        "Concentrate and ask again.",
        "Don't count on it.",
        "My reply is no.",
        "My sources say no.",
        "Outlook not so good.",
        "Very doubtful."
    ];

    let isShaking = false; // Prevent multiple shakes

    // Function to get a random answer
    function getRandomAnswer() {
        const randomIndex = Math.floor(Math.random() * answers.length);
        return answers[randomIndex];
    }

    // Function to display the answer
    function displayAnswer() {
        if (isShaking) return; // Don't allow new questions if shaking

        const question = questionInput.value.trim();

        if (question === '') {
            alert('Please type a question before consulting the Magic 8-Ball!');
            return;
        }

        // Clear previous answer and reset styling
        answerDisplay.textContent = '8'; // Show '8' initially
        answerDisplay.classList.remove('show');
        answerDisplay.style.fontSize = '4rem'; // Reset to large '8' size

        // Add shake animation class
        magic8Ball.classList.add('shake');
        isShaking = true;

        // After animation, reveal the answer
        setTimeout(() => {
            magic8Ball.classList.remove('shake');
            isShaking = false;

            const randomAnswer = getRandomAnswer();
            answerDisplay.textContent = randomAnswer;
            answerDisplay.style.fontSize = '1.6rem'; // Change to answer font size
            answerDisplay.classList.add('show'); // Trigger answer display animation
            questionInput.value = ''; // Clear the input field
        }, 1000); // Duration of the shake animation
    }

    // Event listener for clicking the 8-ball
    magic8Ball.addEventListener('click', displayAnswer);

    // Event listener for clicking the "Ask!" button
    askButton.addEventListener('click', displayAnswer);

    // Event listener for pressing Enter in the input field
    questionInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            displayAnswer();
        }
    });

    // 2. Mobile Navigation Toggle
    menuToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        menuToggle.classList.toggle('fa-bars');
        menuToggle.classList.toggle('fa-times'); // Changes icon from bars to X
    });

    // Close mobile nav when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                mobileNav.classList.remove('open');
                menuToggle.classList.remove('fa-times');
                menuToggle.classList.add('fa-bars');
            }
        });
    });

    // Initial animation for hero content on page load
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = 1; // Ensure visibility after CSS animation
});