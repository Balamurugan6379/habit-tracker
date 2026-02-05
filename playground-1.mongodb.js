// MongoDB Playground - starter queries
// Use the MongoDB extension's Run button to execute.

use('dailyhabits');

// Show databases
db.adminCommand({ listDatabases: 1 });

// List collections in current DB
db.getCollectionNames();

// Example: find up to 5 documents in 'users' collection
db.getCollection('users').find({}).limit(5).toArray();

