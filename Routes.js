const express = require('express');
const { getDatabase } = require('./Databases/connection');
const { myProfile } = require('./Databases/seedData');

const router = express.Router();


async function findProfile() {
  const db = getDatabase();
  return await db.collection('profile').findOne({ email: myProfile.email });
}


router.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    message: 'Server is running!' 
  });
});


router.get('/api/profile', async (req, res) => {
  try {
    const profile = await findProfile();
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
   
    delete profile._id;
    res.json(profile);
  } catch (error) {
    console.error('Error getting profile:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/api/profile', async (req, res) => {
  try {
    const { name, email } = req.body;
    
   
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const db = getDatabase();
    
    
    await db.collection('profile').updateOne(
      { email: myProfile.email }, // Find profile with this email
      { 
        $set: { 
          name: name, 
          email: email, 
          updated_at: new Date() 
        } 
      }
    );

   
    const updatedProfile = await db.collection('profile').findOne({ email: email });
    delete updatedProfile._id;
    res.json(updatedProfile);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Server error' });
  }
});


router.get('/api/projects', async (req, res) => {
  try {
    const { skill } = req.query; 
    
    const profile = await findProfile();
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    let projects = profile.projects || [];
    
   
    if (skill) {
      projects = projects.filter(project => 
        project.skills && project.skills.some(s => 
          s.toLowerCase().includes(skill.toLowerCase())
        )
      );
    }
    
    res.json(projects);
  } catch (error) {
    console.error('Error getting projects:', error);
    res.status(500).json({ error: 'Server error' });
  }
});


router.get('/api/skills/top', async (req, res) => {
  try {
    const profile = await findProfile();
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    let skills = profile.skills || [];
    
   
    skills.sort((a, b) => {
      const levelOrder = { 'expert': 3, 'advanced': 2, 'intermediate': 1, 'beginner': 0 };
      return (levelOrder[b.level] || 0) - (levelOrder[a.level] || 0);
    });
    
    
    res.json(skills.slice(0, 10));
  } catch (error) {
    console.error('Error getting skills:', error);
    res.status(500).json({ error: 'Server error' });
  }
});


router.get('/api/search', async (req, res) => {
  try {
    const { q } = req.query; 
    
    if (!q) {
      return res.status(400).json({ error: 'Search term (q) is required' });
    }
    
    const profile = await findProfile();
    
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    
    const results = [];
    const searchTerm = q.toLowerCase();
    
   
    if (profile.projects) {
      profile.projects.forEach((project, index) => {
        if (project.title.toLowerCase().includes(searchTerm) || 
            (project.description && project.description.toLowerCase().includes(searchTerm))) {
          results.push({
            type: 'project',
            id: index,
            name: project.title,
            description: project.description,
            category: 'projects'
          });
        }
      });
    }
    

    if (profile.skills) {
      profile.skills.forEach((skill, index) => {
        if (skill.name.toLowerCase().includes(searchTerm)) {
          results.push({
            type: 'skill',
            id: index,
            name: skill.name,
            description: skill.level,
            category: 'skills'
          });
        }
      });
    }
    
  
    if (profile.work) {
      profile.work.forEach((work, index) => {
        if (work.company.toLowerCase().includes(searchTerm) || 
            work.position.toLowerCase().includes(searchTerm) ||
            (work.description && work.description.toLowerCase().includes(searchTerm))) {
          results.push({
            type: 'work',
            id: index,
            name: `${work.company} - ${work.position}`,
            description: work.description,
            category: 'work'
          });
        }
      });
    }
 
    if (profile.education) {
      profile.education.forEach((edu, index) => {
        if (edu.institution.toLowerCase().includes(searchTerm) || 
            edu.degree.toLowerCase().includes(searchTerm) ||
            (edu.field_of_study && edu.field_of_study.toLowerCase().includes(searchTerm))) {
          results.push({
            type: 'education',
            id: index,
            name: `${edu.institution} - ${edu.degree}`,
            description: edu.description,
            category: 'education'
          });
        }
      });
    }
    
    res.json({
      query: q,
      total: results.length,
      results: results.slice(0, 20) 
    });
  } catch (error) {
    console.error('Error searching:', error);
    res.status(500).json({ error: 'Server error' });
  }
});


router.post('/api/projects', async (req, res) => {
  try {
    const { title, description, status, skills, links } = req.body;
    
    if (!title) {
      return res.status(400).json({ error: 'Project title is required' });
    }
    
    const newProject = {
      title,
      description: description || '',
      status: status || 'completed',
      skills: skills || [],
      links: links || [],
      created_at: new Date()
    };
    
    const db = getDatabase();
    
   
    await db.collection('profile').updateOne(
      { email: myProfile.email },
      { 
        $push: { projects: newProject },
        $set: { updated_at: new Date() }
      }
    );
    
    res.json({ message: 'Project added successfully', project: newProject });
  } catch (error) {
    console.error('Error adding project:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;