 const fs = require('fs');
 const path = require('path');
 const { sequelize } = require('./models'); // Adjust the path if your sequelize instance is somewhere else
 
 const dbPath = path.join(__dirname, 'database.sqlite'); // replace 'database.sqlite' with your actual DB file name
 
 async function resetDatabase() {
   try {
     if (fs.existsSync(dbPath)) {
       fs.unlinkSync(dbPath);
       console.log('Deleted existing database file.');
     } else {
       console.log('No existing database file found.');
     }
 
     // Re-sync Sequelize models (creates fresh tables)
     await sequelize.sync({ force: true });
     console.log('Database synced (all tables created).');
     process.exit(0);
   } catch (error) {
     console.error('Error resetting database:', error);
     process.exit(1);
   }
 }
 
 resetDatabase();
 