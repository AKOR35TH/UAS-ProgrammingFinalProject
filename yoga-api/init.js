const { exec } = require('child_process');
const fs = require('fs');
require('dotenv').config();

/**
 * Initialization script for Yoga API
 * Sets up environment, database, and runs migrations
 */
class YogaAPIInitializer {
    constructor() {
        this.envFile = '.env';
        this.envExampleFile = '.env.example';
    }

    async initialize() {
        console.log('🎯 Yoga API Initialization Started\n');

        // Step 1: Check and create .env file
        await this.setupEnvironment();

        // Step 2: Install dependencies
        await this.installDependencies();

        // Step 3: Setup Prisma and database
        await this.setupDatabase();

        // Step 4: Generate Prisma client
        await this.generatePrismaClient();

        console.log('\n✅ Initialization completed successfully!');
        console.log('\n📋 Next steps:');
        console.log('1. Start the server: npm run dev');
        console.log('2. Test the API: node verify_api.js');
        console.log('3. Access API documentation');
    }

    setupEnvironment() {
        console.log('🔧 Setting up environment...');

        if (!fs.existsSync(this.envFile)) {
            if (fs.existsSync(this.envExampleFile)) {
                fs.copyFileSync(this.envExampleFile, this.envFile);
                console.log('✅ .env file created from .env.example');
            } else {
                console.log('⚠️ .env.example not found. Creating basic .env file...');
                fs.writeFileSync(this.envFile,
                    'DATABASE_URL="file:./dev.db"\n' +
                    'JWT_SECRET="your_super_secret_jwt_key_change_this_in_production"\n' +
                    'JWT_EXPIRES_IN="1d"\n' +
                    'PORT=3333\n' +
                    'NODE_ENV=development\n'
                );
            }
        } else {
            console.log('✅ .env file already exists');
        }

        return Promise.resolve();
    }

    installDependencies() {
        console.log('📦 Installing dependencies...');

        return new Promise((resolve, reject) => {
            exec('npm install', (error, stdout, stderr) => {
                if (error) {
                    console.error('❌ Error installing dependencies:', error);
                    reject(error);
                } else {
                    console.log('✅ Dependencies installed successfully');
                    resolve();
                }
            });
        });
    }

    setupDatabase() {
        console.log('🗄️ Setting up database...');

        return new Promise((resolve, reject) => {
            exec('npx prisma migrate dev --name init', (error, stdout, stderr) => {
                if (error) {
                    console.error('❌ Error setting up database:', error);
                    reject(error);
                } else {
                    console.log('✅ Database setup completed');
                    resolve();
                }
            });
        });
    }

    generatePrismaClient() {
        console.log('⚙️ Generating Prisma client...');

        return new Promise((resolve, reject) => {
            exec('npx prisma generate', (error, stdout, stderr) => {
                if (error) {
                    console.error('❌ Error generating Prisma client:', error);
                    reject(error);
                } else {
                    console.log('✅ Prisma client generated');
                    resolve();
                }
            });
        });
    }
}

// Run initialization if script is executed directly
if (require.main === module) {
    const initializer = new YogaAPIInitializer();
    initializer.initialize().catch(error => {
        console.error('❌ Initialization failed:', error);
        process.exit(1);
    });
}

module.exports = YogaAPIInitializer;