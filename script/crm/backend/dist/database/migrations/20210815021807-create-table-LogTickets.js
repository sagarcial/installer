'use strict';
function _0x5df9() {
    const _0x2b1889 = [
        '425405VbcZMT',
        'Queues',
        '33016630oKRLXf',
        'defineProp',
        'autoIncrem',
        '8HpXmtq',
        'LogTickets',
        '8991612khLSTk',
        'erty',
        'uybiQ',
        'eUwrP',
        '4871517nIKtTL',
        'ent',
        'Users',
        'mTRQm',
        'fWdws',
        'primaryKey',
        'value',
        '4902102gOFbJz',
        'exports',
        'DATE',
        '__esModule',
        'allowNull',
        'Ppoza',
        'type',
        'dropTable',
        '1089202zHykoP',
        'wnXyB',
        'sequelize',
        'INTEGER',
        'createTabl',
        'Tickets',
        'DataTypes',
        '8nzSmwb',
        'STRING',
        '3450702GZPNSO',
        '2qmZUEn',
        'CASCADE'
    ];
    _0x5df9 = function () {
        return _0x2b1889;
    };
    return _0x5df9();
}
const _0x487ef2 = _0x405a;
(function (_0x47f24c, _0x1bf53c) {
    const _0x2342c7 = _0x405a, _0xd85827 = _0x47f24c();
    while (!![]) {
        try {
            const _0x5d9320 = parseInt(_0x2342c7(0xf9)) / (-0x209f + 0xa8a * 0x3 + 0x2b * 0x6) * (parseInt(_0x2342c7(0x115)) / (-0x1eca + -0x153 + 0x201f)) + parseInt(_0x2342c7(0xf8)) / (-0x3 * 0x76f + 0x12b * -0x2 + 0x18a6) + -parseInt(_0x2342c7(0x100)) / (-0xa05 + 0xd6d * -0x1 + -0xbbb * -0x2) * (-parseInt(_0x2342c7(0xfb)) / (-0x172b + 0x21f * 0x3 + -0x49 * -0x3b)) + parseInt(_0x2342c7(0x102)) / (-0x6 * -0x1f7 + -0x13da + 0x2e * 0x2d) + parseInt(_0x2342c7(0x106)) / (0x6d1 + -0x2455 + 0x1 * 0x1d8b) * (parseInt(_0x2342c7(0xf6)) / (-0x2c4 * -0x1 + -0x12fd * 0x1 + 0x1041)) + -parseInt(_0x2342c7(0x10d)) / (-0x21b2 * 0x1 + 0xc95 + 0x1526) + -parseInt(_0x2342c7(0xfd)) / (0x2 * 0xfe9 + 0x5a2 + -0x256a);
            if (_0x5d9320 === _0x1bf53c)
                break;
            else
                _0xd85827['push'](_0xd85827['shift']());
        } catch (_0x41d304) {
            _0xd85827['push'](_0xd85827['shift']());
        }
    }
}(_0x5df9, -0x2 * -0x9400 + 0x170d61 + -0x4b49 * 0x2b));
function _0x405a(_0x1685df, _0x3d862f) {
    const _0x260357 = _0x5df9();
    return _0x405a = function (_0x564609, _0x18ffda) {
        _0x564609 = _0x564609 - (0x19 * -0x31 + -0x1 * -0x2345 + -0x4 * 0x763);
        let _0x26f5db = _0x260357[_0x564609];
        return _0x26f5db;
    }, _0x405a(_0x1685df, _0x3d862f);
}
const _0x4fafa3 = {};
_0x4fafa3[_0x487ef2(0x10c)] = !![], Object[_0x487ef2(0xfe) + _0x487ef2(0x103)](exports, _0x487ef2(0x110), _0x4fafa3);
const sequelize_1 = require(_0x487ef2(0xf1));
module[_0x487ef2(0x10e)] = {
    'up': _0x431638 => {
        const _0x765887 = _0x487ef2, _0x2398f0 = {};
        _0x2398f0[_0x765887(0x10a)] = _0x765887(0x101), _0x2398f0[_0x765887(0x105)] = _0x765887(0x108), _0x2398f0[_0x765887(0x104)] = _0x765887(0xfa), _0x2398f0[_0x765887(0xf0)] = _0x765887(0xf4), _0x2398f0[_0x765887(0x109)] = _0x765887(0xfc);
        const _0x2bb24d = _0x2398f0, _0x109cc3 = {};
        return _0x109cc3[_0x765887(0x113)] = sequelize_1[_0x765887(0xf5)][_0x765887(0xf2)], _0x109cc3[_0x765887(0xff) + _0x765887(0x107)] = !![], _0x109cc3[_0x765887(0x10b)] = !![], _0x109cc3[_0x765887(0x111)] = ![], _0x431638[_0x765887(0xf3) + 'e'](_0x2bb24d[_0x765887(0x10a)], {
            'id': _0x109cc3,
            'userId': {
                'type': sequelize_1[_0x765887(0xf5)][_0x765887(0xf2)],
                'references': {
                    'model': _0x2bb24d[_0x765887(0x105)],
                    'key': 'id'
                },
                'onUpdate': _0x2bb24d[_0x765887(0x104)],
                'onDelete': _0x2bb24d[_0x765887(0x104)],
                'allowNull': !![],
                'defaultValue': null
            },
            'ticketId': {
                'type': sequelize_1[_0x765887(0xf5)][_0x765887(0xf2)],
                'references': {
                    'model': _0x2bb24d[_0x765887(0xf0)],
                    'key': 'id'
                },
                'onUpdate': _0x2bb24d[_0x765887(0x104)],
                'onDelete': _0x2bb24d[_0x765887(0x104)],
                'allowNull': ![]
            },
            'queueId': {
                'type': sequelize_1[_0x765887(0xf5)][_0x765887(0xf2)],
                'references': {
                    'model': _0x2bb24d[_0x765887(0x109)],
                    'key': 'id'
                },
                'onUpdate': _0x2bb24d[_0x765887(0x104)],
                'onDelete': _0x2bb24d[_0x765887(0x104)],
                'defaultValue': null,
                'allowNull': !![]
            },
            'type': {
                'type': sequelize_1[_0x765887(0xf5)][_0x765887(0xf7)],
                'allowNull': ![]
            },
            'createdAt': {
                'type': sequelize_1[_0x765887(0xf5)][_0x765887(0x10f)],
                'allowNull': ![]
            },
            'updatedAt': {
                'type': sequelize_1[_0x765887(0xf5)][_0x765887(0x10f)],
                'allowNull': ![]
            }
        });
    },
    'down': _0x32e1ca => {
        const _0x47817b = _0x487ef2, _0xd240af = {};
        _0xd240af[_0x47817b(0x112)] = _0x47817b(0x101);
        const _0x344d6f = _0xd240af;
        return _0x32e1ca[_0x47817b(0x114)](_0x344d6f[_0x47817b(0x112)]);
    }
};