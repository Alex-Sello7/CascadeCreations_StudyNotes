// Sample data for the application
const appData = {
    subjects: {
        cs: {
            name: "Computer Science",
            icon: "fa-laptop-code",
            category: "Advanced",
            colorClass: "subject-card-cs",
            notes: [
                {
                    id: 1,
                    title: "Data Structures Overview",
                    content: "<h3>Basic Data Structures</h3><p>Data structures are ways to organize and store data in a computer so that it can be accessed and modified efficiently. Here are some common data structures:</p><ul><li><strong>Arrays:</strong> Collection of elements identified by index</li><li><strong>Linked Lists:</strong> Linear collection of elements where each element points to the next</li><li><strong>Stacks:</strong> LIFO (Last In First Out) data structure</li><li><strong>Queues:</strong> FIFO (First In First Out) data structure</li><li><strong>Trees:</strong> Hierarchical structure with a root value and subtrees as children</li><li><strong>Graphs:</strong> Networks consisting of nodes connected by edges or arcs</li><li><strong>Hash Tables:</strong> Data structure that implements an associative array</li></ul><p>Each data structure has its own strengths and weaknesses in terms of time complexity for operations like access, insertion, deletion, and searching.</p><h3>Applications</h3><p>Different data structures are suited for different applications:</p><ul><li>Arrays for storing and accessing sequential data</li><li>Linked Lists for dynamic memory allocation</li><li>Stacks for function calls in recursion</li><li>Queues for handling requests on a shared resource</li><li>Trees for hierarchical data representation</li><li>Graphs for networks like social connections or maps</li><li>Hash Tables for dictionaries and caches</li></ul>",
                    date: "April 15, 2025",
                    tag: "Algorithms"
                },
                {
                    id: 2,
                    title: "Binary Search Implementation",
                    content: "<h3>Binary Search Algorithm</h3><p>Binary search is an efficient algorithm for finding an item from a sorted list of items. It works by repeatedly dividing in half the portion of the list that could contain the item, until you've narrowed down the possible locations to just one.</p><h3>Implementation Steps</h3><ol><li>Set the low index to 0 and high index to n-1</li><li>While low index <= high index:<ul><li>Calculate mid index = (low + high) / 2</li><li>If the element at mid index equals the target, return mid</li><li>If the element at mid index is less than target, set low = mid + 1</li><li>If the element at mid index is greater than target, set high = mid - 1</li></ul></li><li>If the element is not found, return -1</li></ol><h3>Time Complexity</h3><p>Binary search runs in O(log n) time, making it much more efficient than linear search for large datasets.</p>",
                    date: "April 10, 2025",
                    tag: "Algorithms"
                },
                {
                    id: 3,
                    title: "Object-Oriented Programming",
                    content: "<h3>Core Concepts of OOP</h3><p>Object-Oriented Programming (OOP) is a programming paradigm based on the concept of objects, which can contain data and code.</p><h3>Four Pillars of OOP</h3><ul><li><strong>Encapsulation:</strong> Bundling of data with the methods that operate on that data</li><li><strong>Inheritance:</strong> Mechanism where one class acquires the properties of another class</li><li><strong>Polymorphism:</strong> Ability of an object to take on many forms</li><li><strong>Abstraction:</strong> Hiding the implementation details and showing only functionality</li></ul><h3>Benefits of OOP</h3><ul><li>Modularity for easier troubleshooting</li><li>Reuse of code through inheritance</li><li>Flexibility through polymorphism</li><li>Effective problem solving</li></ul>",
                    date: "April 5, 2025",
                    tag: "Programming"
                },
                {
                    id: 4,
                    title: "Sorting Algorithms Comparison",
                    content: "<h3>Common Sorting Algorithms</h3><p>Sorting algorithms are used to rearrange a given array or list elements according to a comparison operator.</p><h3>Comparison Table</h3><table><tr><th>Algorithm</th><th>Best Case</th><th>Average Case</th><th>Worst Case</th><th>Space Complexity</th></tr><tr><td>Bubble Sort</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td></tr><tr><td>Selection Sort</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td></tr><tr><td>Insertion Sort</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td></tr><tr><td>Merge Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td></tr><tr><td>Quick Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td></tr><tr><td>Heap Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td></tr></table><h3>When to Use Which</h3><ul><li>Use Insertion Sort for small datasets</li><li>Use Merge Sort for guaranteed O(n log n) performance</li><li>Use Quick Sort for average case efficiency</li><li>Use Heap Sort when memory is a concern</li></ul>",
                    date: "March 28, 2025",
                    tag: "Algorithms"
                }
            ],
            files: [
                { name: "Data Structures Lecture Notes.pdf", type: "pdf", size: "1.2 MB", date: "April 10, 2025" },
                { name: "Algorithm Flowchart.png", type: "image", size: "845 KB", date: "April 8, 2025" },
                { name: "Project Presentation.pptx", type: "presentation", size: "4.8 MB", date: "March 29, 2025" }
            ]
        },
        math: {
            name: "Mathematics",
            icon: "fa-calculator",
            category: "Calculus",
            colorClass: "subject-card-math",
            notes: [
                {
                    id: 1,
                    title: "Calculus Fundamentals",
                    content: "<h3>Introduction to Calculus</h3><p>Calculus is the mathematical study of continuous change, in the same way that geometry is the study of shape and algebra is the study of generalizations of arithmetic operations.</p><h3>Key Concepts</h3><ul><li><strong>Limits:</strong> The value that a function approaches as the input approaches some value</li><li><strong>Derivatives:</strong> Measures how a function changes as its input changes</li><li><strong>Integrals:</strong> Measures the area under a curve</li></ul><h3>Applications</h3><p>Calculus has widespread applications in science, engineering, and economics.</p>",
                    date: "April 12, 2025",
                    tag: "Calculus"
                },
                {
                    id: 2,
                    title: "Linear Algebra Basics",
                    content: "<h3>What is Linear Algebra?</h3><p>Linear algebra is the branch of mathematics concerning linear equations, linear functions, and their representations through matrices and vector spaces.</p><h3>Core Concepts</h3><ul><li>Vectors and vector spaces</li><li>Matrices and matrix operations</li><li>Systems of linear equations</li><li>Eigenvalues and eigenvectors</li></ul>",
                    date: "April 5, 2025",
                    tag: "Algebra"
                }
            ],
            files: [
                { name: "Calculus Problems.pdf", type: "pdf", size: "2.1 MB", date: "April 10, 2025" },
                { name: "Linear Algebra Notes.docx", type: "document", size: "1.5 MB", date: "April 3, 2025" }
            ]
        },
        chem: {
            name: "Chemistry",
            icon: "fa-flask",
            category: "Organic",
            colorClass: "subject-card-chem",
            notes: [
                {
                    id: 1,
                    title: "Organic Chemistry Basics",
                    content: "<h3>Introduction to Organic Chemistry</h3><p>Organic chemistry is the study of the structure, properties, composition, reactions, and preparation of carbon-containing compounds.</p><h3>Key Concepts</h3><ul><li>Hydrocarbons</li><li>Functional groups</li><li>Isomerism</li><li>Reaction mechanisms</li></ul>",
                    date: "April 8, 2025",
                    tag: "Organic"
                }
            ],
            files: [
                { name: "Organic Chemistry Lab Results.xlsx", type: "excel", size: "1.5 MB", date: "March 25, 2025" },
                { name: "Periodic Table Reference.png", type: "image", size: "2.3 MB", date: "March 20, 2025" },
                { name: "Chemical Reactions.pdf", type: "pdf", size: "3.1 MB", date: "March 18, 2025" }
            ]
        },
        lit: {
            name: "Literature",
            icon: "fa-book",
            category: "Modern",
            colorClass: "subject-card-lit",
            notes: [
                {
                    id: 1,
                    title: "Modernist Literature",
                    content: "<h3>Modernist Movement</h3><p>Modernism is a philosophical movement that, along with cultural trends and changes, arose from wide-scale and far-reaching transformations in Western society during the late 19th and early 20th centuries.</p><h3>Key Characteristics</h3><ul><li>Break with tradition</li><li>Rejection of realism</li><li>Use of stream of consciousness</li><li>Focus on subjective experience</li></ul>",
                    date: "April 10, 2025",
                    tag: "Modern"
                }
            ],
            files: [
                { name: "Research Paper Draft.docx", type: "document", size: "355 KB", date: "April 5, 2025" },
                { name: "Course Syllabus.pdf", type: "pdf", size: "580 KB", date: "March 20, 2025" }
            ]
        }
    },
    currentSubject: "cs",
    currentNote: 1
};

