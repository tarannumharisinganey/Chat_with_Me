# CHAT-WITH-ME - Chat Application 

## Installation Guide

Both should be installed and make sure mongodb is running.
### Installation


```shell

cd chat-app-react-nodejs
```
Now rename env files from .env.example to .env
```shell
cd public
mv .env.example .env
cd ..
cd server
mv .env.example .env
cd ..
```

Now install the dependencies
```shell
cd server
yarn
cd ..
cd public
yarn
```
We are almost done, Now just start the development server.

For Frontend.
```shell
cd public
yarn start
```
For Backend.

Open another terminal in folder, Also make sure mongodb is running in background.
```shell
cd server
yarn start
```
Done! Now open localhost:3000 in your browser.

## 📸 Screenshots
### login
![login](images\p1.png)
### Avatar
![Avatar](images\p2.png)

### home
![home](images\p3.png)

### Chat Interface
![Chat Interface](images\p4.png)
