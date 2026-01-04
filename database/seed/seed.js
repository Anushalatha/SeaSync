// Fake MongoDB seed script for local demo/testing
// Usage:
//   1) Set MONGO_URI to your Mongo connection string (e.g. mongodb://localhost:27017/seasync)
//   2) Run: node database/seed/seed.js
//
// NOTE: This creates demo collections and inserts mock documents for:
// - users
// - rescues
// - fisheriesForecasts
// - biodiversitySightings

const { MongoClient } = require('mongodb');

const DEFAULT_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/seasync';

async function main() {
  const client = new MongoClient(DEFAULT_URI, { ignoreUndefined: true });
  await client.connect();
  const db = client.db();

  console.log(`Connected to ${DEFAULT_URI}`);

  // USERS
  const users = db.collection('users');
  await users.deleteMany({});
  await users.insertMany([
    {
      _id: 'u_demo_bio',
      name: 'Demo User',
      email: 'demo@marine.com',
      role: 'marine_biologist',
      provider: 'email',
      createdAt: new Date(),
    },
    {
      _id: 'u_admin',
      name: 'Admin User',
      email: 'admin@marine.com',
      role: 'admin',
      provider: 'email',
      createdAt: new Date(),
    },
    {
      _id: 'u_phone',
      name: 'Phone User',
      phone: '+91-9876543210',
      role: 'fisherman',
      provider: 'phone',
      createdAt: new Date(),
    },
  ]);
  console.log('Seeded users');

  // RESCUE CASES
  const rescues = db.collection('rescues');
  await rescues.deleteMany({});
  await rescues.insertMany([
    {
      caseId: 'RC-001',
      species: 'Whale Shark',
      severity: 'High',
      location: { description: 'Bay of Bengal, 15.2km from coast' },
      reportedBy: 'Fisherman Kumar',
      status: 'Active',
      volunteers: 8,
      description: 'Large whale shark caught in fishing net, showing distress signs',
      createdAt: new Date(),
    },
    {
      caseId: 'RC-002',
      species: 'Sea Turtle',
      severity: 'Medium',
      location: { description: 'Goa Coast, Anjuna Beach' },
      reportedBy: 'Tourist Sarah M.',
      status: 'Team Assigned',
      volunteers: 3,
      description: 'Injured sea turtle found on beach with plastic debris',
      createdAt: new Date(),
    },
  ]);
  console.log('Seeded rescues');

  // FISHERIES FORECASTS (mock Prophet output simplified)
  const fisheriesForecasts = db.collection('fisheriesForecasts');
  await fisheriesForecasts.deleteMany({});
  await fisheriesForecasts.insertOne({
    scope: 'total_capture',
    model: 'Prophet',
    generatedAt: new Date(),
    points: [
      { ds: '2025-01-01', yhat: 2200, yhat_lower: 1900, yhat_upper: 2500 },
      { ds: '2026-01-01', yhat: 2400, yhat_lower: 2050, yhat_upper: 2700 },
      { ds: '2027-01-01', yhat: 2600, yhat_lower: 2200, yhat_upper: 2950 },
      { ds: '2028-01-01', yhat: 2750, yhat_lower: 2300, yhat_upper: 3100 },
      { ds: '2029-01-01', yhat: 2950, yhat_lower: 2400, yhat_upper: 3300 },
      { ds: '2030-01-01', yhat: 3100, yhat_lower: 2550, yhat_upper: 3450 },
    ],
  });
  console.log('Seeded fisheriesForecasts');

  // BIODIVERSITY SIGHTINGS
  const sightings = db.collection('biodiversitySightings');
  await sightings.deleteMany({});
  await sightings.insertMany([
    {
      species: 'Green Sea Turtle',
      scientificName: 'Chelonia mydas',
      confidence: 0.87,
      coords: { lat: 15.2993, lng: 74.1240 },
      reportedAt: new Date(),
    },
    {
      species: 'Whale Shark',
      scientificName: 'Rhincodon typus',
      confidence: 0.92,
      coords: { lat: 19.0760, lng: 72.8777 },
      reportedAt: new Date(),
    },
  ]);
  console.log('Seeded biodiversitySightings');

  await client.close();
  console.log('Done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


