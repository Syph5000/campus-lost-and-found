const request = require('supertest');
const app = require('../app');
const db = require('../config/db').promise();
const { loginAs, csrfFrom } = require('./helpers/session');
const items = require('../models/itemModel');
const claims = require('../models/claimModel');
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

describe('IN-01 administrator-only deletion', () => {
    it.each([
        ['s1@example.test', 'student', 'returned', 403, 1],
        ['s2@example.test', 'student', 'claimed', 403, 1],
        ['a1@example.test', 'admin', 'lost', 302, 1],
        ['a1@example.test', 'admin', 'returned', 302, 0],
        ['a1@example.test', 'admin', 'claimed', 302, 0]
    ])('%s deleting a %s portal fixture with status %s', async (email, portal, status, code, remaining) => {
        const [row] = await db.execute(
            'INSERT INTO items (user_id,title,description,category,location,date_lost_found,item_type,status) VALUES (1,?,?,?,?,CURDATE(),?,?)',
            ['Deletion fixture', 'Blue zipper bag', 'Personal Items', 'Lab East', status === 'claimed' ? 'found' : 'lost', status]
        );
        try {
            const agent = await loginAs(email, portal);
            const _csrf = await csrfFrom(agent, '/report');
            const path = '/items/' + row.insertId;
            const response = await agent.post(path + '/delete').type('form').send({ _csrf }).expect(code);
            if (code === 302) expect(response.headers.location).toBe(remaining ? path : '/admin/items');
            const [rows] = await db.execute('SELECT id FROM items WHERE id = ?', [row.insertId]);
            expect(rows).toHaveLength(remaining);
        } finally {
            await db.execute('DELETE FROM items WHERE id = ?', [row.insertId]);
        }
    });
});

describe('Inspection regressions', () => {
    it('IN-03 student home and My Reports render with the seeded account', async () => {
        const agent = await loginAs('s1@example.test');
        await agent.get('/').expect(200).expect(/Recent Items/);
        const page = await agent.get('/my-reports').expect(200);
        expect(page.text).toContain('LabBlue Bag');
        expect(page.text).not.toContain('LabBlue Cap');
    });

    it('IN-04 recent reports respect the supplied limit', async () => {
        expect(await items.listRecent(1)).toHaveLength(1);
        expect(await items.listRecent(2)).toHaveLength(2);
    });

    it('IN-07 status query still filters on report type', async () => {
        const agent = await loginAs('s1@example.test');
        const page = await agent.get('/items?status=found').expect(200);
        expect(page.text).toContain('LabBlue Cap');
        expect(page.text).not.toContain('LabBlue Bag');
    });

    it('IN-08 the admin portal refuses student accounts', async () => {
        const agent = request.agent(app);
        const _csrf = await csrfFrom(agent, '/login?as=admin');
        await agent.post('/login').type('form').send({
            email: 's1@example.test', password: 'test-password', portal: 'admin', _csrf
        }).expect(403);
    });

    it('IN-08 claim decisions preserve permissions, competing claims and finality', async () => {
        const [item] = await db.execute(
            'INSERT INTO items (user_id,title,description,category,location,date_lost_found,item_type,status) VALUES (1,?,?,?,?,CURDATE(),?,?)',
            ['Claim fixture', 'Blue zipper bag', 'Personal Items', 'Lab East', 'found', 'found']
        );
        const itemId = item.insertId;
        try {
            const ids = [];
            for (const claimant of [2, 3, 4]) {
                const [result] = await db.execute(
                    'INSERT INTO claims (item_id,claimant_id,message) VALUES (?,?,?)',
                    [itemId, claimant, 'Test ownership detail']
                );
                ids.push(result.insertId);
            }
            const allow = () => true;
            expect(await claims.review(ids[0], 'approve', () => false)).toEqual({ outcome: 'forbidden' });
            expect(await claims.review(ids[0], 'reject', allow)).toEqual({ outcome: 'ok', itemId });
            const [afterReject] = await db.execute('SELECT status FROM claims WHERE item_id = ? ORDER BY id', [itemId]);
            expect(afterReject.map(row => row.status)).toEqual(['rejected', 'pending', 'pending']);
            expect(await claims.review(ids[1], 'approve', allow)).toEqual({ outcome: 'ok', itemId });
            expect(await claims.review(ids[2], 'approve', allow)).toEqual({ outcome: 'closed', itemId });
            const [rows] = await db.execute('SELECT status FROM claims WHERE item_id = ? ORDER BY id', [itemId]);
            expect(rows.map(row => row.status)).toEqual(['rejected', 'approved', 'rejected']);
            expect((await items.findById(itemId)).status).toBe('claimed');
        } finally {
            await db.execute('DELETE FROM items WHERE id = ?', [itemId]);
        }
    });
});
