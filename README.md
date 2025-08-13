# Developing with Docker
This demo app shows a simple user profile app that has been dockerised and used to build an image


## Technologies
- Docker
- Node.js


Step 1: Build image

    docker build -t my-app:1.0 .

Step 2.1: Run image

    docker run my-app:1.0

Step 2.2: Or Run image in debug
    
    docker exec -it <id> /bin/bash