// Subject color classes for new subjects
const subjectColors = [
    "subject-card-cs",
    "subject-card-math",
    "subject-card-chem",
    "subject-card-lit",
    "subject-card-physics",
    "subject-card-history"
];

// Subject icons for new subjects
const subjectIcons = [
    "fa-laptop-code",
    "fa-calculator",
    "fa-flask",
    "fa-book",
    "fa-language",
    "fa-globe"
];

// Create floating circles in hero section
function createFloatingCircles() {
    const heroSection = document.querySelector('.hero-bg');
    if (!heroSection) return;

    // Create 15 random circles
    for (let i = 0; i < 15; i++) {
        const circle = document.createElement('div');
        circle.className = 'hero-circle';
        
        // Random size between 20px and 80px
        const size = Math.random() * 60 + 20;
        circle.style.width = `${size}px`;
        circle.style.height = `${size}px`;
        
        // Random horizontal position
        circle.style.left = `${Math.random() * 100}%`;
        
        // Random animation duration between 8s and 20s
        const duration = Math.random() * 12 + 8;
        circle.style.animationDuration = `${duration}s`;
        
        // Random delay to stagger the animations
        const delay = Math.random() * 5;
        circle.style.animationDelay = `${delay}s`;
        
        heroSection.appendChild(circle);
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // Show loader initially
    const loader = document.getElementById('loader');

    // Create floating circles
    createFloatingCircles();

    // Simulate loading time (in a real app, this would be actual data loading)
    setTimeout(() => {
        loader.classList.add('hidden');
        // Initialize the application after loading
        initializeApp();
    }, 1500);

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    darkModeToggle.addEventListener('click', function () {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('darkMode', 'enabled');
            loader.classList.add('dark-mode');
        } else {
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('darkMode', 'disabled');
            loader.classList.remove('dark-mode');
        }
    });

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        loader.classList.add('dark-mode');
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });

                // Update active navigation
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.reveal');

    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Check on initial load

    // Testimonial Carousel
    const testimonialCarousel = document.getElementById('testimonialCarousel');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevTestimonial = document.getElementById('prevTestimonial');
    const nextTestimonial = document.getElementById('nextTestimonial');

    let currentTestimonial = 0;
    const testimonialCount = testimonialCards.length;
    let testimonialInterval;

    function showTestimonial(index) {
        const translateValue = `translateX(-${index * 100}%)`;
        document.querySelector('.testimonial-carousel').style.transform = translateValue;
    }

    function nextTestimonialSlide() {
        currentTestimonial = (currentTestimonial + 1) % testimonialCount;
        showTestimonial(currentTestimonial);
    }

    function prevTestimonialSlide() {
        currentTestimonial = (currentTestimonial - 1 + testimonialCount) % testimonialCount;
        showTestimonial(currentTestimonial);
    }

    prevTestimonial.addEventListener('click', function () {
        prevTestimonialSlide();
        resetTestimonialInterval();
    });

    nextTestimonial.addEventListener('click', function () {
        nextTestimonialSlide();
        resetTestimonialInterval();
    });

    function startTestimonialInterval() {
        testimonialInterval = setInterval(nextTestimonialSlide, 5000);
    }

    function resetTestimonialInterval() {
        clearInterval(testimonialInterval);
        startTestimonialInterval();
    }

    startTestimonialInterval();

    // Modal handling
    function setupModal(triggerButton, modal, closeButton) {
        if (!triggerButton || !modal || !closeButton) return;

        triggerButton.addEventListener('click', function () {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
        });

        closeButton.addEventListener('click', function () {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }, 300);
        });

        modal.querySelector('.modal-backdrop').addEventListener('click', function () {
            closeButton.click();
        });
    }

    setupModal(
        document.getElementById('addSubjectBtn'),
        document.getElementById('addSubjectModal'),
        document.getElementById('closeSubjectModal')
    );

    setupModal(
        document.getElementById('addReminderBtn'),
        document.getElementById('addReminderModal'),
        document.getElementById('closeReminderModal')
    );

    setupModal(
        document.getElementById('editTimetableBtn'),
        document.getElementById('editTimetableModal'),
        document.getElementById('closeTimetableModal')
    );

    // Icon selection in Subject Modal
    let selectedIcon = "fa-laptop-code";
    document.querySelectorAll('.icon-option').forEach(option => {
        option.addEventListener('click', function () {
            document.querySelectorAll('.icon-option').forEach(o => {
                o.classList.remove('border-primary');
            });
            this.classList.add('border-primary');
            selectedIcon = this.querySelector('i').className.split(' ')[1];
        });
    });

    // Color selection in Timetable Modal
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', function () {
            document.querySelectorAll('.color-option').forEach(o => {
                o.classList.remove('border-2');
                o.classList.add('border-transparent');
            });
            this.classList.remove('border-transparent');
            this.classList.add('border-2');
        });
    });

    // Date picker for reminders
    if (typeof flatpickr !== 'undefined' && document.querySelector('.datepicker')) {
        flatpickr(".datepicker", {
            enableTime: true,
            dateFormat: "F j, Y · h:i K",
            minDate: "today"
        });
    }

    // Toast notifications
    function showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');

        toastMessage.textContent = message;
        toast.classList.remove('toast-success', 'toast-error', 'hidden');
        toast.classList.add('show', `toast-${type}`);

        setTimeout(() => {
            toast.classList.remove('show');
            toast.classList.add('hidden');
        }, 3000);
    }

    // Make showToast available globally
    window.showToast = showToast;

    // Form submissions
    document.getElementById('addSubjectForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const subjectName = document.getElementById('subjectName').value;
        const subjectCategory = document.getElementById('subjectCategory').value || "General";

        if (!subjectName) {
            showToast('Please enter a subject name.', 'error');
            return;
        }

        // Create a new subject
        const subjectId = generateSubjectId(subjectName);
        const colorIndex = Object.keys(appData.subjects).length % subjectColors.length;
        const iconIndex = Object.keys(appData.subjects).length % subjectIcons.length;

        appData.subjects[subjectId] = {
            name: subjectName,
            icon: selectedIcon || subjectIcons[iconIndex],
            category: subjectCategory,
            colorClass: subjectColors[colorIndex],
            notes: [],
            files: []
        };

        // Refresh subjects display
        loadSubjects();

        document.getElementById('closeSubjectModal').click();
        showToast(`Subject "${subjectName}" added successfully!`);

        // Reset form
        this.reset();
        document.querySelectorAll('.icon-option').forEach(o => {
            o.classList.remove('border-primary');
        });
        selectedIcon = "fa-laptop-code";
    });

    document.getElementById('addReminderForm').addEventListener('submit', function (e) {
        e.preventDefault();
        document.getElementById('closeReminderModal').click();
        showToast('New reminder created successfully!');
    });

    document.getElementById('editTimetableForm').addEventListener('submit', function (e) {
        e.preventDefault();
        document.getElementById('closeTimetableModal').click();
        showToast('Timetable updated successfully!');
    });

    document.getElementById('feedbackForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (!name || !email || !message) {
            showToast('Please fill in all required fields.', 'error');
            return;
        }

        // This is where you would normally send the data to a server
        // For this prototype, we'll just show a success message
        showToast('Thank you for your feedback! We will get back to you soon.');
        this.reset();
    });

    // File upload handling
    const dropzone = document.querySelector('.dropzone');

    if (dropzone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, highlight, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, unhighlight, false);
        });

        function highlight() {
            dropzone.classList.add('bg-blue-50');
        }

        function unhighlight() {
            dropzone.classList.remove('bg-blue-50');
        }

        dropzone.addEventListener('drop', handleDrop, false);

        function handleDrop(e) {
            const dt = e.dataTransfer;
            const files = dt.files;

            if (files.length > 0) {
                showToast(`${files.length} file(s) uploaded successfully!`);
            }
        }
    }

    // File filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');

            // Update active filter button
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('bg-primary', 'text-white');
                b.classList.add('bg-gray-200', 'text-gray-800');
            });
            this.classList.remove('bg-gray-200', 'text-gray-800');
            this.classList.add('bg-primary', 'text-white');

            // Filter files
            filterFiles(filter);
        });
    });

    // FIXED: New note button - properly handles empty notes arrays
    document.getElementById('newNoteBtn').addEventListener('click', function () {
        const subjectData = appData.subjects[appData.currentSubject];
        
        // Debug logging
        console.log('Creating new note for subject:', appData.currentSubject);
        console.log('Current subject data:', subjectData);
        
        // FIX: Generate new note ID properly even when notes array is empty
        const newNoteId = subjectData.notes.length > 0 ? 
            Math.max(...subjectData.notes.map(note => note.id)) + 1 : 1;

        const newNote = {
            id: newNoteId,
            title: "New Note",
            content: "<p>Start typing your note here...</p>",
            date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            tag: "General"
        };

        subjectData.notes.unshift(newNote);
        loadSubjectNotes(appData.currentSubject);
        loadNoteContent(newNoteId);
        showToast('New note created!');
    });

    // Save note button
    document.getElementById('saveNoteBtn').addEventListener('click', function () {
        const subjectData = appData.subjects[appData.currentSubject];
        const note = subjectData.notes.find(n => n.id === appData.currentNote);

        if (note) {
            note.title = document.getElementById('note-title').value;
            note.content = document.getElementById('note-content').innerHTML;
            note.tag = document.getElementById('note-tags').value;

            // Update the note in the list
            const noteElement = document.querySelector(`.note-item[data-note-id="${note.id}"]`);
            if (noteElement) {
                noteElement.querySelector('h4').textContent = note.title;
                noteElement.querySelector('p').textContent = note.content.replace(/<[^>]*>/g, '').substring(0, 100) + '...';
                noteElement.querySelector('.text-blue-600').textContent = note.tag;
            }

            showToast('Note saved successfully!');
        } else {
            showToast('Error: Note not found', 'error');
        }
    });

    // Discard changes button
    document.getElementById('discardBtn').addEventListener('click', function () {
        if (appData.currentNote) {
            loadNoteContent(appData.currentNote);
            showToast('Changes discarded.');
        } else {
            showToast('No note is currently selected.', 'error');
        }
    });
});

