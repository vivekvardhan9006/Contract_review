const cron = require('node-cron');
const Analysis = require('./models/Analysis');

// Run every hour to check for expired contracts
const startCronJobs = () => {
  cron.schedule('0 * * * *', async () => {
    try {
      console.log('🔄 Running cron job: Checking for expired Pending Review contracts');
      
      // Calculate the date 48 hours ago
      const expirationDate = new Date(Date.now() - 48 * 60 * 60 * 1000);
      
      const result = await Analysis.updateMany(
        { 
          status: 'Pending Review',
          reviewRequestedAt: { $lt: expirationDate }
        },
        { 
          $set: { status: 'Expired' } 
        }
      );
      
      if (result.modifiedCount > 0) {
        console.log(`✅ Auto-expired ${result.modifiedCount} contract(s).`);
      }
    } catch (error) {
      console.error('❌ Error in auto-expiry cron job:', error);
    }
  });
  console.log('🕒 Cron jobs initialized.');
};

module.exports = { startCronJobs };
