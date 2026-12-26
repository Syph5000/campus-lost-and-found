const request = require('supertest');
const app = require('../app');
const db = require('../config/db').promise();
const { loginAs, csrfFrom } = require('./helpers/session');
const report = require('./helpers/report');

afterAll(async () => { await db.end(); });

async function submit(title) {
    const agent = await loginAs('s1@example.test');
    const token = await csrfFrom(agent, '/report');
    return agent.post('/report').field('_csrf', token).field(report(title));
}

describe('Student reports and access rules', () => {
    it('TC-14 owner can open the edit form for report 7', async () => {
        const agent = await loginAs('s1@example.test');
        await agent.get('/items/7/edit').expect(200).expect(/value="LabBlue Bag"/);
    });
    it('TC-04 valid report redirects with 303 and saves once', async () => {
        const res = await submit('Lab12 Bag');
        expect(res.status).toBe(303);
        expect(res.headers.location).toBe('/my-reports');
        const [rows] = await db.execute('SELECT user_id,status FROM items WHERE title=?', ['Lab12 Bag']);
        expect(rows).toEqual([{ user_id: 1, status: 'lost' }]);
    });
    it('TC-18 invalid report retains Pe and saves nothing', async () => {
        const res = await submit('Pe');
        expect(res.status).toBe(400);
        expect(res.text).toContain('Item name must be at least 3 characters.');
        expect(res.text).toContain('value="Pe"');
        const [rows] = await db.execute('SELECT id FROM items WHERE title=?', ['Pe']);
        expect(rows).toHaveLength(0);
    });
    it('TC-18 guest is redirected to login', async () => {
        await request(app).get('/report').expect(302).expect('Location', '/login');
    });
    it('TC-07 another student cannot edit report 7', async () => {
        const agent = await loginAs('s2@example.test');
        await agent.get('/items/7/edit').expect(403).expect(/permission to change this report/);
    });
    it('TC-17 a student cannot open the admin dashboard', async () => {
        const agent = await loginAs('s1@example.test');
        await agent.get('/admin').expect(403).expect(/permission to view this page/);
    });
});
