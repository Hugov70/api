import mongoose from 'mongoose';

const connectDatabase = () => {
  console.log('Wait connect to the database');

  mongoose.connect(process.env.MONGODB_URI).then(() => console.log('MongoDB ATLAS Connectd')).catch((error) => console.log(error));
};

export default connectDatabase;