// Generate a unique ID for a new subject
function generateSubjectId(name) {
    return name.toLowerCase().replace(/\s+/g, '-');
}

// Initialize the application with data
function initializeApp() {
    // Load subjects
    loadSubjects();

    // Load initial subject (Computer Science)
    loadSubjectNotes('cs');
    loadSubjectFiles('cs');
}

// Load all subjects
function loadSubjects() {
    const subjectsContainer = document.getElementById('subjects-container');
    subjectsContainer.innerHTML = '';

    Object.keys(appData.subjects).forEach(subjectId => {
        const subject = appData.subjects[subjectId];
        const notesCount = subject.notes.length;
        const filesCount = subject.files.length;

        const subjectElement = document.createElement('div');
        subjectElement.className = `subject-card card text-white p-6 rounded-lg shadow-sm ${subject.colorClass}`;
        subjectElement.setAttribute('data-subject-id', subjectId);

        subjectElement.innerHTML = `
                    <div class="flex justify-between items-start mb-4">
                        <div class="h-12 w-12 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
                            <i class="fas ${subject.icon} text-xl"></i>
                        </div>
                        <div class="flex space-x-2">
                            <button class="text-white hover:text-gray-200 edit-subject-btn">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="text-white hover:text-red-200 delete-subject-btn">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <h3 class="text-xl font-semibold mb-1">${subject.name}</h3>
                    <p class="text-white text-opacity-80 text-sm mb-4">${notesCount} notes · ${filesCount} uploads</p>
                    <div class="flex justify-between items-center">
                        <span class="text-xs font-medium bg-white bg-opacity-20 px-2 py-1 rounded">${subject.category}</span>
                        <button class="view-notes-btn text-white hover:text-gray-200 text-sm font-medium" data-subject="${subjectId}">View Notes →</button>
                    </div>
                `;

        subjectsContainer.appendChild(subjectElement);
    });

    // Set up subject cards interactions
    document.querySelectorAll('.view-notes-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const subject = this.getAttribute('data-subject');
            loadSubjectNotes(subject);

            // Scroll to notes section
            document.getElementById('notes').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Set up delete subject buttons
    document.querySelectorAll('.delete-subject-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const subjectCard = this.closest('.subject-card');
            const subjectId = subjectCard.getAttribute('data-subject-id');
            const subjectName = appData.subjects[subjectId].name;

            if (confirm(`Are you sure you want to delete "${subjectName}"? This will also delete all notes and files for this subject.`)) {
                deleteSubject(subjectId);
            }
        });
    });

    // Set up edit subject buttons
    document.querySelectorAll('.edit-subject-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const subjectCard = this.closest('.subject-card');
            const subjectId = subjectCard.getAttribute('data-subject-id');
            // In a real app, you would open an edit modal here
            window.showToast('Edit feature coming soon!');
        });
    });
}

