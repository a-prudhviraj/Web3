#!/usr/bin/env node

const axios = require('axios');

async function testGameGeneration() {
  console.log('🧪 Testing game generation API...\n');

  try {
    console.log('📝 Sending request to POST /api/games/generate');
    console.log('Concept: "A simple puzzle game"\n');

    const startTime = Date.now();
    const response = await axios.post('http://localhost:3002/api/games/generate', {
      concept: 'A simple puzzle game where players match colored blocks to earn tokens'
    }, {
      timeout: 120000 // 2 minutes timeout
    });

    const duration = Date.now() - startTime;

    console.log(`✅ Response received after ${duration}ms\n`);
    console.log('Response Status:', response.status);
    console.log('Response Body:', JSON.stringify(response.data, null, 2));

    if (response.data.game) {
      const game = response.data.game;
      console.log('\n📊 Game Details:');
      console.log('- ID:', game.id);
      console.log('- Status:', game.status);
      if (game.error) console.log('- Error:', game.error);
      if (game.design) {
        console.log('- Design Title:', game.design.title);
        console.log('- Genre:', game.design.genre);
        console.log('- Mechanics:', game.design.mechanics?.length || 0, 'mechanics');
      }
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response Status:', error.response.status);
      console.error('Response Data:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

testGameGeneration();
