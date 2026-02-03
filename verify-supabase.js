
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Read .env manually
const envPath = path.resolve(__dirname, '.env');
let envContent = '';
try {
    envContent = fs.readFileSync(envPath, 'utf8');
} catch (e) {
    console.error('Error reading .env:', e.message);
    process.exit(1);
}

const envVars = {};
envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
        envVars[key.trim()] = value.trim();
    }
});

const supabaseUrl = envVars.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = envVars.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('Testing connection to:', supabaseUrl);
console.log('Key prefix:', supabaseKey ? supabaseKey.substring(0, 15) + '...' : 'undefined');

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
    try {
        console.log('Attempting to fetch from a non-existent table to force network check...');
        const { data, error } = await supabase.from('__test_connection_check__').select('*').limit(1);

        // If we get an error about table not found (PGRST204, 42P01) or 404, it means we connected successfully!
        // If we get 401 / Invalid API Key, then credentials are wrong.

        if (error) {
            console.log('Received error code:', error.code, 'Message:', error.message);
            if (error.code === 'PGRST204' || error.message.includes('relation') || error.message.includes('not found') || error.code === '42P01') {
                console.log('Connection successful! (Connected to Supabase but table not found, which is expected)');
            } else if (error.message.includes('Invalid API key') || error.code === '401' || error.message.includes('JWT')) {
                console.error('CRITICAL: Invalid API Key. Please check your credentials.');
                process.exit(1);
            } else {
                // Other errors usually mean connection is okay but query failed (e.g. permission denied)
                console.log('Connection successful! (Received expected database error)');
            }
        } else {
            console.log('Connection successful! (Surprisingly, the table existed?)');
        }
    } catch (err) {
        console.error('Unexpected error:', err.message);
        if (err.message.includes('apikey') || err.message.includes('auth')) {
            console.error('Likely valid network connection but credential issue.');
        }
    }
}

testConnection();