// Delete a subject
function deleteSubject(subjectId) {
    // Don't allow deleting the last subject
    if (Object.keys(appData.subjects).length <= 1) {
        window.showToast('You need to have at least one subject.', 'error');
        return;
    }

    const subjectName = appData.subjects[subjectId].name;
    delete appData.subjects[subjectId];

    // If the deleted subject was the current one, switch to another
    if (appData.currentSubject === subjectId) {
        const remainingSubjects = Object.keys(appData.subjects);
        if (remainingSubjects.length > 0) {
            appData.currentSubject = remainingSubjects[0];
            loadSubjectNotes(appData.currentSubject);
            loadSubjectFiles(appData.currentSubject);
        }
    }

    loadSubjects();
    window.showToast(`Subject "${subjectName}" deleted successfully.`);
}

// Load notes for a specific subject
function loadSubjectNotes(subject) {
    appData.currentSubject = subject;
    const subjectData = appData.subjects[subject];

    // Update current subject title
    document.getElementById('current-subject').textContent = subjectData.name;

    // Clear notes list
    const notesList = document.getElementById('notes-list');
    notesList.innerHTML = '';

    // Add notes to the list
    subjectData.notes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.className = 'note-item bg-white p-3 rounded-md shadow-sm cursor-pointer hover:bg-gray-50';
        noteElement.setAttribute('data-note-id', note.id);

        noteElement.innerHTML = `
                    <h4 class="font-medium">${note.title}</h4>
                    <p class="text-sm text-gray-500 truncate">${note.content.replace(/<[^>]*>/g, '').substring(0, 100)}...</p>
                    <div class="flex justify-between mt-2 text-xs text-gray-400">
                        <span>${note.date}</span>
                        <span class="bg-blue-100 text-blue-600 px-2 py-0.5 rounded">${note.tag}</span>
                    </div>
                `;

        noteElement.addEventListener('click', function () {
            loadNoteContent(note.id);

            // Update active note
            document.querySelectorAll('.note-item').forEach(item => {
                item.classList.remove('active');
            });
            this.classList.add('active');
        });

        notesList.appendChild(noteElement);
    });

    // FIXED: Load the first note by default - properly handles empty notes arrays
    if (subjectData.notes.length > 0) {
        const firstNote = notesList.querySelector('.note-item');
        if (firstNote) {
            firstNote.classList.add('active');
            loadNoteContent(subjectData.notes[0].id);
        }
    } else {
        // Clear the editor if there are no notes
        document.getElementById('note-title').value = '';
        document.getElementById('note-content').innerHTML = '<p>Click "New Note" to get started</p>';
        appData.currentNote = null; // Reset current note
    }
}

