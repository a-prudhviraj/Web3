#!/usr/bin/env node

const axios = require('axios');
require('dotenv').config({ path: '.env' });

async function testOpenRouterAPI() {
  console.log('🔑 Testing Open Router API directly...\n');

  const apiKey = process.env.OPEN_ROUTER_API_KEY;
  if (!apiKey) {
    console.error('❌ OPEN_ROUTER_API_KEY not found in environment');
    process.exit(1);
  }

  console.log('✅ API Key found:', apiKey.substring(0, 20) + '...');

  const client = axios.create({
    baseURL: 'https://openrouter.ai/api/v1',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'http://localhost:3000',
      'X-Title': 'Web3 AI Game Engine',
      'Content-Type': 'application/json',
    },
    timeout: 30000,
  });

  try {
    console.log('\n📡 Testing with model: meta-llama/llama-2-70b-chat');

    const response = await client.post('/chat/completions', {
      model: 'meta-llama/llama-2-70b-chat',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant. Respond with valid JSON only.'
        },
        {
          role: 'user',
          content: 'Generate a simple JSON object with title and description fields.'
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    console.log('✅ Response received!');
    console.log('Model:', response.data.model);
    console.log('Content:', response.data.choices[0].message.content.substring(0, 200) + '...');

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response?.status === 404) {
      console.error('\n⚠️ Model not found! Trying alternative models...\n');

      // Try claude-3-haiku
      try {
        console.log('📡 Testing with model: anthropic/claude-3-haiku');
        const response = await client.post('/chat/completions', {
          model: 'anthropic/claude-3-haiku',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful assistant.'
            },
            {
              role: 'user',
              content: 'Say hello!'
            }
          ],
          temperature: 0.7,
          max_tokens: 100,
        });
        console.log('✅ Claude 3 Haiku works!');
        console.log('Response:', response.data.choices[0].message.content);
      } catch (error2) {
        console.error('❌ Claude 3 Haiku also failed:', error2.message);
      }
    }
  }
}

testOpenRouterAPI();
