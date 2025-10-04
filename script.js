

// Prompts array for diary entries
const prompts = [
    "Drop three words that describe your vibe today.",
    "If your playlist could talk, what story would it tell about you right now?",
    "What's an aesthetic you wish you could live inside for a day?",
    "Describe a time you felt like the main character.",
    "What's your love language with yourself?",
    "Describe your mental health as weather today.",
    "One toxic expectation from society you're ready to break.",
    "What do you want your 2030 self to thank you for?",
    "Write a caption for your life today as if it were an Instagram post.",
    "What's the softest version of your future self?",
    "If your comfort movie could hug you, what would it say?",
    "Name three things that made you smile this week.",
    "What does healing look like in your life right now?",
    "Write about your dream playlist for a slow morning.",
    "What part of yourself feels underrated but powerful?",
    "How do you show yourself kindness when nobody's watching?",
    "Describe your safe space in five lines.",
    "What does your future self look like on their best day?",
    "If your soul had an Instagram bio, what would it say?",
    "What does freedom mean to you in one sentence?",
    "What would you tell your younger self if you could text them right now?",
    "Describe your energy as a color palette today.",
    "What's something you're manifesting that feels scary but exciting?",
    "If you could live in any music video, which one and why?",
    "What does self-care look like when you're not posting about it?",
    "Write about a moment when you felt completely at peace.",
    "What's a compliment you wish someone would give you?",
    "Describe your ideal Sunday morning in detail.",
    "What's a fear you're ready to face this year?",
    "If your life was a book, what would this chapter be called?",
    "What's something you've learned about yourself recently?",
    "Describe a place that makes you feel most like yourself.",
    "What's a boundary you're proud of setting?",
    "Write about someone who inspires you and why.",
    "What's a small victory you had this week?",
    "If you could give your past self a hug, what would you say?",
    "What's something you're grateful for that you usually take for granted?",
    "Describe your perfect creative space.",
    "What's a habit you want to build this month?",
    "Write about a time you surprised yourself with your strength."
];

// Affirmations array
const affirmations = [
    "You are not behind. You are not too much. You are enough.",
    "Healing is not linear, but you are still moving forward.",
    "Your softness is a strength, not a weakness.",
    "The future you dream of is already reaching back for you.",
    "You are allowed to rest without guilt.",
    "You don't need to shrink to be loved.",
    "Your feelings are valid, even the messy ones.",
    "You're exactly where you need to be right now.",
    "Your growth is happening even when you can't see it.",
    "You deserve the love you keep giving to others.",
    "Your journey is unique and valuable.",
    "You have everything within you to create the life you want.",
    "Your presence makes a difference in this world.",
    "You are worthy of all the good things coming your way.",
    "Your story matters and deserves to be told."
];

// Reflection prompts for mini check-ins
const reflectionPrompts = [
    "What made you smile today?",
    "How did you show yourself kindness?",
    "What challenged you?",
    "What are you proud of?",
    "What do you want to remember?",
    "How did you grow today?",
    "What inspired you?",
    "What are you looking forward to?"
];

// Global variables
let currentPage = 1;
const totalPages = 200;

