const pool = require('../config/db').promise();

async function hasPending(itemId, claimantId) {
    const [rows] = await pool.execute(
        `SELECT id FROM claims
         WHERE item_id = ? AND claimant_id = ? AND status = 'pending'`,
        [itemId, claimantId]
    );
    return rows.length > 0;
}

async function create({ itemId, claimantId, message }) {
    await pool.execute(
        'INSERT INTO claims (item_id, claimant_id, message) VALUES (?, ?, ?)',
        [itemId, claimantId, message]
    );
}

async function listForItem(itemId) {
    const [rows] = await pool.execute(
        `SELECT claims.id, claims.message, claims.status, claims.created_at,
                claims.decision_note,
                users.full_name, users.student_id, users.email
         FROM claims
         JOIN users ON claims.claimant_id = users.id
         WHERE claims.item_id = ?
         ORDER BY claims.created_at DESC, claims.id DESC`,
        [itemId]
    );
    return rows;
}

async function latestByClaimant(itemId, claimantId) {
    const [rows] = await pool.execute(
        `SELECT id, status FROM claims
         WHERE item_id = ? AND claimant_id = ?
         ORDER BY id DESC LIMIT 1`,
        [itemId, claimantId]
    );
    return rows[0] || null;
}

async function listByClaimant(claimantId) {
    const [rows] = await pool.execute(
        `SELECT claims.id, claims.item_id, claims.message, claims.status,
                claims.created_at, claims.decision_note,
                items.title AS item_title,
                owner.full_name AS owner_name,
                owner.email AS owner_email
         FROM claims
         JOIN items ON claims.item_id = items.id
         JOIN users owner ON items.user_id = owner.id
         WHERE claims.claimant_id = ?
         ORDER BY claims.created_at DESC, claims.id DESC`,
        [claimantId]
    );
    return rows;
}

async function lockClaim(connection, claimId) {
    const [rows] = await connection.execute(
        `SELECT claims.id, claims.item_id, claims.status,
                items.user_id AS owner_id, items.status AS item_status
         FROM claims
         JOIN items ON claims.item_id = items.id
         WHERE claims.id = ?
         FOR UPDATE`,
        [claimId]
    );
    return rows[0];
}

async function applyDecision(connection, claim, decision, note) {
    if (decision === 'approve') {
        await connection.execute(
            `UPDATE claims SET status = 'approved', decision_note = ? WHERE id = ?`,
            [note, claim.id]
        );
        await connection.execute(
            `UPDATE claims SET status = 'rejected'
             WHERE item_id = ? AND id <> ? AND status = 'pending'`,
            [claim.item_id, claim.id]
        );
        await connection.execute(
            `UPDATE items SET status = 'claimed' WHERE id = ?`, [claim.item_id]
        );
    } else {
        await connection.execute(
            `UPDATE claims SET status = 'rejected', decision_note = ? WHERE id = ?`,
            [note, claim.id]
        );
    }
}

// Approve or reject one claim inside a transaction.
// canManage(ownerId) decides whether the current user may review it.
// Returns { outcome: 'not_found' | 'forbidden' | 'closed' | 'ok', itemId }
async function review(claimId, decision, canManage, note = null) {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const claim = await lockClaim(connection, claimId);
        if (!claim) {
            await connection.rollback();
            return { outcome: 'not_found' };
        }

        if (!canManage(claim.owner_id)) {
            await connection.rollback();
            return { outcome: 'forbidden' };
        }

        const itemIsOpen = claim.item_status === 'lost' || claim.item_status === 'found';

        if (claim.status !== 'pending' || !itemIsOpen) {
            await connection.rollback();
            return { outcome: 'closed', itemId: claim.item_id };
        }

        await applyDecision(connection, claim, decision, note);
        await connection.commit();
        return { outcome: 'ok', itemId: claim.item_id };
    } catch (error) {
        await connection.rollback().catch(() => {});
        throw error;
    } finally {
        connection.release();
    }
}

module.exports = {
    hasPending, create, listForItem, latestByClaimant, listByClaimant,
    review
};
