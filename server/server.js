require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connect = require('./config/db');
const authRoutes = require('./routes/auth');
const docRoutes = require('./routes/documents');
const workflowRoutes = require('./routes/workflow');
const startRetentionJob = require('./jobs/retentionJob');

const app = express();
const frontend=process.env.VITE_FRONTEND_URL

  app.use(cors({
  origin: frontend, 
  credentials: true
}));

app.use(express.json());

connect(process.env.MONGO_URI)
  .then(()=> console.log('Mongo connected'))
  .catch(err=> console.error('DB connect err', err));

  app.get("/",(req,res)=>{
    res.json("Hello world")
  })


app.use('/api/auth', authRoutes);
app.use('/api/documents', docRoutes);
app.use('/api/workflow', workflowRoutes);

startRetentionJob();

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
