const fs = require('node:fs');
const path = require('node:path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

module.exports = async function reset() {
    const env = process.env;
    if (env.NODE_ENV !== 'test' || env.DB_NAME !== 'campus_lost_found_test' ||
        !['localhost', '127.0.0.1'].includes(env.DB_HOST)) {
        throw new Error('Refusing to reset a non-test database');
    }

    // Do not execute the development CREATE DATABASE or USE statements.
    const schema = fs.readFileSync(path.join(__dirname, '../../db/schema.sql'), 'utf8');
    const tables = ['users', 'items', 'claims'];
    const definitions = tables.map(name => {
        const prefix = 'CREATE TABLE IF NOT EXISTS `' + name + '` (';
        const sql = schema.split(';').map(s => s.trim()).find(s => s.startsWith(prefix));
        if (!sql || !sql.endsWith('COLLATE=utf8mb4_unicode_ci')) {
            throw new Error('Unexpected schema definition for ' + name);
        }
        return sql;
    });
    const db = await mysql.createConnection({
        host: env.DB_HOST, port: Number(env.DB_PORT), user: env.DB_USER,
        password: env.DB_PASSWORD, database: env.DB_NAME, multipleStatements: false
    });
    try {
        const [[row]] = await db.query('SELECT DATABASE() AS dbName');
        if (row.dbName !== 'campus_lost_found_test') throw new Error('Wrong active database');
        await db.query('DROP TABLE IF EXISTS claims');
        await db.query('DROP TABLE IF EXISTS items');
        await db.query('DROP TABLE IF EXISTS users');
        for (const sql of definitions) await db.query(sql);

        const hash = await bcrypt.hash('test-password', 10);
        await db.query('INSERT INTO users (id, full_name, student_id, email, password, role) VALUES ?', [[
            [1, 'Lab Alpha', 'LAB-001', 's1@example.test', hash, 'student'],
            [2, 'Lab Beta', 'LAB-002', 's2@example.test', hash, 'student'],
            [3, 'Lab Gamma', 'LAB-003', 'a1@example.test', hash, 'admin'],
            [4, 'Lab Delta', 'LAB-004', 's3@example.test', hash, 'student']
        ]]);
        await db.query(`INSERT INTO items
            (id,user_id,title,description,category,location,date_lost_found,item_type,status)
            VALUES (7,1,'LabBlue Bag','Blue zipper bag','Personal Items','Lab East',CURDATE(),'lost','lost'),
                   (12,2,'LabBlue Cap','Blue fabric cap','Clothing','Lab West',CURDATE(),'found','found')`);
    } finally {
        await db.end();
    }
};
