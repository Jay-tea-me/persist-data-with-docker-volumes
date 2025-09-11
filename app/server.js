let express = require('express');
let path = require('path');
let fs = require('fs');
let MongoClient = require('mongodb').MongoClient;
let bodyParser = require('body-parser');
let app = express();

app.use(bodyParser.urlencoded({
  extended: true
}));
app.use(bodyParser.json());

app.get('/', function (req, res) {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get('/profile-picture', function (req, res) {
  let img = fs.readFileSync(path.join(__dirname, "images/profile-1.jpg"));
  res.writeHead(200, {'Content-Type': 'image/jpg' });
  res.end(img, 'binary');
});

// use when starting application locally with node command
let mongoUrlLocal = "mongodb://admin:password@localhost:27017";

// use when starting application as docker container, part of docker-compose
let mongoUrlDockerCompose = "mongodb://admin:password@mongodb";

// pass these options to mongo client connect request to avoid DeprecationWarning for current Server Discovery and Monitoring engine
let mongoClientOptions = { };

// "user-account" in demo with docker
let databaseName = "user-account";
let collectionName = "users";

app.get('/get-profile', async function (req, res) {
  let client;
  try {
    client = await MongoClient.connect(mongoUrlDockerCompose, mongoClientOptions);
    console.log("Connected to database");
    const db = client.db(databaseName);
    const myquery = { userid: 1 };
    let collection = await db.collection(collectionName);
    const result = await collection.findOne(myquery);
    console.log("fetched profile");
    console.log(result)
    if (!result) {
      res.send("Not found").status(404);
    }
    else res.send(result).status(200);
  } catch (err) {
    console.error('Error fetching profile:', err);
  } finally {
    if (client) {
      await client.close();
    }
  }
});

app.post('/update-profile', async function (req, res) {
  let userObj = req.body;
  
  // Connect to the db using local application or docker compose variable in connection properties
  let client;
  
  try {
    client = await MongoClient.connect(mongoUrlDockerCompose, mongoClientOptions);
    console.log("connected to database")
    let db = client.db(databaseName);
    userObj['userid'] = 1;
    let myquery = { userid: 1 };
    let newvalues = { $set: userObj };
    const result = await db.collection(collectionName).updateOne(
        myquery,
        newvalues,
        { upsert: true }
    );
    console.log(`Modified ${result.modifiedCount} document(s)`);
    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: userObj
    });

  } catch (err) {
    console.error("error updating profile");
    res.status(500).json({ error: 'Failed to update profile' });
  } finally {
    if (client) {
      await client.close();
    }
  }
});

app.listen(3000, function () {
  console.log("app listening on port 3000!");
});

