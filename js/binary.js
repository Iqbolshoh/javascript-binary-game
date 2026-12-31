/*
 * JS Binary Game: the itfast.uz/games/binary game as a standalone build.
 * Switch bits on until they add up to the target number: 8 levels of
 * 4 to 8 bits, 60 seconds each, the last one an endless rush.
 * Needs js/core.js (window.ITFGames).
 */
(function () {
    'use strict';

    var G = window.ITFGames;
    var t = G.t, el = G.el, store = G.store, icon = G.icon, stars = G.stars, Sound = G.Sound;
    var escapeHtml = G.escapeHtml, modal = G.modal, howTo = G.howTo, lessonBoard = G.lessonBoard, setRoute = G.setRoute;

    var BINARY_LEVELS = [
        { bits: 4, targetCount: 5, time: 60, title: 'bin_level_1' },
        { bits: 4, targetCount: 8, time: 60, title: 'bin_level_2' },
        { bits: 5, targetCount: 6, time: 60, title: 'bin_level_3' },
        { bits: 5, targetCount: 10, time: 60, title: 'bin_level_4' },
        { bits: 6, targetCount: 8, time: 60, title: 'bin_level_5' },
        { bits: 7, targetCount: 8, time: 60, title: 'bin_level_6' },
        { bits: 8, targetCount: 8, time: 60, title: 'bin_level_7' },
        { bits: 8, targetCount: 15, time: 60, title: 'bin_level_8', endless: true }
    ];

    function BinaryGame(root) {
        this.root = root;
        this.timer = null;
        this.render();
    }

    BinaryGame.prototype.progress = function () {
        return store.get('binary_levels', { unlocked: 0, stars: {} });
    };

    BinaryGame.prototype.stop = function () {
        clearInterval(this.timer);
        this.timer = null;
        if (this.keyHandler) document.removeEventListener('keydown', this.keyHandler);
    };

    BinaryGame.prototype.render = function () {
        this.stop();
        setRoute('binary', null);
        var self = this;
        var prog = this.progress();
        var best = store.get('binary_best', 0);
        var items = BINARY_LEVELS.map(function (lv, i) {
            return {
                title: t(lv.title),
                short: t('level_n', { n: i + 1 }),
                open: i <= prog.unlocked,
                stars: prog.stars[i] || 0
            };
        });
        var nodes = lessonBoard({
            items: items, unitLabel: t('unit_levels'),
            stages: [
                { from: 0, to: 4, name: t('bin_stage_1') },
                { from: 4, to: BINARY_LEVELS.length, name: t('bin_stage_2') }
            ],
            extra: el('p', { class: 'gm-sub text-center my-2', html: icon('trophy', 'gm-ic gm-ic-sm') + ' ' + escapeHtml(t('bin_best')) + ': <strong>' + best + '</strong>' }),
            onOpen: function (i) { self.start(i); },
            onReset: function () { store.del('binary_levels'); self.render(); }
        });
        this.root.replaceChildren.apply(this.root, [howTo('binary')].concat(nodes));
    };

    BinaryGame.prototype.start = function (index) {
        var self = this;
        this.stop();
        if (typeof index !== 'number' || index < 0 || index >= BINARY_LEVELS.length) index = 0;
        this.levelIndex = index;
        setRoute('binary', index + 1);
        store.set('last_level_binary', index + 1);

        var lv = BINARY_LEVELS[index];
        this.bits = lv.bits;
        this.targetCount = lv.targetCount;
        this.score = 0;
        this.left = lv.time;
        this.totalTime = lv.time;
        this.end = Date.now() + this.left * 1000;
        // toggle() saves a new best as soon as it is reached, so remember the
        // record this round has to beat.
        this.bestBefore = store.get('binary_best', 0);

        var top = el('div', { class: 'gm-play-head' }, [
            el('button', { type: 'button', class: 'gm-icon-btn', 'aria-label': t('back'), html: icon('list'), onclick: function () { Sound.play('click'); self.render(); } }),
            el('div', { class: 'gm-play-title' }, [
                el('p', { class: 'gm-kicker', text: t('level_n', { n: index + 1 }) }),
                el('p', { class: 'gm-play-name', text: t(lv.title) })
            ]),
            el('button', { type: 'button', class: 'gm-icon-btn', 'aria-label': t('retry'), html: icon('rotate'), onclick: function () { Sound.play('click'); self.start(index); } })
        ]);

        this.elTarget = el('strong', { class: 'gm-bin-target' });
        this.elSum = el('strong');
        this.elHex = el('strong');
        this.elScore = el('strong', { text: '0 / ' + this.targetCount });
        this.elTime = el('strong', { text: String(this.left) });
        this.elLevel = el('strong', { text: t('bin_bits', { n: this.bits }) });
        this.elBar = el('span', { class: 'gm-bar-fill', style: 'width:100%' });
        this.bitRow = el('div', { class: 'gm-bits' });

        var head = el('div', { class: 'gm-stats' }, [
            el('div', { class: 'gm-stat' }, [this.elScore, el('span', { text: t('bin_score') })]),
            el('div', { class: 'gm-stat' }, [this.elLevel, el('span', { text: t('bin_level') })]),
            el('div', { class: 'gm-stat' }, [this.elTime, el('span', { text: t('bin_time') })])
        ]);
        var bar = el('div', { class: 'gm-bar' }, [this.elBar]);
        var target = el('div', { class: 'gm-bin-card' }, [
            el('p', { class: 'gm-kicker', text: t('bin_target') }),
            this.elTarget,
            el('div', { class: 'gm-bin-now' }, [
                el('span', null, [t('bin_sum') + ': ', this.elSum]),
                el('span', null, [t('bin_hex') + ': ', this.elHex])
            ])
        ]);
        var clear = el('button', { type: 'button', class: 'gm-link', text: t('bin_clear'), onclick: function () { Sound.play('click'); self.setBits(0); } });

        this.root.replaceChildren(top, head, bar, target, this.bitRow, el('div', { class: 'gm-foot' }, [clear]));
        this.drawBits();
        this.next();

        this.timer = setInterval(function () { self.tick(); }, 100);

        this.keyHandler = function (e) {
            if (!self.timer || !self.bits) return;
            var n = parseInt(e.key, 10);
            if (n >= 1 && n <= self.bits) { e.preventDefault(); self.toggle(self.bits - n); }
        };
        document.addEventListener('keydown', this.keyHandler);
    };

    BinaryGame.prototype.drawBits = function () {
        var self = this;
        this.bitEls = [];
        this.bitRow.replaceChildren();
        this.bitRow.style.setProperty('--n', this.bits);
        for (var i = 0; i < this.bits; i++) {
            (function (i) {
                var value = Math.pow(2, self.bits - 1 - i);
                var b = el('button', { type: 'button', class: 'gm-bit', 'aria-pressed': 'false', onclick: function () { self.toggle(i); } }, [
                    el('em', { text: String(value) }),
                    el('span', { class: 'gm-bit-v', text: '0' })
                ]);
                self.bitEls.push(b);
                self.bitRow.appendChild(b);
            })(i);
        }
    };

    BinaryGame.prototype.setBits = function (value) {
        this.value = value;
        for (var i = 0; i < this.bitEls.length; i++) {
            var on = (value >> (this.bits - 1 - i)) & 1;
            this.bitEls[i].classList.toggle('is-on', !!on);
            this.bitEls[i].setAttribute('aria-pressed', on ? 'true' : 'false');
            this.bitEls[i].querySelector('.gm-bit-v').textContent = on ? '1' : '0';
        }
        this.elSum.textContent = String(value);
        this.elHex.textContent = '0x' + value.toString(16).toUpperCase();
        this.elSum.parentNode.classList.toggle('is-over', value > this.target);
    };

    BinaryGame.prototype.next = function () {
        var max = Math.pow(2, this.bits) - 1;
        var target;
        do { target = 1 + Math.floor(Math.random() * max); } while (target === this.target && max > 1);
        this.target = target;
        this.elTarget.textContent = String(target);
        this.setBits(0);
    };

    BinaryGame.prototype.toggle = function (i) {
        if (!this.timer) return;
        Sound.play('click');
        this.setBits(this.value ^ (1 << (this.bits - 1 - i)));
        if (this.value === this.target) {
            Sound.play('correct');
            this.score++;
            this.elScore.textContent = this.score + ' / ' + this.targetCount;
            this.root.classList.remove('is-win');
            void this.root.offsetWidth;
            this.root.classList.add('is-win');

            // Record overall best
            var best = store.get('binary_best', 0);
            if (this.score > best) store.set('binary_best', this.score);

            if (this.score >= this.targetCount && !BINARY_LEVELS[this.levelIndex].endless) {
                this.win();
            } else {
                this.next();
            }
        }
    };

    BinaryGame.prototype.tick = function () {
        var left = Math.max(0, this.end - Date.now());
        var remSec = Math.ceil(left / 1000);
        this.left = remSec;
        this.elTime.textContent = String(remSec);
        this.elBar.style.width = (left / (this.totalTime * 1000) * 100) + '%';
        if (left <= 0) this.over();
    };

    BinaryGame.prototype.win = function () {
        var self = this;
        this.stop();
        var rem = this.left;
        var s = rem >= 20 ? 3 : (rem >= 8 ? 2 : 1);
        var prog = this.progress();
        prog.stars[this.levelIndex] = Math.max(prog.stars[this.levelIndex] || 0, s);
        prog.unlocked = Math.max(prog.unlocked, Math.min(this.levelIndex + 1, BINARY_LEVELS.length - 1));
        store.set('binary_levels', prog);

        var hasNext = this.levelIndex + 1 < BINARY_LEVELS.length;
        modal({
            top: '<div class="gm-result-stars">' + stars(s, 'gm-ic gm-ic-xl') + '</div>',
            kicker: t('level_n', { n: this.levelIndex + 1 }),
            title: t('bin_win_title'),
            text: escapeHtml(t('bin_win_desc', { n: this.score })),
            tone: 'win',
            stats: [
                [this.score, t('bin_score')],
                [rem + 's', t('bin_remaining_time')],
                [this.bits, t('bin_bits_label')]
            ],
            actions: [
                hasNext ? { label: t('next_level'), icon: 'arrowRight', after: true, primary: true, run: function () { self.start(self.levelIndex + 1); } } : null,
                { label: t('retry'), icon: 'rotate', primary: !hasNext, run: function () { self.start(self.levelIndex); } },
                { label: t('back'), icon: 'list', run: function () { self.render(); } }
            ]
        });
    };

    BinaryGame.prototype.over = function () {
        var self = this;
        this.stop();
        var best = this.bestBefore || 0;
        var isEndless = BINARY_LEVELS[this.levelIndex].endless;
        var record = this.score > best;
        if (record) store.set('binary_best', this.score);

        modal({
            top: '<div class="gm-result-stars gm-gold">' + icon(record ? 'trophy' : 'timer', 'gm-ic gm-ic-xl') + '</div>',
            kicker: t('level_n', { n: this.levelIndex + 1 }),
            title: record ? t('bin_new_best') : (isEndless ? t('bin_result', { score: this.score }) : t('bin_over')),
            text: escapeHtml(record ? t('bin_result', { score: this.score }) : t('bin_beat', { n: best })),
            tone: isEndless && this.score > 5 ? 'win' : 'low',
            stats: [
                [this.score, t('bin_score')],
                [Math.max(best, this.score), t('bin_best')],
                [this.bits, t('bin_bits_label')]
            ],
            actions: [
                { label: t('retry'), icon: 'rotate', primary: true, run: function () { self.start(self.levelIndex); } },
                { label: t('back'), icon: 'list', run: function () { self.render(); } }
            ]
        });
    };

    /* ──────────────────────────────── Boot ──────────────────────────────── */

    var game = null;

    // Open the level the URL names (?level=N or #N), else the level board.
    function openFromUrl() {
        if (!game) return;
        var level = G.levelFromUrl();
        if (level && level <= BINARY_LEVELS.length) game.start(level - 1);
        else game.render();
    }

    function boot() {
        var stage = document.getElementById('gm-stage');
        if (!stage) return;

        G.initHeaderControls(function () {
            // A new language redraws the current screen; a running round restarts.
            var open = document.querySelector('.gm-modal');
            if (open) open.remove();
            if (!game) return;
            if (game.timer) game.start(game.levelIndex);
            else game.render();
        });

        // Read the level before the board is drawn: render() rewrites the URL.
        var level = G.levelFromUrl();
        G.setLang(G.initialLang()).then(function () {
            var box = el('div', { class: 'gm-game gm-game-binary' });
            stage.replaceChildren(box);
            // The constructor draws the level board; a level in the URL replaces it.
            game = new BinaryGame(box);
            window._itfActiveGame = game;
            if (level && level <= BINARY_LEVELS.length) game.start(level - 1);
        }).catch(function () {
            stage.replaceChildren(el('p', { class: 'gm-load-error', text: 'Could not load the language files (i18n/*.json). Serve this folder over HTTP, e.g. python3 -m http.server.' }));
        });
    }

    window.addEventListener('popstate', function () {
        var open = document.querySelector('.gm-modal');
        if (open) open.remove();
        openFromUrl();
    });

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
