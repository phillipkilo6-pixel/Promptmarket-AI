import React, { useState } from 'react'
import AdCard from './components/AdCard'
import PostModal from './components/PostModal'
import SocialShare from './components/SocialShare'


const SAMPLE_ADS = [
  { id: 1, title: 'High-ROI Sales Prompt', desc: 'GPT prompt to boost conversions', price: 9, author: 'SaleSam', time: '2h ago' },
  { id: 2, title: 'Cold Email Generator', desc: 'Generate cold emails that convert', price: 5, author: 'MailerMax', time: '1d ago' },
  { id: 3, title: 'SEO Keyword Prompts', desc: 'Find long-tail keywords quickly', price: 7, author: 'SeoSage', time: '3d ago' },
]


export default function App() {
  const [ads, setAds] = useState(SAMPLE_ADS)
  const [showPost, setShowPost] = useState(false)


  r