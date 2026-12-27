const request = require('supertest');
const app = require('../../app');

async function csrfFrom(agent, path) {
    const page = await agent.get(path).expect(200);
    const match = page.text.match(/name="_csrf"\s+value="([^"]+)"/);
    if (!match) throw new Error('Missing CSRF token at ' + path);
    return match[1];
}

async function loginAs(email, portal = 'student') {
    const agent = request.agent(app);
    const _csrf = await csrfFrom(agent, '/login?as=' + portal);
    await agent.post('/login').type('form')
        .send({ email, password: 'test-password', portal, _csrf })
        .expect(302).expect('Location', portal === 'admin' ? '/admin' : '/');
    return agent;
}

module.exports = { loginAs, csrfFrom };