// Generate HTML for a single diary page
function generatePage(pageNum) {
    const promptIndex = (pageNum - 1) % prompts.length;
    const affirmationIndex = (pageNum - 1) % affirmations.length;
    const isSpecialPage = pageNum % 10 === 0;
    const isGoalPage = pageNum % 25 === 0;
    
    return `
        <div class="diary-page" id="page${pageNum}">
            <div class="author-credit">Maryam Mehboob Baloch</div>
            
            <div class="page-header">
                <div class="page-number">Day ${pageNum}</div>
                <div class="page-date">Date: _______________</div>
            </div>

            <div class="prompt-section">
                <div class="prompt-label">Today's Reflection</div>
                <div class="prompt-text">${prompts[promptIndex]}</div>
            </div>

            <div class="writing-space"></div>

            <div class="mood-tracker">
                <div class="mood-label">Today's Energy:</div>
                <div class="mood-scale">
                    <div class="mood-circle" style="background: #FEE2E2;" title="Low"></div>
                    <div class="mood-circle" style="background: #FED7AA;" title="Calm"></div>
                    <div class="mood-circle" style="background: #FEF3C7;" title="Neutral"></div>
                    <div class="mood-circle" style="background: #D1FAE5;" title="Good"></div>
                    <div class="mood-circle" style="background: #DBEAFE;" title="Amazing"></div>
                </div>
            </div>

            <div class="gratitude-section">
                <div class="section-title">Three Things I'm Grateful For:</div>
                <div class="gratitude-lines">
                    <div class="gratitude-line"><div class="bullet"></div><div class="line"></div></div>
                    <div class="gratitude-line"><div class="bullet"></div><div class="line"></div></div>
                    <div class="gratitude-line"><div class="bullet"></div><div class="line"></div></div>
                </div>
            </div>

            ${isSpecialPage ? `
                <div class="affirmation-box">
                    <div class="affirmation-text">"${affirmations[affirmationIndex]}"</div>
                </div>
            ` : ''}

            ${isGoalPage ? `
                <div class="goals-section">
                    <div class="goal-box">
                        <div class="section-title">This Month's Goal:</div>
                        <div style="height: 60px; border-bottom: 2px solid #B0BEC5; margin-top: 10px;"></div>
                    </div>
                    <div class="goal-box">
                        <div class="section-title">Steps to Take:</div>
                        <div style="height: 60px; border-bottom: 2px solid #B0BEC5; margin-top: 10px;"></div>
                    </div>
                </div>
            ` : ''}

            <div class="reflection-prompts">
                <div class="section-title">Quick Check-In:</div>
                <div class="mini-prompts">
                    ${reflectionPrompts.slice(0, 4).map(prompt => 
                        `<div class="mini-prompt">${prompt}</div>`
                    ).join('')}
                </div>
            </div>
        </div>
    `;
}

// Display a specific page
function showPage(pageNum) {
    if (pageNum < 1 || pageNum > totalPages) return;
    
    currentPage = pageNum;
    document.getElementById('currentPageNum').textContent = pageNum;
    document.getElementById('pageContainer').innerHTML = generatePage(pageNum);
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Navigate to next page
function nextPage() {
    if (currentPage < totalPages) {
        showPage(currentPage + 1);
    }
}

// Navigate to previous page
function prevPage() {
    if (currentPage > 1) {
        showPage(currentPage - 1);
    }
}

// Show a random page
function randomPage() {
    const randomPageNum = Math.floor(Math.random() * totalPages) + 1;
    showPage(randomPageNum);
}

// Print current page
function printCurrent() {
    window.print();
}

// Print all pages
function printAll() {
    const printWindow = window.open('', '_blank');
    let allPagesHTML = `
        <html>
        <head>
            <title>Pause - Complete Diary</title>
            <link rel="stylesheet" href="styles.css">
            <style>
                .diary-page { page-break-after: always; margin: 0; box-shadow: none; }
                .author-credit { position: absolute; top: 15px; right: 20px; }
                .header, .navigation, .page-counter { display: none; }
            </style>
        </head>
        <body>
    `;
    
    for (let i = 1; i <= totalPages; i++) {
        allPagesHTML += generatePage(i);
    }
    
    allPagesHTML += '</body></html>';
    
    printWindow.document.write(allPagesHTML);
    printWindow.document.close();
    printWindow.print();
}

// Initialize the diary when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Show first page
    showPage(1);
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevPage();
        }
        if (e.key === 'ArrowRight') {
            nextPage();
        }
    });
});

// Add mood circle click functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('mood-circle')) {
        // Remove selection from other mood circles in the same tracker
        const moodTracker = e.target.closest('.mood-tracker');
        const allCircles = moodTracker.querySelectorAll('.mood-circle');
        allCircles.forEach(circle => {
            circle.style.border = '2px solid #D1D5DB';
        });
        
        // Highlight selected mood
        e.target.style.border = '3px solid #553C9A';
    }
});