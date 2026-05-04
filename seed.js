require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Course = require('./models/Course');
const User = require('./models/User');

const categories = ['technology', 'coding', 'programming', 'developer', 'software', 'computer', 'code', 'web', 'data', 'security'];

const coursesData = [
  { title: "MERN Stack Development", description: "Master the MERN stack by building real-world applications from scratch.", duration: "12 Weeks", level: "Beginner" },
  { title: "Data Structures & Algorithms", description: "Essential concepts for cracking technical interviews and writing efficient code.", duration: "10 Weeks", level: "Intermediate" },
  { title: "Machine Learning Basics", description: "Learn the fundamentals of machine learning using Python and Scikit-learn.", duration: "8 Weeks", level: "Beginner" },
  { title: "Cybersecurity Fundamentals", description: "Understand core security concepts, cryptography, and network defense.", duration: "6 Weeks", level: "Beginner" },
  { title: "Cloud Computing (AWS)", description: "Learn to design, deploy, and manage scalable applications on AWS.", duration: "8 Weeks", level: "Intermediate" },
  { title: "Java Full Stack", description: "Build enterprise applications using Java Spring Boot and Angular/React.", duration: "14 Weeks", level: "Intermediate" },
  { title: "Python for Beginners", description: "Start your coding journey with Python. No prior experience required.", duration: "4 Weeks", level: "Beginner" },
  { title: "React Advanced", description: "Deep dive into Hooks, Context API, Performance optimization, and Redux.", duration: "6 Weeks", level: "Advanced" },
  { title: "Node.js Backend Development", description: "Build scalable and fast REST APIs using Node.js, Express, and PostgreSQL/MongoDB.", duration: "8 Weeks", level: "Intermediate" },
  { title: "DevOps Essentials", description: "Master CI/CD, Docker, Kubernetes, and Terraform to automate your infrastructure.", duration: "10 Weeks", level: "Intermediate" },
  { title: "iOS Development with Swift", description: "Build native mobile apps for iOS devices using Swift and SwiftUI.", duration: "12 Weeks", level: "Beginner" },
  { title: "Android App Development", description: "Create native Android applications using Kotlin and Jetpack Compose.", duration: "12 Weeks", level: "Beginner" },
  { title: "UI/UX Design Masterclass", description: "Learn user research, wireframing, prototyping, and modern design principles using Figma.", duration: "8 Weeks", level: "Beginner" },
  { title: "Blockchain Basics", description: "Understand decentralized systems, cryptography, and smart contracts.", duration: "6 Weeks", level: "Beginner" },
  { title: "Web3 & Solidity", description: "Build decentralized applications (DApps) and smart contracts on Ethereum.", duration: "10 Weeks", level: "Intermediate" },
  { title: "Data Engineering with Apache Spark", description: "Build robust data pipelines and process massive datasets using Spark.", duration: "10 Weeks", level: "Advanced" },
  { title: "Go Programming Language", description: "Learn Google's Go language for high-performance backend systems and microservices.", duration: "6 Weeks", level: "Intermediate" },
  { title: "Rust for Systems Programming", description: "Master memory safety and high-performance development with Rust.", duration: "12 Weeks", level: "Advanced" },
  { title: "Vue.js Masterclass", description: "Build progressive and scalable web applications using Vue 3 and Composition API.", duration: "8 Weeks", level: "Intermediate" },
  { title: "Angular for Enterprise", description: "Learn to build complex, scalable enterprise applications with Angular and RxJS.", duration: "10 Weeks", level: "Advanced" },
  { title: "GraphQL with Apollo", description: "Build modern, flexible APIs with GraphQL, Node.js, and Apollo Server/Client.", duration: "6 Weeks", level: "Intermediate" },
  { title: "Docker & Kubernetes Mastery", description: "Containerize your applications and manage them efficiently with Kubernetes.", duration: "8 Weeks", level: "Advanced" },
  { title: "Software Testing & QA", description: "Learn automated testing using Jest, Cypress, and Selenium to ensure software quality.", duration: "6 Weeks", level: "Beginner" },
  { title: "Game Development with Unity", description: "Create 2D and 3D games using Unity and C#.", duration: "12 Weeks", level: "Beginner" },
  { title: "C++ for High Performance", description: "Master C++ for game engines, trading systems, and embedded programming.", duration: "14 Weeks", level: "Advanced" },
  { title: "SQL & Relational Databases", description: "Master database design, complex queries, and performance tuning.", duration: "6 Weeks", level: "Beginner" },
  { title: "NoSQL with MongoDB", description: "Learn document-oriented databases, aggregation pipelines, and schema design.", duration: "6 Weeks", level: "Intermediate" },
  { title: "Ethical Hacking & Penetration Testing", description: "Learn offensive security techniques to find vulnerabilities before attackers do.", duration: "10 Weeks", level: "Advanced" },
  { title: "Agile & Scrum Methodologies", description: "Master project management and agile delivery in software engineering.", duration: "4 Weeks", level: "Beginner" },
  { title: "System Design for Interviews", description: "Prepare for senior engineering interviews by mastering scalable architectures.", duration: "6 Weeks", level: "Advanced" }
];

const stableImages = [
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1537432376769-00a8c6c2b7a9?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1627398240308-04be8f7528e1?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80"
];

const courses = coursesData.map((course, index) => {
  return {
    ...course,
    image: stableImages[index % stableImages.length]
  };
});

const seedDB = async () => {
  try {
    await connectDB();
    
    // Delete existing courses to avoid duplicates
    await Course.deleteMany();
    
    // Insert new courses
    await Course.insertMany(courses);
    
    console.log('30 courses added successfully');
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
