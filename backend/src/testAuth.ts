import express from 'express';
import prisma from './config/db.js';
import authRoutes from './routes/authRoutes.js';

// Setup a test server
const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

const PORT = 5999;
const BASE_URL = `http://localhost:${PORT}/api/auth`;

async function runTests() {
  const server = app.listen(PORT, async () => {
    console.log(`[test]: Test server started at ${BASE_URL}`);

    try {
      // Clear database test users first to avoid conflict on registration
      await prisma.user.deleteMany({
        where: {
          email: {
            in: ['teststudent@library.com', 'testlibrarian@library.com']
          }
        }
      });

      console.log('\n--- 1. Testing Registration (F01) ---');
      const regRes = await fetch(`${BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Test Student',
          email: 'teststudent@library.com',
          password: 'Password123'
        })
      });
      const regData = await regRes.json() as any;
      console.log(`Status: ${regRes.status}`);
      console.log('Result:', regData);
      if (regRes.status !== 201) throw new Error('Registration failed');

      console.log('\n--- 2. Testing Login (F02) ---');
      const loginRes = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'teststudent@library.com',
          password: 'Password123'
        })
      });
      const loginData = await loginRes.json() as any;
      console.log(`Status: ${loginRes.status}`);
      console.log('Result:', loginData);
      if (loginRes.status !== 200 || !loginData.token) throw new Error('Student login failed');
      const studentToken = loginData.token;

      console.log('\n--- 3. Testing RBAC Verification - Blocked Student (F03) ---');
      const rbacStudentRes = await fetch(`${BASE_URL}/librarian-only`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${studentToken}`
        }
      });
      const rbacStudentData = await rbacStudentRes.json() as any;
      console.log(`Status: ${rbacStudentRes.status}`);
      console.log('Result:', rbacStudentData);
      if (rbacStudentRes.status !== 403) throw new Error('RBAC failed: Student was not blocked from Librarian path');

      console.log('\n--- 4. Testing Profile Fetching (/me) ---');
      const meRes = await fetch(`${BASE_URL}/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${studentToken}`
        }
      });
      const meData = await meRes.json() as any;
      console.log(`Status: ${meRes.status}`);
      console.log('Result:', meData);
      if (meRes.status !== 200 || meData.user.email !== 'teststudent@library.com') throw new Error('Profile fetch failed');

      console.log('\n--- 5. Testing Librarian Authentication ---');
      // Login with seed librarian
      const libLoginRes = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'librarian@library.com',
          password: 'Librarian123!'
        })
      });
      const libLoginData = await libLoginRes.json() as any;
      console.log(`Status: ${libLoginRes.status}`);
      if (libLoginRes.status !== 200 || !libLoginData.token) throw new Error('Librarian login failed');
      const librarianToken = libLoginData.token;

      console.log('\n--- 6. Testing RBAC Verification - Allowed Librarian (F03) ---');
      const rbacLibRes = await fetch(`${BASE_URL}/librarian-only`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${librarianToken}`
        }
      });
      const rbacLibData = await rbacLibRes.json() as any;
      console.log(`Status: ${rbacLibRes.status}`);
      console.log('Result:', rbacLibData);
      if (rbacLibRes.status !== 200) throw new Error('RBAC failed: Librarian blocked from Librarian path');

      console.log('\n✅ All Phase 1 Auth and RBAC tests passed successfully!');
    } catch (err: any) {
      console.error('\n❌ Test execution failed:', err.message);
      process.exitCode = 1;
    } finally {
      server.close(() => {
        console.log('\n[test]: Test server shut down.');
        process.exit();
      });
    }
  });
}

runTests();