// Load content of a specific note
function loadNoteContent(noteId) {
    appData.currentNote = noteId;
    const subjectData = appData.subjects[appData.currentSubject];
    const note = subjectData.notes.find(n => n.id === noteId);

    if (note) {
        document.getElementById('note-title').value = note.title;
        document.getElementById('note-content').innerHTML = note.content;

        // Set the tag if it exists in the dropdown
        const tagSelect = document.getElementById('note-tags');
        for (let i = 0; i < tagSelect.options.length; i++) {
            if (tagSelect.options[i].text === note.tag) {
                tagSelect.selectedIndex = i;
                break;
            }
        }
    } else {
        console.error('Note not found:', noteId);
    }
}

// Load files for a specific subject
function loadSubjectFiles(subject) {
    const subjectData = appData.subjects[subject];
    const filesContainer = document.getElementById('files-container');
    filesContainer.innerHTML = '';

    subjectData.files.forEach(file => {
        const fileElement = document.createElement('div');
        fileElement.className = 'file-card card bg-white p-5 rounded-lg shadow-sm';
        fileElement.setAttribute('data-file-type', file.type);

        let fileIcon = '';
        let fileClass = '';

        switch (file.type) {
            case 'pdf':
                fileIcon = 'fa-file-pdf';
                fileClass = 'file-pdf';
                break;
            case 'image':
                fileIcon = 'fa-file-image';
                fileClass = 'file-image';
                break;
            case 'document':
                fileIcon = 'fa-file-word';
                fileClass = 'file-word';
                break;
            case 'presentation':
                fileIcon = 'fa-file-powerpoint';
                fileClass = 'file-powerpoint';
                break;
            case 'excel':
                fileIcon = 'fa-file-excel';
                fileClass = 'file-excel';
                break;
        }

        fileElement.innerHTML = `
                    <div class="flex items-center justify-center h-32 mb-4 bg-gray-50 rounded">
                        <i class="fas ${fileIcon} text-4xl ${fileClass}"></i>
                    </div>
                    <h3 class="font-medium mb-1 truncate">${file.name}</h3>
                    <div class="flex justify-between items-center">
                        <span class="text-xs text-gray-500">${file.size} · ${file.date}</span>
                        <div class="flex space-x-2">
                            <button class="text-gray-400 hover:text-primary">
                                <i class="fas fa-download"></i>
                            </button>
                            <button class="text-gray-400 hover:text-red-500">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;

        filesContainer.appendChild(fileElement);
    });
}

// Filter files by type
function filterFiles(filter) {
    const files = document.querySelectorAll('.file-card');

    files.forEach(file => {
        if (filter === 'all' || file.getAttribute('data-file-type') === filter) {
            file.style.display = 'block';
        } else {
            file.style.display = 'none';
        }
    });
}