# User Management Dynamic Website

This is a dynamic website built with React (frontend) and Node.js/Express (backend) using MongoDB Atlas for the database. Users can be viewed, added, and deleted.

## Project Structure
- `/frontend`: React frontend application created with Vite.
- `/backend`: Node.js backend using Express and Mongoose.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account (or a local MongoDB instance)

### Environment Variables

#### Backend
Create `.env` inside `/backend` with the following:
```
PORT=5000
MONGODB_URI=<Your MongoDB Atlas Connection String>
```

#### Frontend
Create `.env` inside `/frontend` with the following:
```
VITE_API_URL=http://localhost:5000/api
```
*(In production, replace this with the URL of your deployed backend API)*

### Running locally
1. **Start the backend:**
   ```bash
   cd backend
   npm install
   npm start # Or `node server.js`
   ```

2. **Start the frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## Deployment Guide

### Deploying to AWS (Amazon Web Services)

AWS offers a few ways to deploy an application. We'll use **AWS Elastic Beanstalk** or **EC2** for the backend, and **AWS S3** + **CloudFront** for the frontend. Another straightforward approach is using **AWS Amplify** for frontend and backend.

**Using AWS EC2 / S3:**

1. **Deploy Backend (EC2):**
   - Launch an Ubuntu EC2 instance on AWS.
   - SSH into the instance and install Node.js and Git.
   - Clone your repository to the EC2 instance.
   - Inside the `backend` folder, run `npm install`.
   - Set the `MONGODB_URI` environment variable.
   - Install a process manager like PM2 (`npm install -g pm2`) and start the backend: `pm2 start server.js`.
   - Open your security groups to allow inbound traffic on port `5000` (or proxy via Nginx on port `80`/`443`).

2. **Deploy Frontend (AWS S3 + CloudFront):**
   - In the `frontend` folder, update the `.env` file so `VITE_API_URL` points to your EC2 instance's IP/Domain (e.g., `http://<ec2-ip>:5000/api`).
   - Run `npm run build` to create the static assets in the `dist` folder.
   - Create an S3 Bucket and enable "Static website hosting".
   - Upload the contents of the `dist` folder to your S3 bucket.
   - For better performance and HTTPS, create an AWS CloudFront distribution pointing to the S3 bucket URL.

---

### Deploying to Azure

Azure makes it simple using **Azure App Service** and **Azure Static Web Apps**.

1. **Deploy Backend (Azure App Service):**
   - Go to the Azure Portal and create a new **Web App**.
   - Choose **Node.js** as the runtime stack.
   - Once created, go to **Configuration** -> **Application settings** and add your `MONGODB_URI` variable.
   - In the "Deployment Center", link your GitHub repository.
   - Set up the deployment so Azure automatically pulls and builds the `backend` folder. Azure App Service will run `npm install` and start the server.

2. **Deploy Frontend (Azure Static Web Apps):**
   - In the Azure Portal, search for and create an **Azure Static Web App**.
   - Connect it to your GitHub repository.
   - Configure the build details: 
     - App location: `/frontend`
     - Output location: `dist`
   - In the **Configuration** section of your Static Web App, set the `VITE_API_URL` to point to the URL of the App Service you created in step 1.
   - Azure will set up a GitHub Actions workflow that automatically builds and deploys your React frontend on every push.
