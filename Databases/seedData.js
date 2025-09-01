const { getDatabase } = require('./connection');


const myProfile = {
  name: 'Saiyam Bathla',  
  email: 'saiyambathla1@gmail.com',  
  
  education: [
    {
      institution: 'MUJ',  
      degree: 'BTech',  
      field_of_study: 'Computer and Communication Engneering',  
      start_year: 2022,  
      end_year: 2026,    
      description: 'Focused on Backend Development'  
    }
    
  ],
  
  skills: [
  { name: 'Spring Boot' },
  { name: 'SQL' },
  { name: 'Docker' },
  { name: 'Hibernate' },
  { name: 'JavaScript' },
  { name: 'MongoDB' },
  { name: 'Node.js' }
],
  
  projects: [
  {
    title: 'E-commerce Platform',
    description: 'Developed a backend e-commerce web application with features like product catalog, user authentication, shopping cart, and order management using Spring Boot, Hibernate, SQL, and React. Implemented JWT-based authentication with login attempt tracking for security, integrated email notifications for order updates, and applied resilience patterns such as circuit breaker and retry to ensure system reliability.',
    skills: ['Spring Boot', 'Hibernate', 'SQL', 'Docker'],
    links: [
      { url: 'https://github.com/Saiyam0906/SecureCart', type: 'github' }
    ]
  },
  {
    title: 'Student Mentor Portal',
    description: 'Built a role-based portal where students can fill mentor forms, faculty can manage student lists, and HODs can create mentors. Implemented using Spring Boot, Spring Security, MySQL Added A csv File for Bulk Regestration of students',
    status: 'in-progress',
    skills: ['Spring Boot', 'Spring Security', 'MySQL', 'Thymeleaf'],
    links: [
      { url: 'https://github.com/Saiyam0906/Student_Mentor', type: 'github' }
    ]
  },
  {
    title: 'Product Management System',
    description: 'Created a backend system in Node.js and Express for managing products with CRUD operations, integrated with MongoDB for persistent storage.',
    status: 'completed',
    skills: ['Node.js', 'Express', 'MongoDB'],
    links: [
      { url: 'https://github.com/Saiyam0906/Product-Management', type: 'github' }
    ]
  }
],
  
  work: [
    {
      company: 'Cartel33 Innovations Private Limited',  
      position: 'Backend Developer Intern',   
      start_date: '2025-05-01',       
      end_date: '2025-08-01',        
      description: 'Developed web applications and APIs',  
      is_current: false  
    },  

  ],
  
  links: {
    github: 'https://github.com/Saiyam0906',      
    linkedin: 'https://linkedin.com/in/saiyambathla'
  },
  
  created_at: new Date(),
  updated_at: new Date()
};


async function seedDatabase() {
  try {
    const db = getDatabase();
    
   
    const existingProfile = await db.collection('profile').findOne({ email: myProfile.email });
    if (existingProfile) {
      console.log('Database already has data');
      return;
    }

    
    await db.collection('profile').insertOne(myProfile);
    console.log(' Sample data added to database');
    console.log(` Profile created for: ${myProfile.email}`);
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

module.exports = {
  seedDatabase,
  myProfile  
};