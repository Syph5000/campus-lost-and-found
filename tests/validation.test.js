const { validateItem, validateClaimMessage } = require('../utils/validators');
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
