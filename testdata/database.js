const database = db.getSiblingDB("serverMonitor");
database.dropDatabase();

database.createCollection("activities");
database.activities.insertOne({ name: "initialCreation" });

database.createCollection("jobs");
database.jobs.insertOne({ name: "initialCreation" });

database.createCollection("servers");
database.servers.insertOne({ name: "initialCreation" });
