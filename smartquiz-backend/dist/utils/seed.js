"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const dotenv_1 = __importDefault(require("dotenv"));
const User_model_1 = __importDefault(require("../models/User.model"));
const Category_model_1 = __importDefault(require("../models/Category.model"));
const Quiz_model_1 = __importDefault(require("../models/Quiz.model"));
const Question_model_1 = __importDefault(require("../models/Question.model"));
const Attempt_model_1 = __importDefault(require("../models/Attempt.model"));
const database_1 = __importDefault(require("../config/database"));
dotenv_1.default.config();
const seedDatabase = async () => {
    try {
        await (0, database_1.default)();
        // Clear existing data
        await User_model_1.default.deleteMany({});
        await Category_model_1.default.deleteMany({});
        await Quiz_model_1.default.deleteMany({});
        await Question_model_1.default.deleteMany({});
        await Attempt_model_1.default.deleteMany({});
        console.log('📀 Existing data cleared');
        // Create categories
        const categories = await Category_model_1.default.insertMany([
            {
                name: 'Mathematics',
                icon: 'fa-calculator',
                color: '#6366f1',
                description: 'Algebra, Calculus, Geometry',
                quizCount: 24,
                totalQuizzes: 32
            },
            {
                name: 'Science',
                icon: 'fa-flask',
                color: '#8b5cf6',
                description: 'Physics, Chemistry, Biology',
                quizCount: 32,
                totalQuizzes: 40
            },
            {
                name: 'History',
                icon: 'fa-landmark',
                color: '#ec4899',
                description: 'World History, Ancient Civilizations',
                quizCount: 18,
                totalQuizzes: 25
            },
            {
                name: 'Geography',
                icon: 'fa-globe',
                color: '#10b981',
                description: 'Countries, Capitals, Landmarks',
                quizCount: 21,
                totalQuizzes: 28
            },
            {
                name: 'Literature',
                icon: 'fa-book',
                color: '#f59e0b',
                description: 'Classic and Modern Literature',
                quizCount: 15,
                totalQuizzes: 20
            },
            {
                name: 'Technology',
                icon: 'fa-laptop-code',
                color: '#ef4444',
                description: 'Programming, AI, Web Development',
                quizCount: 28,
                totalQuizzes: 35
            }
        ]);
        console.log('✅ Categories seeded');
        // Create users
        const hashedPassword = await bcryptjs_1.default.hash('student123', 10);
        const users = await User_model_1.default.insertMany([
            {
                name: 'John Student',
                email: 'student@demo.com',
                password: hashedPassword,
                role: 'student',
                grade: '10th',
                streak: 15,
                totalScore: 2847,
                quizzesTaken: 45,
                accuracy: 78,
                achievements: 12,
                topicPerformance: {
                    'Mathematics': 85,
                    'Science': 72,
                    'History': 68,
                    'Geography': 91
                }
            },
            {
                name: 'Sarah Johnson',
                email: 'sarah@student.com',
                password: hashedPassword,
                role: 'student',
                grade: '10th',
                streak: 28,
                totalScore: 4250,
                quizzesTaken: 62,
                accuracy: 92,
                achievements: 18,
                topicPerformance: {
                    'Mathematics': 94,
                    'Science': 91,
                    'History': 88,
                    'Geography': 95
                }
            },
            {
                name: 'Michael Chen',
                email: 'michael@student.com',
                password: hashedPassword,
                role: 'student',
                grade: '11th',
                streak: 21,
                totalScore: 3850,
                quizzesTaken: 54,
                accuracy: 88,
                achievements: 15,
                topicPerformance: {
                    'Mathematics': 91,
                    'Science': 86,
                    'History': 84,
                    'Geography': 89
                }
            },
            {
                name: 'Prof. Smith',
                email: 'teacher@demo.com',
                password: hashedPassword,
                role: 'teacher',
                subject: 'Mathematics'
            }
        ]);
        console.log('✅ Users seeded');
        // Create quizzes
        const quizzes = await Quiz_model_1.default.insertMany([
            {
                title: 'Basic Algebra',
                categoryId: categories[0]._id,
                category: 'Mathematics',
                questions: 20,
                time: '15 mins',
                difficulty: 'Easy',
                icon: 'fa-calculator',
                taken: 1234,
                rating: 4.5,
                description: 'Test your knowledge of basic algebraic concepts',
                createdBy: users[3]._id
            },
            {
                title: 'Physics Fundamentals',
                categoryId: categories[1]._id,
                category: 'Science',
                questions: 25,
                time: '20 mins',
                difficulty: 'Medium',
                icon: 'fa-flask',
                taken: 2567,
                rating: 4.7,
                description: 'Explore the basics of physics and mechanics',
                createdBy: users[3]._id
            },
            {
                title: 'World History',
                categoryId: categories[2]._id,
                category: 'History',
                questions: 30,
                time: '25 mins',
                difficulty: 'Hard',
                icon: 'fa-landmark',
                taken: 3789,
                rating: 4.8,
                description: 'Challenge yourself with world history questions',
                createdBy: users[3]._id
            },
            {
                title: 'Country Capitals',
                categoryId: categories[3]._id,
                category: 'Geography',
                questions: 15,
                time: '10 mins',
                difficulty: 'Easy',
                icon: 'fa-globe',
                taken: 4567,
                rating: 4.6,
                description: 'Test your knowledge of world capitals',
                createdBy: users[3]._id
            }
        ]);
        console.log('✅ Quizzes seeded');
        // Create questions
        const questions = await Question_model_1.default.insertMany([
            {
                quizId: quizzes[0]._id,
                question: 'What is the capital of France?',
                options: ['London', 'Berlin', 'Paris', 'Madrid'],
                correct: 2,
                explanation: 'Paris is the capital and largest city of France.'
            },
            {
                quizId: quizzes[0]._id,
                question: 'Which planet is known as the Red Planet?',
                options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
                correct: 1,
                explanation: 'Mars appears red due to iron oxide on its surface.'
            },
            {
                quizId: quizzes[0]._id,
                question: 'Who painted the Mona Lisa?',
                options: ['Van Gogh', 'Picasso', 'Da Vinci', 'Rembrandt'],
                correct: 2,
                explanation: 'Leonardo da Vinci painted the Mona Lisa in the early 16th century.'
            },
            {
                quizId: quizzes[0]._id,
                question: 'What is the largest ocean on Earth?',
                options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
                correct: 3,
                explanation: 'The Pacific Ocean is the largest and deepest ocean on Earth.'
            },
            {
                quizId: quizzes[0]._id,
                question: 'In which year did World War II end?',
                options: ['1944', '1945', '1946', '1947'],
                correct: 1,
                explanation: 'World War II ended in 1945 with the surrender of Japan.'
            }
        ]);
        console.log('✅ Questions seeded');
        // Create attempts
        await Attempt_model_1.default.insertMany([
            {
                userId: users[0]._id,
                quizId: quizzes[0]._id,
                score: 85,
                correct: 17,
                total: 20,
                timeSpent: '12:30',
                completedAt: new Date('2024-01-20T10:30:00Z'),
                answers: [2, 1, 2, 3, 1]
            },
            {
                userId: users[0]._id,
                quizId: quizzes[1]._id,
                score: 72,
                correct: 18,
                total: 25,
                timeSpent: '18:45',
                completedAt: new Date('2024-01-21T14:20:00Z'),
                answers: [1, 2, 0, 3, 2]
            },
            {
                userId: users[1]._id,
                quizId: quizzes[0]._id,
                score: 95,
                correct: 19,
                total: 20,
                timeSpent: '10:15',
                completedAt: new Date('2024-01-19T09:45:00Z'),
                answers: [2, 1, 2, 3, 1]
            }
        ]);
        console.log('✅ Attempts seeded');
        console.log('🎉 Database seeded successfully!');
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
};
seedDatabase();
