const express = require('express');
const cors = require('cors');
const path = require('path');


const { connectToDatabase } = require('./Databases/connection');
const { seedDatabase } = require('./Databases/seedData');
const apiRoutes = require('./Routes');


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors()); 
app.use(express.json()); 
app.use(express.static('public')); 


app.use('/', apiRoutes);


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


async function startServer() {
  try {
   
    await connectToDatabase();
    
   
    await seedDatabase();
    
   
    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
      console.log(` Frontend: http://localhost:${PORT}`);
      console.log(` API endpoints available:`);
      console.log(` GET  /health - Check if server is working`);
      console.log(` GET  /api/profile - Get complete profile`);
      console.log(` PUT  /api/profile - Update profile`);
      console.log(` GET  /api/projects - Get all projects`);
      console.log(` GET  /api/projects?skill=JavaScript - Filter projects by skill`);
      console.log(` POST /api/projects - Add new project`);
      console.log(` GET  /api/skills/top - Get top skills`);
      console.log(` GET  /api/search?q=term - Search everything`);
      console.log(`\n Next steps:`);
      console.log(` 1. Update your profile data in database/seedData.js`);
      console.log(` 2. Open http://localhost:${PORT} in your browser`);
      console.log(` 3. Test the API endpoints`);
    });
  } catch (error) {
    console.error(' Failed to start server:', error);
    process.exit(1);
  }
}


startServer();

module.exports = app;