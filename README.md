# Developing with Docker
This demo app shows a simple user profile app set up docker compose file.


## Technologies
- Docker
- Node.js
- MongoDB (docker)
- MongoExpress (docker)


Step 1: Start app

    docker-compose -f mongo.yaml up

Step 2: in mongo-express ui (localhost:8081) create user-accounts, and add collection users
Step 3: start node 

    node start

Step 4: access node
    
    http://localhost:8080  
