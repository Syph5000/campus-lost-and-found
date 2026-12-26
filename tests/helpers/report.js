module.exports = function report(title = 'LabBlue Bag') {
    return {
        title, description: 'Blue zipper bag', location: 'Lab East',
        category: 'Personal Items', item_type: 'lost',
        date_lost_found: new Date().toISOString().slice(0, 10)
    };
};
