import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';

const Signup = () => {
  const { setToken } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [vibe, setVibe] = useState(0); // VibeGauge state

  useEffect(() => {
    // Example: animate VibeGauge dynamically
    const interval = setInterval(() => setVibe(Math.floor(Math.random() * 100)), 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if ('signup' !== '') {
        const res = await axios.post('/api/signup', { email, password });
        setToken(res.data.token);
      }
    } catch (error) { console.error(error); }
  };

  return (
    <motion.div
      className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-primary to-secondary p-6'
      initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
    >
      <h1 className='text-4xl font-bold text-white mb-8'>Signup</h1>

      { 'signup' !== '' ? (
        <motion.form
          onSubmit={handleSubmit}
          className='bg-card p-8 rounded-xl shadow-lg flex flex-col gap-4 w-full max-w-md'
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <input type='email' value={email} onChange={e => setEmail(e.target.value)} placeholder='Email' className='p-3 border rounded' />
          <input type='password' value={password} onChange={e => setPassword(e.target.value)} placeholder='Password' className='p-3 border rounded' />
          <motion.button type='submit' className='bg-accent text-white p-3 rounded font-semibold hover:bg-secondary transition-all' whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            Signup
          </motion.button>
        </motion.form>
      ) : (
        <div className='text-white text-center'>
          <p>VibeGauge: {vibe}%</p>
          <motion.div
            className='w-64 h-8 bg-white rounded-full mt-4 overflow-hidden'
            initial={{ width: 0 }}
            animate={{ width: \\%\ }}
            transition={{ duration: 1 }}
          >
            <div className='h-full bg-accent'></div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Signup;
