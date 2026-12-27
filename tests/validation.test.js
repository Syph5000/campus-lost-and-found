const { validateItem, validateClaimMessage, validateRegistration } = require('../utils/validators');
const report = require('./helpers/report');
const validate = body => validateItem(body, { needType: true });

describe('Report and claim rules from Lab 1.1', () => {
    it.each([
        [2, ['Item name must be at least 3 characters.']],
        [3, []],
        [150, []],
        [151, ['Item name must be 150 characters or fewer.']]
    ])('TC-10/11/20 title length %i', (length, errors) => {
        const title = 'A'.repeat(length);
        const result = validate(report(title));
        expect(result.errors).toEqual(errors);
        if (!errors.length) expect(result.values.title).toBe(title);
    });

    it('TC-09 requires a nonblank title', () => {
        expect(validate(report('   ')).errors).toEqual(['Item name is required.']);
    });
    it('TC-18 preserves an apostrophe and trims outer spaces', () => {
        const result = validate(report(" O'Brien "));
        expect(result.errors).toEqual([]);
        expect(result.values.title).toBe("O'Brien");
    });
    it('TC-20 rejects a short description', () => {
        expect(validate({ ...report(), description: 'Blue' }).errors)
            .toEqual(['Description must be at least 10 characters.']);
    });
    it('TC-20 rejects a two-character location', () => {
        expect(validate({ ...report(), location: 'AB' }).errors)
            .toEqual(['Location must be at least 3 characters.']);
    });
    it('TC-20 requires a report date', () => {
        expect(validate({ ...report(), date_lost_found: '' }).errors)
            .toEqual(['Date lost or found is required.']);
    });
    it('TC-20 rejects short ownership proof', () => {
        expect(validateClaimMessage('Mine').errors)
            .toEqual(['Your proof of ownership must be at least 10 characters.']);
    });
});

describe('IN-05 registration password byte limit', () => {
    it.each([
        ['ASCII 72', 'a1' + 'x'.repeat(70), true],
        ['ASCII 73', 'a1' + 'x'.repeat(71), false],
        ['UTF-8 72', 'a1' + '\u00e9'.repeat(35), true],
        ['UTF-8 73', 'a1' + '\u00e9'.repeat(35) + 'x', false]
    ])('%s bytes', (_, password, valid) => {
        const { errors } = validateRegistration({
            full_name: 'Lab Test', student_id: 'LAB-006', email: 'lab@example.test',
            password, confirm_password: password
        });
        expect(errors).toEqual(valid ? [] : ['Password must be 72 UTF-8 bytes or fewer.']);
    });
});
