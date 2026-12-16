const database = db.getSiblingDB("serverMonitor");
database.dropDatabase();

database.createCollection("activities");
database.activities.insertOne({ name: "initialCreation" });
