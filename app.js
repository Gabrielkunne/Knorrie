    (() => {
      'use strict';

      const STORAGE_KEY = 'spaarvarken_v1_state';
      const EUR = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });

      const LABELS = [
        { id: 'Zakgeld', icon: '🪙' },
        { id: 'Werk', icon: '💼' },
        { id: 'Cadeau', icon: '🎁' },
        { id: 'Statiegeld', icon: '🍾' },
        { id: 'Boodschappen', icon: '🛒' },
        { id: 'Iets leuks', icon: '✨' },
        { id: 'Overig', icon: '🐷' },
      ];

      const DEFAULT_STATE = {
        version: 2,
        transactions: [],
        settings: {
          theme: 'light',
          blur: 22,
          motion: 'normal',
          language: 'auto',
          currency: 'auto',
          sound: true,
          haptic: true,
          hideDefault: false,
          autoSync: true,
          pigName: 'Knorrie',
          userName: '',
          goalEnabled: false,
          goalName: 'Spaardoel',
          goalAmountCents: 10000,
          quickAmountsCents: [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000],
        },
        lastSyncedAt: null,
      };

      const MOTION_PRESETS = {
        off: { y: 0, scale: 1 },
        subtle: { y: 1.5, scale: 0.982 },
        normal: { y: 3, scale: 0.96 },
        bouncy: { y: 5, scale: 0.93 },
      };

      const I18N = {
        nl: {
          appTitle: 'Spaarvarken',
          navHome: 'Spaarvarken',
          navOverview: 'Overzicht',
          navSettings: 'Instellingen',
          localSaved: 'Lokaal opgeslagen',
          syncing: 'Synchroniseren...',
          syncedAt: (t) => `Gesynchroniseerd om ${t}`,
          syncedDesc: (t) => `Laatst gesynchroniseerd om ${t} (ook veilig lokaal bewaard).`,
          localDesc: 'Alles wordt veilig op dit apparaat bewaard. Gebruik de sync-code om over te zetten naar een ander apparaat.',
          balanceLabel: (name) => `${name}'s saldo`,
          firstCoinHint: (name) => `Stop je eerste muntje in ${name}!`,
          movementsSaved: (n) => `${n} beweging${n === 1 ? '' : 'en'} opgeslagen`,
          savedText: (amt) => `${amt} gespaard`,
          goalReached: 'Doel bereikt! 🎉',
          toGo: (amt) => `Nog ${amt} te gaan`,
          addMoney: '+ Geld erin',
          takeMoney: '− Geld eruit',
          quickTap: 'Snel tikken',
          inLabel: 'Erin',
          outLabel: 'Eruit',
          recentTitle: 'Laatste bewegingen',
          seeAll: 'Alles bekijken →',
          noMovements: 'Nog geen bewegingen. Tik op <strong>+ Geld erin</strong> om te beginnen!',
          statIn: 'Totaal erin',
          statOut: 'Totaal eruit',
          statCount: 'Transacties',
          statBiggest: 'Grootste storting',
          chartTitle: 'Saldoverloop',
          chartEmpty: 'Doe je eerste storting om je grafiek te zien!',
          historyTitle: 'Geschiedenis',
          filterAll: 'Alles',
          searchPlaceholder: 'Zoek op label of notitie...',
          noTxFound: 'Geen transacties gevonden.',
          undo: 'Ongedaan maken',
          toastAdded: (amt) => `${amt} toegevoegd`,
          toastRemoved: (amt) => `${amt} eruit gehaald`,
          toastUndone: 'Ongedaan gemaakt',
          toastDeleted: 'Transactie verwijderd',
          toastNotEnough: 'Zoveel zit er nog niet in je spaarvarken!',
          toastPressUpdated: 'Indruk-effect aangepast',
          toastLangUpdated: 'Taal aangepast',
          toastQuickSaved: 'Snelle bedragen opgeslagen',
          toastSavedAll: 'Alles veilig opgeslagen!',
          toastCopied: 'Sync-code gekopieerd!',
          toastCopyFail: 'Kopiëren mislukt',
          toastRestored: 'Gegevens hersteld!',
          toastJsonExported: 'JSON-back-up gedownload',
          toastJsonImported: 'JSON-back-up geïmporteerd!',
          toastJsonInvalid: 'Ongeldig JSON-bestand',
          toastCsvExported: 'CSV gedownload',
          toastSoundFirst: 'Zet eerst geluidseffecten aan om te luisteren',
          toastCleared: 'Alle transacties gewist',
          toastReset: 'App is gereset',
          modalInTitle: 'Geld erin doen',
          modalOutTitle: 'Geld eruit halen',
          modalInBtn: 'In spaarvarken stoppen',
          modalOutBtn: 'Uit spaarvarken halen',
          category: 'Categorie',
          noteLabel: 'Notitie (optioneel)',
          notePlaceholder: 'Bijv. statiegeld flessen',
          errInvalidAmt: 'Vul een geldig bedrag groter dan € 0,00 in.',
          errNotEnough: 'Zoveel zit er nog niet in mij!',
          errNotEnoughModal: 'Zoveel zit er nog niet in je spaarvarken!',
          errInvalidCode: 'Dit lijkt geen geldige sync-code (begint met SV1-).',
          errReadCode: 'Code kon niet worden gelezen.',
          errInvalidZero: 'Vul een geldig bedrag in (0 of hoger).',
          confirmDelTitle: 'Transactie verwijderen?',
          confirmDelMsg: (amt, label) => `Wil je ${amt} (${label}) verwijderen?`,
          confirmClearTitle: 'Alle transacties wissen?',
          confirmClearMsg: 'Je saldo gaat terug naar € 0,00. Je instellingen blijven bewaard.',
          confirmResetTitle: 'App volledig resetten?',
          confirmResetMsg: 'Alle transacties en instellingen worden teruggezet naar de standaardwaarden.',
          btnCancel: 'Annuleren',
          btnConfirm: 'Bevestigen',
          adjustTitle: 'Saldo corrigeren',
          adjustBtn: 'Saldo bijwerken',
          adjustNote: 'Saldo-correctie',
          groupSync: 'Synchronisatie & Back-up',
          groupPig: 'Spaarvarken & Spaardoel',
          groupLook: 'Uiterlijk & Liquid Glass',
          groupSound: 'Geluid & Privacy',
          groupData: 'Gegevens',
          pressEffectLabel: 'Indruk-effect van knoppen',
          languageLabel: 'Taal / Language',
          langAuto: 'Auto',
          motionLabels: { off: 'Uit', subtle: 'Licht', normal: 'Normaal', bouncy: 'Diep' },
          themeLabels: { light: 'Fris Licht', dark: 'Zacht Donker', ocean: 'Oceaan Mint', sunset: 'Zonsondergang' },
          testCoin: '🪙 Test muntje',
          pigThank: (namePart, amt) => [
            `Dankjewel${namePart}! ${amt} zit er veilig in!`,
            `Wat lief! Bedankt voor de ${amt}!`,
            `Knor knor, dankjewel${namePart}! Weer een stapje rijker!`,
            `Super! ${amt} erbij, ik glim er helemaal van!`,
          ],
          pigGoal100: (namePart) => `Wauw${namePart}! Je spaardoel is 100% gehaald! 🎉`,
          pigGoal75: (namePart) => `Al op 75% van je doel! Nog even volhouden${namePart}!`,
          pigGoal50: () => `Halverwege! 50% van je spaardoel bereikt!`,
          pigOut: (amt) => `Geen probleem, veel plezier met ${amt}!`,
          pigTap: (namePart) => [
            `Knor knor! Heb je nog wat losgeld over?`,
            `Ik pas goed op je centjes${namePart}!`,
            `Wat gezellig dat je even langskomt!`,
          ],
          labels: {
            'Zakgeld': 'Zakgeld',
            'Werk': 'Werk',
            'Cadeau': 'Cadeau',
            'Statiegeld': 'Statiegeld',
            'Boodschappen': 'Boodschappen',
            'Iets leuks': 'Iets leuks',
            'Overig': 'Overig',
          },
        },
        en: {
          appTitle: 'Piggy Bank',
          navHome: 'Piggy Bank',
          navOverview: 'Overview',
          navSettings: 'Settings',
          localSaved: 'Saved locally',
          syncing: 'Syncing...',
          syncedAt: (t) => `Synced at ${t}`,
          syncedDesc: (t) => `Last synced at ${t} (also safely saved locally).`,
          localDesc: 'Everything is stored safely on this device. Use the sync code to move your data to another device.',
          balanceLabel: (name) => `${name}'s balance`,
          firstCoinHint: (name) => `Drop your first coin into ${name}!`,
          movementsSaved: (n) => `${n} transaction${n === 1 ? '' : 's'} saved`,
          savedText: (amt) => `${amt} saved`,
          goalReached: 'Goal reached! 🎉',
          toGo: (amt) => `${amt} to go`,
          addMoney: '+ Add money',
          takeMoney: '− Take out',
          quickTap: 'Quick tap',
          inLabel: 'In',
          outLabel: 'Out',
          recentTitle: 'Recent activity',
          seeAll: 'See all →',
          noMovements: 'No activity yet. Tap <strong>+ Add money</strong> to get started!',
          statIn: 'Total in',
          statOut: 'Total out',
          statCount: 'Transactions',
          statBiggest: 'Biggest deposit',
          chartTitle: 'Balance history',
          chartEmpty: 'Make your first deposit to see your chart!',
          historyTitle: 'History',
          filterAll: 'All',
          searchPlaceholder: 'Search by category or note...',
          noTxFound: 'No transactions found.',
          undo: 'Undo',
          toastAdded: (amt) => `${amt} added`,
          toastRemoved: (amt) => `${amt} taken out`,
          toastUndone: 'Undone',
          toastDeleted: 'Transaction deleted',
          toastNotEnough: "There isn't that much in your piggy bank yet!",
          toastPressUpdated: 'Press effect updated',
          toastLangUpdated: 'Language updated',
          toastQuickSaved: 'Quick amounts saved',
          toastSavedAll: 'Everything saved safely!',
          toastCopied: 'Sync code copied!',
          toastCopyFail: 'Copy failed',
          toastRestored: 'Data restored!',
          toastJsonExported: 'JSON backup downloaded',
          toastJsonImported: 'JSON backup imported!',
          toastJsonInvalid: 'Invalid JSON file',
          toastCsvExported: 'CSV downloaded',
          toastSoundFirst: 'Turn on sound effects first to preview',
          toastCleared: 'All transactions cleared',
          toastReset: 'App has been reset',
          modalInTitle: 'Add money',
          modalOutTitle: 'Take money out',
          modalInBtn: 'Put in piggy bank',
          modalOutBtn: 'Take from piggy bank',
          category: 'Category',
          noteLabel: 'Note (optional)',
          notePlaceholder: 'e.g. bottle deposit',
          errInvalidAmt: 'Enter a valid amount greater than €0.00.',
          errNotEnough: "I don't have that much saved yet!",
          errNotEnoughModal: "There isn't that much in your piggy bank yet!",
          errInvalidCode: 'This does not look like a valid sync code (starts with SV1-).',
          errReadCode: 'Could not read the code.',
          errInvalidZero: 'Enter a valid amount (0 or higher).',
          confirmDelTitle: 'Delete transaction?',
          confirmDelMsg: (amt, label) => `Do you want to delete ${amt} (${label})?`,
          confirmClearTitle: 'Clear all transactions?',
          confirmClearMsg: 'Your balance will return to 0.00. Your settings will be kept.',
          confirmResetTitle: 'Reset app completely?',
          confirmResetMsg: 'All transactions and settings will be reset to defaults.',
          btnCancel: 'Cancel',
          btnConfirm: 'Confirm',
          adjustTitle: 'Adjust balance',
          adjustBtn: 'Update balance',
          adjustNote: 'Balance adjustment',
          groupSync: 'Sync & Backup',
          groupPig: 'Piggy Bank & Goal',
          groupLook: 'Appearance & Liquid Glass',
          groupSound: 'Sound & Privacy',
          groupData: 'Data',
          pressEffectLabel: 'Button press effect',
          languageLabel: 'Taal / Language',
          langAuto: 'Auto',
          motionLabels: { off: 'Off', subtle: 'Subtle', normal: 'Normal', bouncy: 'Deep' },
          themeLabels: { light: 'Fresh Light', dark: 'Soft Dark', ocean: 'Ocean Mint', sunset: 'Sunset' },
          testCoin: '🪙 Test coin',
          pigThank: (namePart, amt) => [
            `Thank you${namePart}! ${amt} is safely inside!`,
            `How sweet! Thanks for the ${amt}!`,
            `Oink oink, thanks${namePart}! One step richer!`,
            `Awesome! ${amt} added, I'm shining!`,
          ],
          pigGoal100: (namePart) => `Wow${namePart}! Your savings goal is 100% reached! 🎉`,
          pigGoal75: (namePart) => `Already at 75% of your goal! Keep going${namePart}!`,
          pigGoal50: () => `Halfway there! 50% of your savings goal reached!`,
          pigOut: (amt) => `No problem, enjoy your ${amt}!`,
          pigTap: (namePart) => [
            `Oink oink! Got any spare change?`,
            `I'm keeping your coins safe${namePart}!`,
            `So nice of you to stop by!`,
          ],
          labels: {
            'Zakgeld': 'Allowance',
            'Werk': 'Work',
            'Cadeau': 'Gift',
            'Statiegeld': 'Deposit',
            'Boodschappen': 'Groceries',
            'Iets leuks': 'Something fun',
            'Overig': 'Other',
          },
        },
      };

      function detectLang() {
        const pref = (state && state.settings && state.settings.language) || 'auto';
        if (pref === 'nl' || pref === 'en') return pref;
        const rawLangs = Array.isArray(navigator.languages) && navigator.languages.length
          ? navigator.languages
          : [navigator.language || navigator.userLanguage || 'en'];
        for (const entry of rawLangs) {
          const code = String(entry || '').toLowerCase();
          if (code.startsWith('nl')) return 'nl';
          if (code.startsWith('en')) return 'en';
        }
        return String(rawLangs[0] || '').toLowerCase().startsWith('nl') ? 'nl' : 'en';
      }

      function getCurrencyMeta(code) {
        const map = {
          EUR: { symbol: '€', minor: '¢' },
          USD: { symbol: '$', minor: '¢' },
          GBP: { symbol: '£', minor: 'p' },
          CHF: { symbol: 'CHF', minor: 'rp' },
          JPY: { symbol: '¥', minor: '¥' },
          SEK: { symbol: 'kr', minor: 'öre' },
          NOK: { symbol: 'kr', minor: 'øre' },
          DKK: { symbol: 'kr', minor: 'øre' },
          PLN: { symbol: 'zł', minor: 'gr' },
          CAD: { symbol: 'C$', minor: '¢' },
          AUD: { symbol: 'A$', minor: '¢' },
        };
        return map[code] || { symbol: code, minor: '¢' };
      }

      function detectCurrency() {
        const pref = (state && state.settings && state.settings.currency) || 'auto';
        if (pref && pref !== 'auto') return pref;
        const langs = Array.isArray(navigator.languages) && navigator.languages.length
          ? navigator.languages
          : [navigator.language || 'nl-NL'];
        for (const l of langs) {
          const s = String(l).toLowerCase();
          if (s.includes('-gb') || s === 'en-gb') return 'GBP';
          if (s.includes('-us') || s === 'en-us') return 'USD';
          if (s.includes('-ca')) return 'CAD';
          if (s.includes('-au')) return 'AUD';
          if (s.includes('-ch')) return 'CHF';
          if (s.includes('-jp')) return 'JPY';
          if (s.includes('-se')) return 'SEK';
          if (s.includes('-no')) return 'NOK';
          if (s.includes('-dk')) return 'DKK';
          if (s.includes('-pl')) return 'PLN';
          if (s.includes('-nl') || s.includes('-be') || s.includes('-de') || s.includes('-fr') || s.includes('-es') || s.includes('-it')) return 'EUR';
        }
        return 'EUR';
      }

      function getCurrencySymbol() {
        return getCurrencyMeta(detectCurrency()).symbol;
      }

      function getBalanceCents() {
        return state.transactions.reduce((acc, tx) => acc + (tx.type === 'in' ? tx.amountCents : -tx.amountCents), 0);
      }
      function formatCents(c) {
        const currency = detectCurrency();
        const locale = detectLang() === 'en' ? 'en-US' : 'nl-NL';
        try {
          return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(c / 100);
        } catch {
          return `${getCurrencySymbol()} ${(c / 100).toFixed(2)}`;
        }
      }
      function formatChipCents(c) {
        const sym = getCurrencySymbol();
        return c % 100 === 0 ? `${sym} ${c / 100}` : formatCents(c);
      }

      function on(id, event, handler) {
        const el = document.getElementById(id);
        if (el) el.addEventListener(event, handler);
      }

      function closeAllModals() {
        document.querySelectorAll('.modal-overlay').forEach((m) => m.classList.remove('open'));
      }

      function openConfirm(title, message, onOk) {
        const titleEl = document.getElementById('confirmTitle');
        const msgEl = document.getElementById('confirmMessage');
        if (titleEl) titleEl.textContent = title;
        if (msgEl) msgEl.textContent = message;
        confirmCallback = onOk;
        const modal = document.getElementById('confirmModal');
        if (modal) modal.classList.add('open');
      }

      function t(key, ...args) {
        const lang = detectLang();
        const dict = I18N[lang] || I18N.nl;
        const val = dict[key];
        return typeof val === 'function' ? val(...args) : val;
      }

      function getLabelText(id) {
        const lang = detectLang();
        return (I18N[lang] && I18N[lang].labels && I18N[lang].labels[id]) || id;
      }

      /* ============================
         Runtime Variables & Audio
         ============================ */
      let state = cloneDefaultState();
      let quickMode = 'in';
      let moneyModalMode = 'in';
      let selectedLabel = 'Zakgeld';
      let currentFilter = 'all';
      let balanceHidden = false;
      let lastUndoTxId = null;
      let toastTimer = null;
      let speechTimer = null;
      let confirmCallback = null;
      let audioCtx = null;

      function ensureAudio() {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
      }

      // Helder muntje-klingel deuntje
      function playCoinChime(offset = 0) {
        const now = audioCtx.currentTime + offset;
        const tone = (freq, start, dur, type = 'sine', gainVal = 0.08, endFreq = null) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = type;
          o.frequency.setValueAtTime(freq, now + start);
          if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, now + start + dur);
          g.gain.setValueAtTime(0.0001, now + start);
          g.gain.exponentialRampToValueAtTime(gainVal, now + start + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
          o.connect(g).connect(audioCtx.destination);
          o.start(now + start);
          o.stop(now + start + dur + 0.02);
        };
        tone(987, 0, 0.14, 'triangle', 0.09, 1318);
        tone(1318, 0.09, 0.28, 'sine', 0.08);
        tone(1568, 0.16, 0.34, 'sine', 0.06);
      }

      // Muntje valt in het spaarvarken: tik op de gleuf, gerammel binnenin en een zachte plof
      function playCoinDrop(coins = 1) {
        const base = audioCtx.currentTime;
        const ring = (when, freq, gain, decay) => {
          // metaalachtige klank: niet-harmonische boventonen die snel uitdoven
          [1, 2.76, 5.4, 8.93].forEach((mult, i) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            const end = decay / (1 + i * 0.9);
            o.type = 'sine';
            o.frequency.setValueAtTime(freq * mult, base + when);
            g.gain.setValueAtTime(0.0001, base + when);
            g.gain.exponentialRampToValueAtTime(gain / (1 + i * 1.4), base + when + 0.004);
            g.gain.exponentialRampToValueAtTime(0.0001, base + when + end);
            o.connect(g).connect(audioCtx.destination);
            o.start(base + when);
            o.stop(base + when + end + 0.02);
          });
        };
        const thud = (when, gain) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(190, base + when);
          o.frequency.exponentialRampToValueAtTime(70, base + when + 0.14);
          g.gain.setValueAtTime(0.0001, base + when);
          g.gain.exponentialRampToValueAtTime(gain, base + when + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, base + when + 0.16);
          o.connect(g).connect(audioCtx.destination);
          o.start(base + when);
          o.stop(base + when + 0.18);
        };
        for (let c = 0; c < coins; c++) {
          const t0 = 0.5 + c * 0.2;               // het muntje bereikt de gleuf na ~0,5 s
          const f = 2300 + Math.random() * 500;   // elk muntje klinkt een tikje anders
          ring(t0, f, 0.09, 0.3);
          ring(t0 + 0.10, f * 0.78, 0.058, 0.14);
          ring(t0 + 0.19, f * 0.62, 0.045, 0.12);
          ring(t0 + 0.31, f * 0.84, 0.032, 0.10);
          thud(t0 + 0.40, 0.12);
        }
      }

      function coinsForAmount(amountCents) {
        if (amountCents >= 5000) return 3;
        if (amountCents >= 1000) return 2;
        return 1;
      }

      function playSound(kind, amountCents = 0) {
        if (!state.settings.sound) return;
        ensureAudio();
        if (!audioCtx) return;
        try {
          if (kind === 'deposit') {
            playCoinDrop(coinsForAmount(amountCents));
          } else if (kind === 'milestone') {
            playCoinDrop(coinsForAmount(amountCents));
            playCoinChime(0.95);
          }
        } catch {}
      }

      /* ============================
         State Persistence & Helpers
         ============================ */
      function cloneDefaultState() {
        try {
          return structuredClone(DEFAULT_STATE);
        } catch {
          return JSON.parse(JSON.stringify(DEFAULT_STATE));
        }
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return cloneDefaultState();
          const parsed = JSON.parse(raw);
          if (!parsed || typeof parsed !== 'object') return cloneDefaultState();
          const mergedSettings = {
            ...DEFAULT_STATE.settings,
            ...(parsed.settings || {}),
          };
          if (!Array.isArray(mergedSettings.quickAmountsCents) || !mergedSettings.quickAmountsCents.length) {
            mergedSettings.quickAmountsCents = [...DEFAULT_STATE.settings.quickAmountsCents];
          }
          // Werk eventuele oude standaardbedragen automatisch bij zodat alle centen erbij staan
          const legacyDefaults = [50, 100, 200, 500, 1000, 2000];
          const prevDefaults = [100, 200, 500, 1000, 2000, 5000];
          const isOldLegacy =
            (mergedSettings.quickAmountsCents.length === legacyDefaults.length &&
              mergedSettings.quickAmountsCents.every((v, i) => v === legacyDefaults[i])) ||
            (mergedSettings.quickAmountsCents.length === prevDefaults.length &&
              mergedSettings.quickAmountsCents.every((v, i) => v === prevDefaults[i]));
          if (isOldLegacy) {
            mergedSettings.quickAmountsCents = [...DEFAULT_STATE.settings.quickAmountsCents];
          }
          return {
            version: 2,
            transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
            settings: mergedSettings,
            lastSyncedAt: parsed.lastSyncedAt || null,
          };
        } catch {
          return cloneDefaultState();
        }
      }

      state = loadState();
      balanceHidden = Boolean(state.settings.hideDefault);

      function saveState() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
        updateSyncUI('local');
      }
      function parseEuroToCents(str) {
        if (typeof str !== 'string') return NaN;
        const cleaned = str.trim().replace(/\s/g, '').replace(/\./g, (m, i, s) => (s.indexOf(',') > -1 ? '' : '.')).replace(',', '.');
        const num = Number(cleaned);
        if (!Number.isFinite(num) || num <= 0) return NaN;
        return Math.round(num * 100);
      }
      function parseEuroToCentsAllowZero(str) {
        const cleaned = String(str || '').trim().replace(/\s/g, '').replace(/\./g, (m, i, s) => (s.indexOf(',') > -1 ? '' : '.')).replace(',', '.');
        const num = Number(cleaned);
        if (!Number.isFinite(num) || num < 0) return NaN;
        return Math.round(num * 100);
      }
      function haptic(ms = 10) {
        if (state.settings.haptic && navigator.vibrate) {
          try { navigator.vibrate(ms); } catch {}
        }
      }

      /* ============================
         Tactile Press-Down Buttons (Scroll-Safe)
         ============================ */
      let activeBtn = null;
      let releasingBtn = null;
      let pressStartTime = 0;
      let pressStartX = 0;
      let pressStartY = 0;
      let releaseTimer = null;

      function flushReleasing() {
        if (releaseTimer) {
          clearTimeout(releaseTimer);
          releaseTimer = null;
        }
        if (releasingBtn) {
          releasingBtn.classList.remove('is-pressing');
          releasingBtn = null;
        }
      }

      function clearPressed(btn, immediate = false) {
        if (!btn) return;
        flushReleasing();
        if (immediate) {
          btn.classList.remove('is-pressing');
          return;
        }
        const elapsed = performance.now() - pressStartTime;
        const wait = Math.max(0, 70 - elapsed);
        if (wait === 0) {
          btn.classList.remove('is-pressing');
        } else {
          releasingBtn = btn;
          releaseTimer = setTimeout(() => {
            btn.classList.remove('is-pressing');
            if (releasingBtn === btn) releasingBtn = null;
            releaseTimer = null;
          }, wait);
        }
      }

      function bindLiquidPointer() {
        document.addEventListener('pointerdown', (e) => {
          const target = e.target instanceof Element ? e.target : e.target.parentElement;
          const btn = target ? target.closest('[data-liquid-btn]') : null;
          if (!btn) return;
          if (activeBtn && activeBtn !== btn) clearPressed(activeBtn, true);
          flushReleasing();
          activeBtn = btn;
          pressStartTime = performance.now();
          pressStartX = e.clientX;
          pressStartY = e.clientY;
          updateLiquidLight(btn, e.clientX, e.clientY);
          btn.classList.add('is-pressing');
        }, { passive: true });

        // Release immediately if the user starts scrolling
        document.addEventListener('pointermove', (e) => {
          if (!activeBtn) return;
          const dist = Math.hypot(e.clientX - pressStartX, e.clientY - pressStartY);
          if (dist > 10) {
            clearPressed(activeBtn, true);
            activeBtn = null;
          }
        }, { passive: true });

        document.addEventListener('pointerup', () => {
          if (!activeBtn) return;
          haptic(8);
          clearPressed(activeBtn, false);
          activeBtn = null;
        }, { passive: true });

        const cancelPress = () => {
          if (!activeBtn) return;
          clearPressed(activeBtn, true);
          activeBtn = null;
        };
        document.addEventListener('pointercancel', cancelPress, { passive: true });
        document.addEventListener('pointerleave', cancelPress, { passive: true });
        window.addEventListener('scroll', cancelPress, { passive: true, capture: true });
      }

      function updateLiquidLight(el, clientX, clientY) {
        const rect = el.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 100;
        const y = ((clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--lx', `${x.toFixed(1)}%`);
        el.style.setProperty('--ly', `${y.toFixed(1)}%`);
      }

      /* ============================
         Piggy Bank Animations & Thank You
         ============================ */
      function setPigEye(mode) {
        document.getElementById('pigEyeNormal').style.display = mode === 'normal' ? '' : 'none';
        document.getElementById('pigEyeHappy').style.display = mode === 'happy' ? '' : 'none';
        document.getElementById('pigEyeBlink').style.display = mode === 'blink' ? '' : 'none';
      }
      setInterval(() => {
        if (document.getElementById('pigEyeHappy').style.display === 'none') {
          setPigEye('blink');
          setTimeout(() => {
            if (document.getElementById('pigEyeHappy').style.display === 'none') setPigEye('normal');
          }, 150);
        }
      }, 4200);

      function showSpeech(text, duration = 3600) {
        const el = document.getElementById('speechBubble');
        const svg = document.getElementById('piggySvg');
        if (!el) return;
        el.textContent = text;
        el.classList.add('show');
        if (svg) svg.classList.add('is-reading');
        clearTimeout(speechTimer);
        speechTimer = setTimeout(() => {
          el.classList.remove('show');
          if (svg) svg.classList.remove('is-reading');
        }, duration);
      }

      function spawnSparkles() {
        const layer = document.getElementById('sparkleLayer');
        const icons = ['✨', '💖', '⭐', '🪙', '🎉'];
        for (let i = 0; i < 8; i++) {
          const sp = document.createElement('span');
          sp.className = 'sparkle';
          sp.textContent = icons[i % icons.length];
          const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.4 - 0.2);
          const dist = 54 + Math.random() * 44;
          sp.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
          sp.style.setProperty('--ty', `${Math.sin(angle) * dist - 18}px`);
          sp.style.setProperty('--rot', `${Math.floor(Math.random() * 60 - 30)}deg`);
          layer.appendChild(sp);
          setTimeout(() => sp.remove(), 950);
        }
      }

      function triggerPigReaction(type, amountCents, goalMilestone = null) {
        const svg = document.getElementById('piggySvg');
        const coin = document.getElementById('coinFx');
        svg.classList.remove('bounce', 'wiggle', 'withdraw', 'pet', 'is-looking');
        coin.classList.remove('drop', 'rise');
        void svg.offsetWidth;

        const namePart = state.settings.userName.trim() ? ` ${state.settings.userName.trim()}` : '';
        const amt = formatCents(amountCents);
        const bal = getBalanceCents();
        const isEn = detectLang() === 'en';
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

        if (type === 'in') {
          coin.classList.add('drop');
          svg.classList.add('bounce');
          setPigEye('happy');
          playSound(goalMilestone ? 'milestone' : 'deposit', amountCents);
          setTimeout(() => setPigEye('normal'), 2000);
          const msgs = t('pigThank', namePart, amt);
          if (goalMilestone === 100) {
            spawnConfetti(32);
            const gName = (state.settings.goalName || '').trim();
            const congrats = gName
              ? (isEn
                ? `Congratulations${namePart}! You reached your goal "${gName}"! 🎉🥳`
                : `Gefeliciteerd${namePart}! Je hebt je spaardoel "${gName}" gehaald! 🎉🥳`)
              : t('pigGoal100', namePart);
            showSpeech(congrats, 6000);
          } else if (goalMilestone === 75) showSpeech(t('pigGoal75', namePart), 4400);
          else if (goalMilestone === 50) showSpeech(t('pigGoal50'), 4400);
          else if (amountCents >= 5000) {
            showSpeech(pick(isEn ? [
              `WHOA${namePart}! ${amt}?! I feel SO heavy and rich! 🤩`,
              `JACKPOT! Thank you so much for ${amt}${namePart}! 💎`,
            ] : [
              `WOOW${namePart}! ${amt}?! Ik voel me nu SUPER zwaar en rijk! 🤩`,
              `JACKPOT! Mega bedankt voor die ${amt}${namePart}! 💎`,
            ]), 4200);
          } else if (amountCents <= 20) {
            showSpeech(pick(isEn ? [
              `Every little coin counts! Thanks for ${amt} 🪙`,
              `Cute coin! ${amt} safely tucked away!`,
            ] : [
              `Alle kleine beetjes helpen! Bedankt voor ${amt} 🪙`,
              `Wat een schattig muntje! ${amt} ligt veilig!`,
            ]), 3400);
          } else showSpeech(pick(msgs));
        } else if (type === 'out') {
          coin.classList.add('rise');
          svg.classList.add('withdraw');
          playSound('withdraw');
          if (bal === 0) {
            showSpeech(pick(isEn ? [
              `Oh no, I'm completely empty now! 💔`,
              `Echo... echo... nothing left inside! 🥺`,
            ] : [
              `Oh nee, ik ben nu helemaal leeg! 💔`,
              `Echo... echo... er zit niks meer in! 🥺`,
            ]), 3600);
          } else if (bal < 500) {
            showSpeech(pick(isEn ? [
              `Careful, I'm getting pretty light now (${formatCents(bal)})!`,
              `My tummy feels lighter... only ${formatCents(bal)} left.`,
            ] : [
              `Pas op, ik word nu wel erg licht (${formatCents(bal)})!`,
              `Mijn buikje voelt wat leger... nog ${formatCents(bal)} over.`,
            ]), 3400);
          } else if (amountCents >= 2000) {
            showSpeech(pick(isEn ? [
              `Ooh, big purchase of ${amt}? Have fun${namePart}! 🛍️`,
              `Enjoy your ${amt}! We'll save it back up soon!`,
            ] : [
              `Oeh, iets groots gekocht voor ${amt}? Veel plezier${namePart}! 🛍️`,
              `Geniet van je ${amt}! We sparen het zo weer bij elkaar!`,
            ]), 3600);
          } else {
            showSpeech(t('pigOut', amt));
          }
        } else if (type === 'superpet') {
          svg.classList.add('bounce');
          setPigEye('happy');
          spawnSparkles(['🎉', '💖', '✨', '🥰', '🪙', '⭐']);
          spawnConfetti(18);
          playSound('milestone');
          haptic(25);
          setTimeout(() => setPigEye('normal'), 2200);
          showSpeech(pick(isEn ? [
            `Hahaha stop, that tickles so much${namePart}! 😂💖`,
            `BEST. HUMAN. EVER! I'm the happiest piggy alive! 🥳`,
          ] : [
            `Hahaha stop, dat kietelt enorm${namePart}! 😂💖`,
            `ALLERLIEFSTE BAASJE OOIT! Ik ben de blijste big van het land! 🥳`,
          ]), 3600);
        } else if (type === 'pet') {
          svg.classList.add('pet');
          setPigEye('happy');
          spawnSparkles(['💖', '✨', '💕', '🪙']);
          haptic(18);
          setTimeout(() => setPigEye('normal'), 1600);
          showSpeech(pick(isEn ? [
            `Yay, thanks for the pets${namePart}! 💖`,
            `Oink oink, that feels so nice! 🥰`,
            `You're the best, keep saving${namePart}! ✨`,
          ] : [
            `Jeej, dankje voor het aaien${namePart}! 💖`,
            `Knor knor, dat voelt zo fijn! 🥰`,
            `Lief van je${namePart}! Blijf lekker sparen! ✨`,
          ]), 2800);
        } else {
          svg.classList.add('wiggle');
          setPigEye('happy');
          haptic(10);
          setTimeout(() => setPigEye('normal'), 900);
          playSound('tap');
          if (bal === 0) {
            showSpeech(pick(isEn ? [
              `I'm totally broke${namePart}... feed me a coin? 🥺`,
              `Nothing rattles inside me anymore... 💔`,
              `Even a 5 cent coin would make my day! 🪙`,
            ] : [
              `Ik ben helemaal blut${namePart}... heb je een muntje voor me? 🥺`,
              `Er rammelt helemaal niks meer in mij... 💔`,
              `Zelfs 5 cent maakt mijn hele dag al goed! 🪙`,
            ]), 3200);
          } else if (bal < 500) {
            const lowMsgs = isEn
              ? [
                  `It's still a bit empty in here${namePart}...`,
                  `My tummy is rumbling, got any spare coins?`,
                  `Only ${formatCents(bal)} left... every cent helps!`,
                  `I hear a tiny coin rattling! Want to add a friend?`,
                ]
              : [
                  `Het is hier nog een beetje leeg${namePart}...`,
                  `Mijn buikje rammelt, nog wat kleingeld over?`,
                  `Nog maar ${formatCents(bal)}... elke cent helpt!`,
                  `Ik hoor één eenzaam muntje rammelen... krijgt 'ie een vriendje?`,
                ];
            showSpeech(pick(lowMsgs), 3000);
          } else if (bal >= 5000) {
            showSpeech(pick(isEn ? [
              `Wow, I'm getting nice and heavy (${formatCents(bal)})! 💪`,
              `Look at that shiny ${formatCents(bal)}! So proud of you${namePart}! ✨`,
              `Rich piggy vibes! 😎`,
            ] : [
              `Zo, ik word lekker zwaar (${formatCents(bal)})! 💪`,
              `Kijk die mooie ${formatCents(bal)} eens! Trots op jou${namePart}! ✨`,
              `Rijke big vibes vandaag! 😎`,
            ]), 3000);
          } else {
            const tapMsgs = t('pigTap', namePart);
            showSpeech(pick(tapMsgs), 2600);
          }
        }
      }

      /* ============================
         Toast
         ============================ */
      function showToast(text, undoTxId = null) {
        document.getElementById('toastText').textContent = text;
        const undoBtn = document.getElementById('toastUndoBtn');
        lastUndoTxId = undoTxId;
        undoBtn.style.display = undoTxId ? 'inline-flex' : 'none';
        const wrap = document.getElementById('toastWrap');
        wrap.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => wrap.classList.remove('show'), undoTxId ? 6000 : 2800);
      }

      /* ============================
         Transactions
         ============================ */
      function addTransaction({ type, amountCents, label = 'Overig', note = '' }) {
        const oldBal = getBalanceCents();
        if (type === 'out' && amountCents > oldBal) return false;

        const tx = {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          type,
          amountCents,
          label,
          note: String(note || '').trim(),
          createdAt: new Date().toISOString(),
        };
        state.transactions.unshift(tx);
        saveState();

        const bal = getBalanceCents();
        let milestone = null;
        if (type === 'in' && state.settings.goalEnabled && state.settings.goalAmountCents > 0) {
          const target = state.settings.goalAmountCents;
          const oldPct = (oldBal / target) * 100;
          const newPct = (bal / target) * 100;
          if (oldPct < 100 && newPct >= 100) milestone = 100;
          else if (oldPct < 75 && newPct >= 75) milestone = 75;
          else if (oldPct < 50 && newPct >= 50) milestone = 50;
        }

        renderAll();
        triggerPigReaction(type, amountCents, milestone);
        showToast(type === 'in' ? t('toastAdded', formatCents(amountCents)) : t('toastRemoved', formatCents(amountCents)), tx.id);
        return true;
      }

      function removeTransaction(id) {
        state.transactions = state.transactions.filter((tx) => tx.id !== id);
        saveState();
        renderAll();
      }

      function applyThemeAndGlass() {
        document.documentElement.setAttribute('data-theme', state.settings.theme);
        document.documentElement.style.setProperty('--glass-blur', `${state.settings.blur}px`);
        const press = MOTION_PRESETS[state.settings.motion] || MOTION_PRESETS.normal;
        document.documentElement.setAttribute('data-press', state.settings.motion === 'off' ? 'off' : 'on');
        document.documentElement.style.setProperty('--press-y', `${press.y}px`);
        document.documentElement.style.setProperty('--press-scale', String(press.scale));
        const blurLabel = document.getElementById('blurValLabel');
        if (blurLabel) blurLabel.textContent = `${state.settings.blur}px`;
        document.querySelectorAll('[data-theme-choice]').forEach((b) => b.classList.toggle('active', b.dataset.themeChoice === state.settings.theme));
        document.querySelectorAll('[data-motion]').forEach((b) => b.classList.toggle('active', b.dataset.motion === state.settings.motion));
        applyLanguageUI();
      }

      function applyLanguageUI() {
        const lang = detectLang();
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-lang]').forEach((b) => {
          b.classList.toggle('active', b.dataset.lang === (state.settings.language || 'auto'));
        });
        document.querySelectorAll('[data-currency]').forEach((b) => {
          b.classList.toggle('active', b.dataset.currency === (state.settings.currency || 'auto'));
        });
        const curSym = getCurrencySymbol();
        const curCode = detectCurrency();
        const coinEl = document.getElementById('coinFx');
        if (coinEl) coinEl.textContent = curSym.length > 2 ? curSym[0] : curSym;
        const logoSym = document.getElementById('logoCoinSymbol');
        if (logoSym) logoSym.textContent = curSym.length > 2 ? curSym[0] : curSym;
        const moneySym = document.getElementById('moneyModalCurrencySymbol');
        if (moneySym) moneySym.textContent = curSym;
        const adjustSym = document.getElementById('adjustCurrencySymbol');
        if (adjustSym) adjustSym.textContent = curSym;
        const goalAmtLbl = document.getElementById('goalAmountFieldLabel');
        if (goalAmtLbl) goalAmtLbl.textContent = lang === 'en' ? `Target amount (${curCode})` : `Doelbedrag (${curSym})`;
        const setTxt = (id, val) => {
          const el = document.getElementById(id);
          if (el) el.textContent = val;
        };
        const setHtml = (id, val) => {
          const el = document.getElementById(id);
          if (el) el.innerHTML = val;
        };

        const activePigName = (state && state.settings && state.settings.pigName ? state.settings.pigName.trim() : '') || 'Knorrie';
        setTxt('headerTitle', activePigName);
        setTxt('heroGoalBtnLabel', lang === 'en' ? 'Goal' : 'Spaardoel');
        const heroGoalBtnEl = document.getElementById('heroGoalBtn');
        if (heroGoalBtnEl) {
          heroGoalBtnEl.setAttribute('aria-label', lang === 'en' ? 'Set savings goal' : 'Spaardoel instellen');
        }
        setTxt('openDepositBtn', t('addMoney'));
        setTxt('openWithdrawBtn', t('takeMoney'));
        setTxt('quickModeInBtn', t('inLabel'));
        setTxt('quickModeOutBtn', t('outLabel'));
        setTxt('goOverviewBtn', t('seeAll'));
        setTxt('toastUndoBtn', t('undo'));
        setTxt('testDepositSoundBtn', t('testCoin'));
        setTxt('languageLabel', t('languageLabel'));
        setTxt('groupPigTitle', t('groupPig'));
        setTxt('groupLookTitle', t('groupLook'));
        setTxt('groupSoundTitle', t('groupSound'));
        setTxt('groupDataTitle', t('groupData'));
        setTxt('openAdjustBtn', t('adjustTitle'));
        setTxt('confirmCancelBtn', t('btnCancel'));
        setTxt('confirmOkBtn', t('btnConfirm'));
        setTxt('applyAdjustBtn', t('adjustBtn'));
        const adjustH2 = document.querySelector('#adjustModal .modal-head h2');
        if (adjustH2) adjustH2.textContent = t('adjustTitle');
        const adjustInp = document.getElementById('adjustInput');
        if (adjustInp) adjustInp.placeholder = detectLang() === 'en' ? '0.00' : '0,00';
        const adjustClose = document.getElementById('closeAdjustBtn');
        if (adjustClose) adjustClose.setAttribute('aria-label', detectLang() === 'en' ? 'Close' : 'Sluit');

        const isEn = lang === 'en';
        setTxt('pigNameFieldLabel', isEn ? 'Piggy bank name' : 'Naam van je spaarvarken');
        setTxt('userNameFieldLabel', isEn ? 'Your name (optional)' : 'Jouw naam (optioneel)');
        setTxt('goalToggleTitle', isEn ? 'Show savings goal' : 'Spaardoel tonen');
        setTxt('goalToggleDesc', isEn ? 'Track a progress bar beneath your balance.' : 'Volg een voortgangsbalk onder je saldo.');
        setTxt('goalNameFieldLabel', isEn ? 'Goal name' : 'Naam van je doel');
        setTxt('goalAmountFieldLabel', isEn ? 'Target amount (€)' : 'Doelbedrag (€)');
        setTxt('themeLabel', isEn ? 'Theme' : 'Thema');
        setTxt('blurFieldLabel', isEn ? 'Glass blur' : 'Glasvervaging (blur)');
        setTxt('soundToggleTitle', isEn ? 'Sound effects' : 'Geluidseffecten');
        setTxt('soundToggleDesc', isEn ? 'Hear a coin drop into the piggy bank when saving.' : 'Hoor een muntje in het spaarvarken vallen als je spaart.');
        setTxt('hapticToggleTitle', isEn ? 'Haptic feedback' : 'Trilfeedback');
        setTxt('hapticToggleDesc', isEn ? 'Short tap when pressing buttons.' : 'Korte tik bij het indrukken van knoppen.');
        setTxt('hideDefTitle', isEn ? 'Hide balance by default' : 'Saldo standaard verbergen');
        setTxt('hideDefDesc', isEn ? 'Start with •••• for extra privacy.' : 'Start met •••• voor extra privacy.');
        setTxt('clearTxBtn', isEn ? 'Clear all transactions' : 'Alle transacties wissen');
        setTxt('resetAppBtn', isEn ? 'Reset app' : 'App resetten');

        const quickTitle = document.querySelector('.quick-title');
        if (quickTitle) quickTitle.textContent = t('quickTap');
        const navHome = document.querySelector('[data-nav="home"] span');
        if (navHome) navHome.textContent = t('navHome');
        const navOverview = document.querySelector('[data-nav="overview"] span');
        if (navOverview) navOverview.textContent = t('navOverview');
        const navSettings = document.querySelector('[data-nav="settings"] span');
        if (navSettings) navSettings.textContent = t('navSettings');

        const recentHeading = document.querySelector('#screen-home .section-head h2');
        if (recentHeading) recentHeading.textContent = t('recentTitle');
        const overviewHeadings = document.querySelectorAll('#screen-overview .section-head h2');
        if (overviewHeadings[0]) overviewHeadings[0].textContent = t('chartTitle');
        if (overviewHeadings[1]) overviewHeadings[1].textContent = t('historyTitle');
        const statLabels = document.querySelectorAll('#screen-overview .stat-label');
        if (statLabels[0]) statLabels[0].textContent = t('statIn');
        if (statLabels[1]) statLabels[1].textContent = t('statOut');
        if (statLabels[2]) statLabels[2].textContent = t('statCount');
        if (statLabels[3]) statLabels[3].textContent = t('statBiggest');
        const filterAllBtn = document.querySelector('[data-filter="all"]');
        const filterInBtn = document.querySelector('[data-filter="in"]');
        const filterOutBtn = document.querySelector('[data-filter="out"]');
        if (filterAllBtn) filterAllBtn.textContent = t('filterAll');
        if (filterInBtn) filterInBtn.textContent = t('inLabel');
        if (filterOutBtn) filterOutBtn.textContent = t('outLabel');

        const searchEl = document.getElementById('txSearchInput');
        if (searchEl) searchEl.placeholder = t('searchPlaceholder');
        const noteEl = document.getElementById('noteInput');
        if (noteEl) noteEl.placeholder = t('notePlaceholder');
        const calcInputEl = document.getElementById('calcInput');
        if (calcInputEl) calcInputEl.placeholder = '';

        const pressLabel = document.querySelector('[data-i18n="pressEffectLabel"]');
        if (pressLabel) pressLabel.textContent = t('pressEffectLabel');
        const motionMap = t('motionLabels');
        if (motionMap) {
          document.querySelectorAll('[data-motion]').forEach((b) => {
            if (motionMap[b.dataset.motion]) b.textContent = motionMap[b.dataset.motion];
          });
        }
        const themeMap = t('themeLabels');
        if (themeMap) {
          document.querySelectorAll('[data-theme-label]').forEach((el) => {
            if (themeMap[el.dataset.themeLabel]) el.textContent = themeMap[el.dataset.themeLabel];
          });
        }
        const autoLangBtn = document.querySelector('[data-lang="auto"]');
        if (autoLangBtn) autoLangBtn.textContent = t('langAuto');
        const adjustTitleEl = document.querySelector('#adjustModal .modal-head h2');
        if (adjustTitleEl) adjustTitleEl.textContent = t('adjustTitle');
        const recentEmpty = document.querySelector('#recentTxList .empty-state');
        if (recentEmpty) setHtml('recentTxEmpty', t('noMovements'));
      }

      function updateSyncUI() {
        // Sync-functie is verwijderd; geen UI-update nodig.
      }

      // Veilige rekenmachine-parser zonder eval/Function (ondersteunt +, -, *, /, haakjes en komma's)
      function safeEvalMath(raw) {
        const expr = String(raw || '')
          .trim()
          .replace(/,/g, '.')
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/−/g, '-')
          .replace(/\s+/g, '');
        if (!expr || !/^[0-9+\-*/().]+$/.test(expr)) return NaN;

        let pos = 0;
        const peek = () => expr[pos];
        const eat = () => expr[pos++];

        function parseExpr() {
          let val = parseTerm();
          while (peek() === '+' || peek() === '-') {
            const op = eat();
            const rhs = parseTerm();
            val = op === '+' ? val + rhs : val - rhs;
          }
          return val;
        }
        function parseTerm() {
          let val = parseFactor();
          while (peek() === '*' || peek() === '/') {
            const op = eat();
            const rhs = parseFactor();
            if (op === '/' && rhs === 0) return NaN;
            val = op === '*' ? val * rhs : val / rhs;
          }
          return val;
        }
        function parseFactor() {
          if (peek() === '+') { eat(); return parseFactor(); }
          if (peek() === '-') { eat(); return -parseFactor(); }
          if (peek() === '(') {
            eat();
            const val = parseExpr();
            if (eat() !== ')') return NaN;
            return val;
          }
          const start = pos;
          let dotCount = 0;
          while ((peek() >= '0' && peek() <= '9') || peek() === '.') {
            if (peek() === '.') dotCount++;
            if (dotCount > 1) return NaN;
            eat();
          }
          if (pos === start) return NaN;
          return Number(expr.slice(start, pos));
        }

        const result = parseExpr();
        if (pos !== expr.length || !Number.isFinite(result)) return NaN;
        return result;
      }

      function renderQuickChips() {
        const grid = document.getElementById('quickChipsGrid');
        if (!grid) return;
        grid.innerHTML = '';
        state.settings.quickAmountsCents.forEach((cents) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `amount-chip ${quickMode === 'in' ? 'mode-in' : 'mode-out'}`;
          btn.setAttribute('data-liquid-btn', '');
          btn.textContent = `${quickMode === 'in' ? '+' : '−'} ${formatChipCents(cents)}`;
          btn.addEventListener('click', () => {
            if (quickMode === 'out' && cents > getBalanceCents()) {
              showSpeech(t('errNotEnough'));
              const svg = document.getElementById('piggySvg');
              if (svg) {
                svg.classList.remove('wiggle');
                void svg.offsetWidth;
                svg.classList.add('wiggle');
              }
              playSound('error');
              showToast(t('toastNotEnough'));
              return;
            }
            addTransaction({ type: quickMode, amountCents: cents, label: quickMode === 'in' ? 'Zakgeld' : 'Iets leuks' });
          });
          grid.appendChild(btn);
        });

        // Vul de 2 vrije vakjes naast € 50 met de ingebouwde mini-rekenmachinebalk
        const calcWrap = document.createElement('div');
        calcWrap.className = `quick-calc-slot ${quickMode === 'in' ? 'mode-in' : 'mode-out'}`;
        calcWrap.innerHTML = `
          <span aria-hidden="true" style="font-size:0.92rem;flex-shrink:0;">🧮</span>
          <input type="text" id="quickCalcInput" placeholder="" autocomplete="off" inputmode="decimal" />
          <span class="quick-calc-preview" id="quickCalcPreview"></span>
          <button type="button" class="quick-calc-op" data-quick-op="+" data-liquid-btn aria-label="Plus">+</button>
          <button type="button" class="quick-calc-op" data-quick-op="-" data-liquid-btn aria-label="Min">−</button>
          <button type="button" class="quick-calc-go" id="quickCalcGoBtn" data-liquid-btn aria-label="Bereken en voeg toe">=</button>
        `;
        grid.appendChild(calcWrap);

        const updateQuickPreview = () => {
          const inp = calcWrap.querySelector('#quickCalcInput');
          const prev = calcWrap.querySelector('#quickCalcPreview');
          if (!inp || !prev) return;
          const raw = inp.value.trim();
          if (!raw) {
            prev.textContent = '';
            prev.classList.remove('has-val');
            return;
          }
          const result = safeEvalMath(raw);
          if (Number.isFinite(result) && result > 0) {
            prev.textContent = `= ${formatChipCents(Math.round(result * 100))}`;
            prev.classList.add('has-val');
          } else {
            prev.textContent = '';
            prev.classList.remove('has-val');
          }
        };

        const runQuickCalc = () => {
          const inp = document.getElementById('quickCalcInput');
          if (!inp) return;
          const result = safeEvalMath(inp.value);
          if (!Number.isFinite(result) || result <= 0) {
            showToast(t('errInvalidAmt'));
            return;
          }
          const cents = Math.round(result * 100);
          if (quickMode === 'out' && cents > getBalanceCents()) {
            showSpeech(t('errNotEnough'));
            const svg = document.getElementById('piggySvg');
            if (svg) {
              svg.classList.remove('wiggle');
              void svg.offsetWidth;
              svg.classList.add('wiggle');
            }
            playSound('error');
            showToast(t('toastNotEnough'));
            return;
          }
          addTransaction({ type: quickMode, amountCents: cents, label: quickMode === 'in' ? 'Zakgeld' : 'Iets leuks' });
          inp.value = '';
          updateQuickPreview();
        };

        const goBtn = calcWrap.querySelector('#quickCalcGoBtn');
        const calcInp = calcWrap.querySelector('#quickCalcInput');
        calcWrap.querySelectorAll('[data-quick-op]').forEach((opBtn) => {
          opBtn.addEventListener('click', () => {
            if (!calcInp) return;
            const op = opBtn.dataset.quickOp;
            calcInp.value = calcInp.value.trim() ? `${calcInp.value.trim()} ${op} ` : '';
            calcInp.focus();
            updateQuickPreview();
          });
        });
        if (goBtn) goBtn.addEventListener('click', runQuickCalc);
        if (calcInp) {
          calcInp.addEventListener('input', updateQuickPreview);
          calcInp.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              runQuickCalc();
            }
          });
        }
      }

      function spawnSparkles(customIcons = null) {
        const layer = document.getElementById('sparkleLayer');
        const icons = Array.isArray(customIcons) && customIcons.length
          ? customIcons
          : ['✨', '💖', '⭐', '🪙', '🎉'];
        const count = customIcons ? 5 : 8;
        for (let i = 0; i < count; i++) {
          const sp = document.createElement('span');
          sp.className = 'sparkle';
          sp.textContent = icons[i % icons.length];
          const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
          const dist = 54 + Math.random() * 44;
          sp.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
          sp.style.setProperty('--ty', `${Math.sin(angle) * dist - 18}px`);
          sp.style.setProperty('--rot', `${Math.floor(Math.random() * 60 - 30)}deg`);
          layer.appendChild(sp);
          setTimeout(() => sp.remove(), 950);
        }
      }

      function spawnConfetti(count = 28) {
        const colors = ['#10b981', '#f472b6', '#fbbf24', '#38bdf8', '#a78bfa', '#fb7185'];
        for (let i = 0; i < count; i++) {
          const piece = document.createElement('span');
          piece.className = 'confetti-piece';
          piece.style.left = `${Math.random() * 100}vw`;
          piece.style.background = colors[i % colors.length];
          piece.style.animationDelay = `${(Math.random() * 0.45).toFixed(2)}s`;
          piece.style.setProperty('--dur', `${(2 + Math.random() * 1.4).toFixed(2)}s`);
          piece.style.setProperty('--drift', `${Math.round((Math.random() - 0.5) * 140)}px`);
          piece.style.setProperty('--spin', `${Math.round(360 + Math.random() * 540)}deg`);
          document.body.appendChild(piece);
          setTimeout(() => piece.remove(), 4000);
        }
      }

      /* ============================
         Navigation & Liquid Glass Bar
         ============================ */
      function updateNavIndicator() {
        const nav = document.getElementById('bottomNav');
        const ind = document.getElementById('navIndicator');
        if (!nav || !ind) return;
        const active = nav.querySelector('.nav-btn.active');
        if (!active) return;
        const navRect = nav.getBoundingClientRect();
        const btnRect = active.getBoundingClientRect();
        if (!navRect.width || !btnRect.width) return;
        const offsetX = btnRect.left - navRect.left - nav.clientLeft;
        ind.style.width = `${btnRect.width}px`;
        ind.style.transform = `translate3d(${offsetX}px, 0, 0)`;
      }

      function bindNavGlassEffects() {
        const nav = document.getElementById('bottomNav');
        if (!nav) return;
        const moveGlow = (e) => {
          const rect = nav.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          nav.style.setProperty('--nx', `${x.toFixed(1)}%`);
          nav.style.setProperty('--ny', `${y.toFixed(1)}%`);
          nav.classList.add('is-glass-active');
        };
        const clearGlow = () => nav.classList.remove('is-glass-active');
        nav.addEventListener('pointerdown', moveGlow, { passive: true });
        nav.addEventListener('pointermove', moveGlow, { passive: true });
        nav.addEventListener('pointerup', clearGlow, { passive: true });
        nav.addEventListener('pointerleave', clearGlow, { passive: true });
        nav.addEventListener('pointercancel', clearGlow, { passive: true });
        window.addEventListener('resize', updateNavIndicator, { passive: true });
      }

      function switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach((s) => {
          s.classList.toggle('active', s.id === `screen-${screenId}`);
        });
        document.querySelectorAll('.nav-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.nav === screenId);
        });
        requestAnimationFrame(updateNavIndicator);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (screenId === 'overview') renderChart();
      }

      /* ============================
         Modals, Transactions & Chart Rendering
         ============================ */
      function renderLabelChips() {
        const wrap = document.getElementById('labelChipsWrap');
        if (!wrap) return;
        wrap.innerHTML = '';
        LABELS.forEach((lbl) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `label-chip${selectedLabel === lbl.id ? ' active' : ''}`;
          btn.setAttribute('data-liquid-btn', '');
          btn.textContent = `${lbl.icon} ${getLabelText(lbl.id)}`;
          btn.addEventListener('click', () => {
            selectedLabel = lbl.id;
            renderLabelChips();
          });
          wrap.appendChild(btn);
        });
      }

      function openMoneyModal(mode) {
        moneyModalMode = mode === 'out' ? 'out' : 'in';
        const titleEl = document.getElementById('moneyModalTitle');
        const confirmBtn = document.getElementById('confirmMoneyBtn');
        const moneyInput = document.getElementById('moneyInput');
        const calcInput = document.getElementById('calcInput');
        const noteInput = document.getElementById('noteInput');
        const errEl = document.getElementById('moneyError');

        if (titleEl) titleEl.textContent = moneyModalMode === 'in' ? t('modalInTitle') : t('modalOutTitle');
        if (confirmBtn) {
          confirmBtn.textContent = moneyModalMode === 'in' ? t('modalInBtn') : t('modalOutBtn');
          confirmBtn.classList.toggle('cta-in', moneyModalMode === 'in');
          confirmBtn.classList.toggle('cta-out', moneyModalMode === 'out');
        }
        if (moneyInput) moneyInput.value = '';
        if (calcInput) calcInput.value = '';
        const calcPrev = document.getElementById('calcPreview');
        if (calcPrev) calcPrev.textContent = '';
        if (noteInput) noteInput.value = '';
        if (errEl) errEl.textContent = '';

        if (!LABELS.some((l) => l.id === selectedLabel)) selectedLabel = 'Zakgeld';
        renderLabelChips();

        const modal = document.getElementById('moneyModal');
        if (modal) modal.classList.add('open');
        if (moneyInput) setTimeout(() => moneyInput.focus(), 120);
      }

      function renderTxItem(tx) {
        const lblObj = LABELS.find((l) => l.id === tx.label) || LABELS[LABELS.length - 1];
        const item = document.createElement('div');
        item.className = 'tx-item';

        const iconEl = document.createElement('div');
        iconEl.className = 'tx-icon';
        iconEl.textContent = lblObj.icon;

        const metaEl = document.createElement('div');
        metaEl.className = 'tx-meta';

        const titleEl = document.createElement('div');
        titleEl.className = 'tx-title';
        titleEl.textContent = tx.note ? `${getLabelText(tx.label)} · ${tx.note}` : getLabelText(tx.label);

        const subEl = document.createElement('div');
        subEl.className = 'tx-sub';
        try {
          const d = new Date(tx.createdAt);
          const locale = detectLang() === 'en' ? 'en-GB' : 'nl-NL';
          subEl.textContent = d.toLocaleString(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
        } catch {
          subEl.textContent = '';
        }
        metaEl.append(titleEl, subEl);

        const formatted = formatCents(tx.amountCents);
        const amtEl = document.createElement('div');
        amtEl.className = `tx-amt ${tx.type === 'in' ? 'in' : 'out'}`;
        amtEl.textContent = balanceHidden ? `${tx.type === 'in' ? '+' : '−'} € •••` : `${tx.type === 'in' ? '+' : '−'} ${formatted}`;

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'tx-del';
        delBtn.setAttribute('data-liquid-btn', '');
        delBtn.setAttribute('aria-label', t('confirmDelTitle'));
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', () => {
          openConfirm(
            t('confirmDelTitle'),
            t('confirmDelMsg', formatted, getLabelText(tx.label)),
            () => {
              removeTransaction(tx.id);
              showToast(t('toastDeleted'));
            }
          );
        });

        item.append(iconEl, metaEl, amtEl, delBtn);
        return item;
      }

      function renderChart() {
        const wrap = document.getElementById('balanceChart');
        if (!wrap) return;
        if (!state.transactions.length) {
          wrap.innerHTML = `<div class="empty-state" style="height:100%;display:grid;place-items:center;">${t('chartEmpty')}</div>`;
          return;
        }
        const ordered = [...state.transactions].reverse();
        let running = 0;
        const points = [0];
        ordered.forEach((tx) => {
          running += tx.type === 'in' ? tx.amountCents : -tx.amountCents;
          points.push(running);
        });

        const w = 360;
        const h = 144;
        const padX = 16;
        const padY = 18;
        const minVal = Math.min(0, ...points);
        const maxVal = Math.max(100, ...points);
        const range = Math.max(1, maxVal - minVal);

        const coords = points.map((val, i) => {
          const x = points.length === 1 ? w / 2 : padX + (i / (points.length - 1)) * (w - padX * 2);
          const y = padY + (1 - (val - minVal) / range) * (h - padY * 2);
          return { x, y };
        });

        const lineD = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
        const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${(h - padY).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(h - padY).toFixed(1)} Z`;
        const last = coords[coords.length - 1];

        wrap.innerHTML = `
          <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--chart-fill-1)"/>
                <stop offset="100%" stop-color="var(--chart-fill-2)"/>
              </linearGradient>
            </defs>
            <path d="${areaD}" fill="url(#chartAreaGrad)"/>
            <path d="${lineD}" fill="none" stroke="var(--chart-stroke)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="4.5" fill="var(--chart-stroke)"/>
            <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="8.5" fill="var(--chart-stroke)" opacity="0.22"/>
          </svg>
        `;
      }

      function renderGoalCard(bal) {
        const goalBtn = document.getElementById('goalCardBtn');
        if (!goalBtn) return;
        const enabled = Boolean(state.settings.goalEnabled && state.settings.goalAmountCents > 0);
        goalBtn.style.display = enabled ? 'block' : 'none';
        if (!enabled) return;

        const target = state.settings.goalAmountCents;
        const pct = Math.max(0, Math.min(100, Math.round((bal / target) * 100)));
        const remain = Math.max(0, target - bal);
        const goalName = (state.settings.goalName || 'Spaardoel').trim();

        const nameEl = document.getElementById('goalNameDisplay');
        const pctEl = document.getElementById('goalPctDisplay');
        const fillEl = document.getElementById('goalFill');
        const curEl = document.getElementById('goalCurrentText');
        const remEl = document.getElementById('goalRemainText');
        if (nameEl) nameEl.textContent = `🎯 ${goalName}`;
        if (pctEl) pctEl.textContent = `${pct}%`;
        if (fillEl) fillEl.style.width = `${pct}%`;
        if (curEl) curEl.textContent = balanceHidden ? '€ ••••' : t('savedText', formatCents(bal));
        if (remEl) remEl.textContent = remain <= 0 ? t('goalReached') : (balanceHidden ? '€ ••••' : t('toGo', formatCents(remain)));
      }

      function renderAll() {
        applyThemeAndGlass();

        const bal = getBalanceCents();
        const pigName = (state.settings.pigName || 'Knorrie').trim() || 'Knorrie';

        const pigLabelEl = document.getElementById('pigNameLabel');
        const balEl = document.getElementById('balanceDisplay');
        const hintEl = document.getElementById('balanceHint');
        const eyeBtn = document.getElementById('toggleHideBtn');
        if (pigLabelEl) pigLabelEl.textContent = t('balanceLabel', pigName);
        if (balEl) balEl.textContent = balanceHidden ? '€ ••••' : formatCents(bal);
        if (hintEl) {
          hintEl.textContent = state.transactions.length
            ? t('movementsSaved', state.transactions.length)
            : t('firstCoinHint', pigName);
        }
        if (eyeBtn) eyeBtn.setAttribute('aria-pressed', String(balanceHidden));
        renderGoalCard(bal);
        const heroGoalBtnEl = document.getElementById('heroGoalBtn');
        if (heroGoalBtnEl) {
          heroGoalBtnEl.classList.toggle('is-active', Boolean(state.settings.goalEnabled && state.settings.goalAmountCents > 0));
        }
        // Arme, hongerige, blije, rijke & gouden look voor Knorrie op basis van saldo
        const piggySvgState = document.getElementById('piggySvg');
        const brokeOverlay = document.getElementById('pigBrokeOverlay');
        const richOverlay = document.getElementById('pigRichOverlay');
        const smileEl = document.getElementById('pigSmile');
        const isBroke = bal <= 0;
        const isLow = bal > 0 && bal < 500;
        const isRich = bal >= 5000;
        const isGold = bal >= 10000;
        if (piggySvgState) {
          piggySvgState.classList.toggle('is-broke', isBroke);
          piggySvgState.classList.toggle('is-low', isLow);
          piggySvgState.classList.toggle('is-rich', isRich && !isGold);
          piggySvgState.classList.toggle('is-gold', isGold);
        }
        if (brokeOverlay) brokeOverlay.style.display = (isBroke || isLow) ? '' : 'none';
        if (richOverlay) richOverlay.style.display = isRich ? '' : 'none';
        if (smileEl) {
          smileEl.setAttribute(
            'd',
            isBroke
              ? 'M169 140 Q179 131 189 140'
              : (isLow
                ? 'M169 137 Q179 137 189 136'
                : (isRich ? 'M166 133 Q179 146 192 134' : 'M168 134 Q179 143 190 135'))
          );
        }

        const qIn = document.getElementById('quickModeInBtn');
        const qOut = document.getElementById('quickModeOutBtn');
        if (qIn) qIn.classList.toggle('active', quickMode === 'in');
        if (qOut) qOut.classList.toggle('active', quickMode === 'out');
        renderQuickChips();

        // Recent transactions (max 5)
        const recentList = document.getElementById('recentTxList');
        if (recentList) {
          recentList.innerHTML = '';
          if (!state.transactions.length) {
            const empty = document.createElement('div');
            empty.className = 'empty-state';
            empty.id = 'recentTxEmpty';
            empty.innerHTML = t('noMovements');
            recentList.appendChild(empty);
          } else {
            state.transactions.slice(0, 5).forEach((tx) => recentList.appendChild(renderTxItem(tx)));
          }
        }

        // Overview stats
        let totalIn = 0;
        let totalOut = 0;
        let biggest = 0;
        state.transactions.forEach((tx) => {
          if (tx.type === 'in') {
            totalIn += tx.amountCents;
            if (tx.amountCents > biggest) biggest = tx.amountCents;
          } else {
            totalOut += tx.amountCents;
          }
        });
        const statInEl = document.getElementById('statTotalIn');
        const statOutEl = document.getElementById('statTotalOut');
        const statCntEl = document.getElementById('statCount');
        const statBigEl = document.getElementById('statBiggest');
        if (statInEl) statInEl.textContent = balanceHidden ? '€ ••••' : formatCents(totalIn);
        if (statOutEl) statOutEl.textContent = balanceHidden ? '€ ••••' : formatCents(totalOut);
        if (statCntEl) statCntEl.textContent = String(state.transactions.length);
        if (statBigEl) statBigEl.textContent = balanceHidden ? '€ ••••' : formatCents(biggest);

        renderChart();

        // Full history list with filter + search
        const fullList = document.getElementById('fullTxList');
        if (fullList) {
          const query = (document.getElementById('txSearchInput')?.value || '').trim().toLowerCase();
          const filtered = state.transactions.filter((tx) => {
            if (currentFilter !== 'all' && tx.type !== currentFilter) return false;
            if (!query) return true;
            const labelNl = String(tx.label || '').toLowerCase();
            const labelTranslated = getLabelText(tx.label).toLowerCase();
            const note = String(tx.note || '').toLowerCase();
            return labelNl.includes(query) || labelTranslated.includes(query) || note.includes(query);
          });
          fullList.innerHTML = '';
          if (!filtered.length) {
            const empty = document.createElement('div');
            empty.className = 'empty-state';
            empty.textContent = t('noTxFound');
            fullList.appendChild(empty);
          } else {
            filtered.forEach((tx) => fullList.appendChild(renderTxItem(tx)));
          }
        }

        // Sync settings inputs & switches safely
        const soundEl = document.getElementById('soundToggle');
        const hapticEl = document.getElementById('hapticToggle');
        const hideDefEl = document.getElementById('hideDefaultToggle');
        const goalToggle = document.getElementById('goalEnabledToggle');
        const goalFields = document.getElementById('goalFieldsWrap');
        const blurEl = document.getElementById('blurRange');
        const pigNameIn = document.getElementById('pigNameInput');
        const userNameIn = document.getElementById('userNameInput');
        const goalNameIn = document.getElementById('goalNameInput');
        const goalAmtIn = document.getElementById('goalAmountInput');

        if (soundEl) soundEl.checked = Boolean(state.settings.sound);
        if (hapticEl) hapticEl.checked = Boolean(state.settings.haptic);
        if (hideDefEl) hideDefEl.checked = Boolean(state.settings.hideDefault);
        if (goalToggle) goalToggle.checked = Boolean(state.settings.goalEnabled);
        if (goalFields) goalFields.style.display = state.settings.goalEnabled ? 'flex' : 'none';
        if (blurEl && document.activeElement !== blurEl) blurEl.value = String(state.settings.blur);
        if (pigNameIn && document.activeElement !== pigNameIn) pigNameIn.value = state.settings.pigName || 'Knorrie';
        if (userNameIn && document.activeElement !== userNameIn) userNameIn.value = state.settings.userName || '';
        if (goalNameIn && document.activeElement !== goalNameIn) goalNameIn.value = state.settings.goalName || 'Spaardoel';
        if (goalAmtIn && document.activeElement !== goalAmtIn) {
          goalAmtIn.value = ((state.settings.goalAmountCents || 10000) / 100).toFixed(2).replace('.', ',');
        }
      }

      /* ============================
         Event Bindings
         ============================ */
      on('headerSettingsBtn', 'click', () => switchScreen('settings'));
      on('goOverviewBtn', 'click', () => switchScreen('overview'));
      on('goalCardBtn', 'click', () => switchScreen('settings'));

      function openGoalModal() {
        const isEn = detectLang() === 'en';
        const curSym = getCurrencySymbol();
        const curCode = detectCurrency();
        const modal = document.getElementById('goalModal');
        const titleEl = document.getElementById('goalModalTitle');
        const nameLbl = document.getElementById('goalModalNameLabel');
        const nameInp = document.getElementById('goalModalNameInput');
        const amtLbl = document.getElementById('goalModalAmountLabel');
        const amtInp = document.getElementById('goalModalAmountInput');
        const errEl = document.getElementById('goalModalError');
        const removeBtn = document.getElementById('goalModalRemoveBtn');
        const saveBtn = document.getElementById('goalModalSaveBtn');

        if (titleEl) titleEl.textContent = isEn ? 'Set savings goal' : 'Spaardoel instellen';
        if (nameLbl) nameLbl.textContent = isEn ? 'What are you saving for?' : 'Waar spaar je voor?';
        if (nameInp) {
          nameInp.placeholder = isEn ? 'e.g. New bike' : 'Bijv. Nieuwe fiets';
          const savedName = (state.settings.goalName || '').trim();
          nameInp.value = state.settings.goalEnabled
            ? savedName
            : (savedName && savedName !== 'Spaardoel' && savedName !== 'Savings goal' ? savedName : '');
        }
        if (amtLbl) amtLbl.textContent = isEn ? `Target amount (${curCode})` : `Doelbedrag (${curSym})`;
        if (amtInp) {
          amtInp.placeholder = isEn ? 'e.g. 100.00' : 'Bijv. 100,00';
          amtInp.value = state.settings.goalAmountCents > 0
            ? (state.settings.goalAmountCents / 100).toFixed(2).replace('.', ',')
            : '';
        }
        if (errEl) errEl.textContent = '';
        if (removeBtn) {
          removeBtn.textContent = isEn ? 'Remove' : 'Verwijderen';
          removeBtn.style.display = state.settings.goalEnabled ? 'inline-flex' : 'none';
        }
        if (saveBtn) saveBtn.textContent = isEn ? 'Save' : 'Opslaan';

        if (modal) modal.classList.add('open');
        if (nameInp) setTimeout(() => nameInp.focus(), 120);
      }

      function saveGoalFromModal() {
        const isEn = detectLang() === 'en';
        const curSym = getCurrencySymbol();
        const nameInp = document.getElementById('goalModalNameInput');
        const amtInp = document.getElementById('goalModalAmountInput');
        const errEl = document.getElementById('goalModalError');
        const sheet = document.getElementById('goalModalSheet');

        const cents = parseEuroToCents(amtInp ? amtInp.value : '');
        if (Number.isNaN(cents)) {
          if (errEl) {
            errEl.textContent = isEn
              ? `Enter a valid target amount greater than ${curSym} 0.00.`
              : `Vul een geldig doelbedrag groter dan ${curSym} 0,00 in.`;
          }
          if (sheet) {
            sheet.classList.add('shake');
            setTimeout(() => sheet.classList.remove('shake'), 400);
          }
          return;
        }

        const rawName = (nameInp ? nameInp.value : '').trim();
        const goalName = rawName || (isEn ? 'Savings goal' : 'Spaardoel');

        state.settings.goalName = goalName;
        state.settings.goalAmountCents = cents;
        state.settings.goalEnabled = true;
        saveState();
        renderAll();
        closeAllModals();

        showToast(isEn ? `Goal "${goalName}" saved!` : `Spaardoel "${goalName}" opgeslagen!`);
        showSpeech(
          isEn
            ? `Goal set: "${goalName}" (${formatCents(cents)}). Let's save!`
            : `Spaardoel ingesteld: "${goalName}" (${formatCents(cents)}). Succes met sparen!`,
          4200
        );
      }

      on('heroGoalBtn', 'click', openGoalModal);
      on('closeGoalModalBtn', 'click', closeAllModals);
      on('goalModalSaveBtn', 'click', saveGoalFromModal);
      on('goalModalRemoveBtn', 'click', () => {
        const isEn = detectLang() === 'en';
        state.settings.goalEnabled = false;
        saveState();
        renderAll();
        closeAllModals();
        showToast(isEn ? 'Savings goal removed' : 'Spaardoel verwijderd');
      });
      on('goalModalNameInput', 'keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const amtInp = document.getElementById('goalModalAmountInput');
          if (amtInp && !amtInp.value.trim()) amtInp.focus();
          else saveGoalFromModal();
        }
      });
      on('goalModalAmountInput', 'keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          saveGoalFromModal();
        }
      });
      document.querySelectorAll('.nav-btn').forEach((b) => {
        b.addEventListener('click', () => switchScreen(b.dataset.nav));
      });

      let pigTapCount = 0;
      let pigTapResetTimer = null;
      on('piggyTapBtn', 'click', () => {
        pigTapCount++;
        clearTimeout(pigTapResetTimer);
        if (pigTapCount >= 5) {
          pigTapCount = 0;
          triggerPigReaction('superpet', 0);
        } else if (pigTapCount === 3) {
          triggerPigReaction('pet', 0);
          pigTapResetTimer = setTimeout(() => { pigTapCount = 0; }, 1200);
        } else {
          triggerPigReaction('tap', 0);
          pigTapResetTimer = setTimeout(() => { pigTapCount = 0; }, 1200);
        }
      });

      // Subtiele 3D-kanteling wanneer je met je muis of vinger over de big beweegt
      const piggyBtnEl = document.getElementById('piggyTapBtn');
      const piggySvgEl = document.getElementById('piggySvg');
      if (piggyBtnEl && piggySvgEl) {
        piggyBtnEl.addEventListener('pointermove', (e) => {
          const rect = piggyBtnEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          piggySvgEl.classList.add('is-looking');
          piggySvgEl.style.transform = `rotateY(${(nx * 14).toFixed(1)}deg) rotateX(${(-ny * 10).toFixed(1)}deg) translateY(-2px)`;
        }, { passive: true });
        const resetPigLook = () => {
          piggySvgEl.classList.remove('is-looking');
          piggySvgEl.style.transform = '';
        };
        piggyBtnEl.addEventListener('pointerleave', resetPigLook, { passive: true });
        piggyBtnEl.addEventListener('pointerup', resetPigLook, { passive: true });
        piggyBtnEl.addEventListener('pointercancel', resetPigLook, { passive: true });
      }
      on('toggleHideBtn', 'click', () => {
        balanceHidden = !balanceHidden;
        renderAll();
      });

      on('openDepositBtn', 'click', () => openMoneyModal('in'));
      on('openWithdrawBtn', 'click', () => openMoneyModal('out'));
      on('closeMoneyModalBtn', 'click', closeAllModals);

      on('quickModeInBtn', 'click', () => { quickMode = 'in'; renderAll(); });
      on('quickModeOutBtn', 'click', () => { quickMode = 'out'; renderAll(); });

      document.querySelectorAll('[data-add]').forEach((b) => {
        b.addEventListener('click', () => {
          const inp = document.getElementById('moneyInput');
          if (!inp) return;
          const cur = parseEuroToCentsAllowZero(inp.value) || 0;
          const next = cur + Number(b.dataset.add) * 100;
          inp.value = (next / 100).toFixed(2).replace('.', ',');
        });
      });

      // Ingebouwde mini-rekenmachinebalk in het stort-/opnamescherm
      function updateCalcModalPreview() {
        const calcEl = document.getElementById('calcInput');
        const prevEl = document.getElementById('calcPreview');
        if (!calcEl || !prevEl) return;
        const raw = calcEl.value.trim();
        if (!raw) {
          prevEl.textContent = '';
          return;
        }
        const result = safeEvalMath(raw);
        if (Number.isFinite(result) && result >= 0) {
          prevEl.textContent = `= ${formatCents(Math.round(result * 100))}`;
          prevEl.style.color = 'var(--accent-text)';
        } else {
          prevEl.textContent = '';
        }
      }

      function evaluateCalcBar() {
        const calcEl = document.getElementById('calcInput');
        const moneyEl = document.getElementById('moneyInput');
        const errEl = document.getElementById('moneyError');
        if (!calcEl || !moneyEl) return;
        const raw = calcEl.value.trim();
        if (!raw) return;
        const result = safeEvalMath(raw);
        if (!Number.isFinite(result) || result < 0) {
          if (errEl) errEl.textContent = detectLang() === 'en'
            ? 'Use only numbers and +, -, *, / in the calculator.'
            : 'Gebruik alleen cijfers en +, -, *, / in de rekenmachine.';
          return;
        }
        moneyEl.value = result.toFixed(2).replace('.', ',');
        if (errEl) errEl.textContent = '';
        calcEl.value = '';
        updateCalcModalPreview();
      }

      document.querySelectorAll('[data-calc-op]').forEach((b) => {
        b.addEventListener('click', () => {
          const calcEl = document.getElementById('calcInput');
          const moneyEl = document.getElementById('moneyInput');
          if (!calcEl) return;
          const curMoney = moneyEl ? moneyEl.value.trim() : '';
          if (!calcEl.value.trim() && curMoney) {
            calcEl.value = `${curMoney} ${b.dataset.calcOp} `;
          } else {
            calcEl.value = `${calcEl.value.trim()} ${b.dataset.calcOp} `;
          }
          calcEl.focus();
          updateCalcModalPreview();
        });
      });
      on('calcClearBtn', 'click', () => {
        const calcEl = document.getElementById('calcInput');
        const errEl = document.getElementById('moneyError');
        if (calcEl) calcEl.value = '';
        if (errEl) errEl.textContent = '';
        updateCalcModalPreview();
      });
      on('calcInput', 'input', updateCalcModalPreview);
      on('calcEvalBtn', 'click', evaluateCalcBar);
      on('calcInput', 'keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          evaluateCalcBar();
        }
      });

      on('moneyInput', 'keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const btn = document.getElementById('confirmMoneyBtn');
          if (btn) btn.click();
        }
      });

      on('confirmMoneyBtn', 'click', () => {
        const err = document.getElementById('moneyError');
        const moneyEl = document.getElementById('moneyInput');
        const noteEl = document.getElementById('noteInput');
        const sheet = document.getElementById('moneyModalSheet');
        const cents = parseEuroToCents(moneyEl ? moneyEl.value : '');
        if (Number.isNaN(cents)) {
          if (err) err.textContent = t('errInvalidAmt');
          if (sheet) {
            sheet.classList.add('shake');
            setTimeout(() => sheet.classList.remove('shake'), 400);
          }
          return;
        }
        const ok = addTransaction({
          type: moneyModalMode,
          amountCents: cents,
          label: selectedLabel,
          note: noteEl ? noteEl.value : '',
        });
        if (!ok) {
          if (err) err.textContent = t('errNotEnoughModal');
          playSound('error');
          if (sheet) {
            sheet.classList.add('shake');
            setTimeout(() => sheet.classList.remove('shake'), 400);
          }
          return;
        }
        closeAllModals();
      });

      on('toastUndoBtn', 'click', () => {
        if (lastUndoTxId) {
          removeTransaction(lastUndoTxId);
          lastUndoTxId = null;
          const wrap = document.getElementById('toastWrap');
          if (wrap) wrap.classList.remove('show');
          showToast(t('toastUndone'));
        }
      });

      document.querySelectorAll('[data-filter]').forEach((b) => {
        b.addEventListener('click', () => {
          currentFilter = b.dataset.filter;
          document.querySelectorAll('[data-filter]').forEach((x) => x.classList.toggle('active', x === b));
          renderAll();
        });
      });
      on('txSearchInput', 'input', renderAll);

      // Settings bindings
      on('pigNameInput', 'input', (e) => {
        state.settings.pigName = e.target.value.trim() || 'Knorrie';
        saveState();
        const pigLabelEl = document.getElementById('pigNameLabel');
        if (pigLabelEl) pigLabelEl.textContent = t('balanceLabel', state.settings.pigName);
        const headerTitleEl = document.getElementById('headerTitle');
        if (headerTitleEl) headerTitleEl.textContent = state.settings.pigName;
      });
      on('userNameInput', 'input', (e) => {
        state.settings.userName = e.target.value;
        saveState();
      });
      on('goalEnabledToggle', 'change', (e) => {
        state.settings.goalEnabled = e.target.checked;
        saveState();
        renderAll();
      });
      on('hapticToggle', 'change', (e) => {
        state.settings.haptic = e.target.checked;
        saveState();
      });
      on('goalNameInput', 'input', (e) => {
        state.settings.goalName = e.target.value;
        saveState();
        renderGoalCard(getBalanceCents());
      });
      on('goalAmountInput', 'input', (e) => {
        const cents = parseEuroToCents(e.target.value);
        if (!Number.isNaN(cents)) {
          state.settings.goalAmountCents = cents;
          saveState();
          renderGoalCard(getBalanceCents());
        }
      });
      on('openAdjustBtn', 'click', () => {
        const inp = document.getElementById('adjustInput');
        const err = document.getElementById('adjustError');
        if (inp) inp.value = (getBalanceCents() / 100).toFixed(2).replace('.', ',');
        if (err) err.textContent = '';
        const modal = document.getElementById('adjustModal');
        if (modal) modal.classList.add('open');
        if (inp) setTimeout(() => inp.focus(), 120);
      });
      on('closeAdjustBtn', 'click', closeAllModals);
      on('applyAdjustBtn', 'click', () => {
        const inp = document.getElementById('adjustInput');
        const err = document.getElementById('adjustError');
        const target = parseEuroToCentsAllowZero(inp ? inp.value : '');
        if (Number.isNaN(target)) {
          if (err) err.textContent = t('errInvalidZero');
          return;
        }
        const diff = target - getBalanceCents();
        if (diff !== 0) {
          addTransaction({
            type: diff > 0 ? 'in' : 'out',
            amountCents: Math.abs(diff),
            label: 'Overig',
            note: t('adjustNote'),
          });
        }
        closeAllModals();
      });

      document.querySelectorAll('[data-theme-choice]').forEach((b) => {
        b.addEventListener('click', () => {
          state.settings.theme = b.dataset.themeChoice;
          saveState();
          applyThemeAndGlass();
        });
      });
      on('blurRange', 'input', (e) => {
        state.settings.blur = Number(e.target.value);
        saveState();
        applyThemeAndGlass();
      });
      document.querySelectorAll('[data-motion]').forEach((b) => {
        b.addEventListener('click', () => {
          state.settings.motion = b.dataset.motion;
          saveState();
          applyThemeAndGlass();
          showToast(t('toastPressUpdated'));
        });
      });
      document.querySelectorAll('[data-lang]').forEach((b) => {
        b.addEventListener('click', () => {
          state.settings.language = b.dataset.lang;
          saveState();
          renderAll();
          updateNavIndicator();
          showToast(t('toastLangUpdated'));
        });
      });
      document.querySelectorAll('[data-currency]').forEach((b) => {
        b.addEventListener('click', () => {
          state.settings.currency = b.dataset.currency;
          saveState();
          renderAll();
          showToast(detectLang() === 'en' ? `Currency set to ${detectCurrency()}` : `Valuta ingesteld op ${detectCurrency()}`);
        });
      });
      on('resetAppBtn', 'click', () => {
        openConfirm(t('confirmResetTitle'), t('confirmResetMsg'), () => {
          state = cloneDefaultState();
          balanceHidden = false;
          saveState();
          renderAll();
          updateNavIndicator();
          showToast(t('toastReset'));
        });
      });

      on('clearTxBtn', 'click', () => {
        openConfirm(t('confirmClearTitle'), t('confirmClearMsg'), () => {
          state.transactions = [];
          saveState();
          renderAll();
          showToast(t('toastCleared'));
        });
      });

      // Persoonlijke code & Sync-code (opslaan, ophalen en overzetten naar andere apparaten)
      const PERSONAL_VAULT_PREFIX = 'spaarvarken_vault_';

      function encodeSyncCode(obj) {
        const json = JSON.stringify(obj);
        const bytes = new TextEncoder().encode(json);
        let bin = '';
        bytes.forEach((b) => { bin += String.fromCharCode(b); });
        return 'SV1-' + btoa(bin);
      }

      function decodeSyncCode(raw) {
        const cleaned = String(raw || '').trim();
        if (!cleaned.startsWith('SV1-')) throw new Error('Invalid code');
        const bin = atob(cleaned.slice(4));
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return JSON.parse(new TextDecoder().decode(bytes));
      }

      function applyLoadedState(parsed) {
        if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.transactions)) return false;
        state = {
          version: 2,
          transactions: parsed.transactions,
          settings: {
            ...DEFAULT_STATE.settings,
            ...(parsed.settings || {}),
          },
          lastSyncedAt: parsed.lastSyncedAt || null,
        };
        if (!Array.isArray(state.settings.quickAmountsCents) || !state.settings.quickAmountsCents.length) {
          state.settings.quickAmountsCents = [...DEFAULT_STATE.settings.quickAmountsCents];
        }
        balanceHidden = Boolean(state.settings.hideDefault);
        saveState();
        renderAll();
        updateNavIndicator();
        return true;
      }

      // Opslaan op code & Ophalen met code kiezen alleen de actie; pas Bevestig voert het uit.
      let personalCodeAction = 'save';

      function updatePersonalCodeActionUI() {
        const saveBtn = document.getElementById('saveToCodeBtn');
        const loadBtn = document.getElementById('loadFromCodeBtn');
        if (saveBtn) saveBtn.classList.toggle('primary', personalCodeAction === 'save');
        if (loadBtn) loadBtn.classList.toggle('primary', personalCodeAction === 'load');
      }

      on('saveToCodeBtn', 'click', () => {
        personalCodeAction = 'save';
        updatePersonalCodeActionUI();
      });

      on('loadFromCodeBtn', 'click', () => {
        personalCodeAction = 'load';
        updatePersonalCodeActionUI();
      });

      on('confirmPersonalCodeBtn', 'click', () => {
        const code = (document.getElementById('personalCodeInput')?.value || '').trim().toLowerCase();
        const isEn = detectLang() === 'en';
        if (!code) {
          showToast(isEn ? 'Enter a personal code first' : 'Vul eerst een persoonlijke code in');
          return;
        }
        try {
          if (personalCodeAction === 'save') {
            localStorage.setItem(PERSONAL_VAULT_PREFIX + code, JSON.stringify(state));
            showToast(isEn ? `Saved to code "${code}"!` : `Opgeslagen op code "${code}"!`);
          } else {
            const existing = localStorage.getItem(PERSONAL_VAULT_PREFIX + code);
            if (!existing) {
              showToast(isEn ? `No data found for "${code}"` : `Geen gegevens gevonden voor "${code}"`);
              return;
            }
            const parsed = JSON.parse(existing);
            if (applyLoadedState(parsed)) {
              showToast(isEn ? `Loaded data for "${code}"!` : `Gegevens voor "${code}" opgehaald!`);
            } else {
              showToast(t('errReadCode'));
            }
          }
        } catch {
          showToast(t('errReadCode'));
        }
      });

      on('copySyncCodeBtn', 'click', () => {
        try {
          const code = encodeSyncCode(state);
          const ta = document.createElement('textarea');
          ta.value = code;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          showToast(t('toastCopied'));
        } catch {
          showToast(t('toastCopyFail'));
        }
      });

      on('openSyncCodeModalBtn', 'click', () => {
        const ta = document.getElementById('syncCodeTextarea');
        const err = document.getElementById('syncCodeError');
        if (ta) ta.value = '';
        if (err) err.textContent = '';
        const modal = document.getElementById('syncCodeModal');
        if (modal) modal.classList.add('open');
      });

      on('closeSyncCodeModalBtn', 'click', closeAllModals);

      on('applySyncCodeBtn', 'click', () => {
        const raw = document.getElementById('syncCodeTextarea')?.value || '';
        const err = document.getElementById('syncCodeError');
        if (!raw.trim().startsWith('SV1-')) {
          if (err) err.textContent = t('errInvalidCode');
          return;
        }
        try {
          const parsed = decodeSyncCode(raw);
          if (!applyLoadedState(parsed)) {
            if (err) err.textContent = t('errReadCode');
            return;
          }
          closeAllModals();
          showToast(t('toastRestored'));
        } catch {
          if (err) err.textContent = t('errReadCode');
        }
      });

      // Confirm modal buttons
      on('closeConfirmBtn', 'click', closeAllModals);
      on('confirmCancelBtn', 'click', closeAllModals);
      on('confirmOkBtn', 'click', () => {
        const cb = confirmCallback;
        confirmCallback = null;
        closeAllModals();
        if (typeof cb === 'function') cb();
      });

      // Backdrop click & Escape key close modals
      document.querySelectorAll('.modal-overlay').forEach((overlay) => {
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) closeAllModals();
        });
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
      });

      // Init
      bindLiquidPointer();
      bindNavGlassEffects();
      renderAll();
      requestAnimationFrame(updateNavIndicator);

      // PWA: service worker, updatemelding, installatieknop en theme-color
      (function setupPWA() {
        const L = (nl, en) => (detectLang() === 'en' ? en : nl);
        const isStandalone = () =>
          window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

        // theme-color volgt het gekozen thema (licht blijft het originele groen)
        function syncThemeColor() {
          const theme = document.documentElement.getAttribute('data-theme');
          const bg = getComputedStyle(document.body).getPropertyValue('--bg-base').trim();
          let meta = document.querySelector('meta[name="theme-color"]');
          if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'theme-color';
            document.head.appendChild(meta);
          }
          meta.content = (!theme || theme === 'light' || !bg) ? '#10b981' : bg;
        }
        new MutationObserver(syncThemeColor).observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-theme'],
        });
        syncThemeColor();

        // Installeren
        const installBtn = document.getElementById('installAppBtn');
        const installLabel = document.getElementById('installAppLabel');
        const installRow = installBtn ? installBtn.parentElement : null;
        let deferredPrompt = null;

        function refreshInstallUI() {
          if (installLabel) installLabel.textContent = L('Zet op je startscherm als app', 'Add to your home screen as an app');
          if (installBtn) installBtn.textContent = L('Installeer app', 'Install app');
          if (installRow) installRow.style.display = isStandalone() ? 'none' : '';
        }
        refreshInstallUI();
        new MutationObserver(refreshInstallUI).observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['lang'],
        });

        window.addEventListener('beforeinstallprompt', (e) => {
          e.preventDefault();
          deferredPrompt = e;
        });
        window.addEventListener('appinstalled', () => {
          deferredPrompt = null;
          if (installRow) installRow.style.display = 'none';
          showToast(L('Spaarvarken is geïnstalleerd! 🎉', 'Spaarvarken is installed! 🎉'));
        });

        on('installAppBtn', 'click', async () => {
          if (deferredPrompt) {
            const promptEvent = deferredPrompt;
            deferredPrompt = null;
            promptEvent.prompt();
            await promptEvent.userChoice;
          } else {
            showToast(L(
              'Op iPhone: tik op Deel → Zet op beginscherm. Op Android: menu → App installeren.',
              'On iPhone: tap Share → Add to Home Screen. On Android: menu → Install app.'
            ));
          }
        });

        // Service worker (alleen via https of localhost)
        const canSW = 'serviceWorker' in navigator &&
          (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1');
        if (!canSW) return;

        const hadController = !!navigator.serviceWorker.controller;
        let reloading = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (!hadController || reloading) return; // niet herladen bij de eerste installatie
          reloading = true;
          location.reload();
        });

        function offerUpdate(worker) {
          const old = document.querySelector('.pwa-toast');
          if (old) old.remove();
          const el = document.createElement('div');
          el.className = 'pwa-toast';
          el.setAttribute('role', 'status');

          const body = document.createElement('div');
          const title = document.createElement('strong');
          title.textContent = L('Nieuwe versie beschikbaar', 'New version available');
          const text = document.createElement('p');
          text.textContent = L('Vernieuw om de laatste verbeteringen te gebruiken.', 'Refresh to get the latest improvements.');
          body.append(title, text);

          const row = document.createElement('div');
          row.className = 'btn-row';
          const refreshBtn = document.createElement('button');
          refreshBtn.type = 'button';
          refreshBtn.className = 'btn-pill primary';
          refreshBtn.setAttribute('data-liquid-btn', '');
          refreshBtn.textContent = L('Vernieuwen', 'Refresh');
          refreshBtn.addEventListener('click', () => {
            el.remove();
            worker.postMessage({ type: 'SKIP_WAITING' });
          });
          const laterBtn = document.createElement('button');
          laterBtn.type = 'button';
          laterBtn.className = 'btn-pill';
          laterBtn.setAttribute('data-liquid-btn', '');
          laterBtn.textContent = L('Later', 'Later');
          laterBtn.addEventListener('click', () => el.remove());
          row.append(refreshBtn, laterBtn);

          el.append(body, row);
          document.body.appendChild(el);
        }

        async function registerSW() {
          try {
            const reg = await navigator.serviceWorker.register('sw.js');
            if (reg.waiting && navigator.serviceWorker.controller) offerUpdate(reg.waiting);
            reg.addEventListener('updatefound', () => {
              const w = reg.installing;
              if (!w) return;
              w.addEventListener('statechange', () => {
                if (w.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(w);
              });
            });
            // Zoek naar updates zodra de app weer in beeld komt
            document.addEventListener('visibilitychange', () => {
              if (!document.hidden) reg.update().catch(() => {});
            });
          } catch (err) {
            console.warn('Service worker registreren mislukt:', err);
          }
        }
        if (document.readyState === 'complete') registerSW();
        else window.addEventListener('load', registerSW);
      })();

      // Knorrie begroet je elke keer op een vrolijke, wisselende manier bij het opstarten
      setTimeout(() => {
        const isEn = detectLang() === 'en';
        const namePart = state.settings.userName.trim() ? ` ${state.settings.userName.trim()}` : '';
        const greetings = isEn ? [
          `Hey${namePart}! 🐷 Nice to see you again! Ready to make your savings grow?`,
          `Oink oink${namePart}! ✨ Your piggy bank missed you!`,
          `Welcome back${namePart}! 🪙 Shall we save a little something today?`,
          `Hi${namePart}! I'm happy you're here! Let's make those coins count! 💖`,
          `Look who's back${namePart}! 🐽 I've got room for more coins!`
        ] : [
          `Hee${namePart}! 🐷 Wat leuk dat je er weer bent! Zullen we lekker verder sparen?`,
          `Knor knor${namePart}! ✨ Ik heb je gemist!`,
          `Welkom terug${namePart}! 🪙 Heb je vandaag iets leuks om te sparen?`,
          `Jaaa, je bent er weer${namePart}! 💖 Mijn spaarbuikje is er klaar voor!`,
          `Hé, daar ben je${namePart}! 🐽 Tijd om je spaarpot te laten groeien!`,
          `Een dikke knor voor jou${namePart}! 🎉 Fijn dat je weer langskomt!`
        ];
        const greeting = greetings[Math.floor(Math.random() * greetings.length)];
        showSpeech(greeting, 4400);
        spawnSparkles();
        setPigEye('happy');
        setTimeout(() => setPigEye('normal'), 1800);
      }, 650);

      on('closeWelcomeGoalBtn', 'click', closeAllModals);
      on('skipWelcomeGoalBtn', 'click', closeAllModals);
      on('nextWelcomeStepBtn', 'click', () => {
        const stepIntro = document.getElementById('welcomeStepIntro');
        const stepGoal = document.getElementById('welcomeStepGoal');
        const welcomeNameInp = document.getElementById('welcomeGoalNameInput');
        if (stepIntro) stepIntro.style.display = 'none';
        if (stepGoal) stepGoal.style.display = 'block';
        if (welcomeNameInp) setTimeout(() => welcomeNameInp.focus(), 120);
      });
      on('backWelcomeStepBtn', 'click', () => {
        const stepIntro = document.getElementById('welcomeStepIntro');
        const stepGoal = document.getElementById('welcomeStepGoal');
        if (stepGoal) stepGoal.style.display = 'none';
        if (stepIntro) stepIntro.style.display = 'block';
      });
      on('saveWelcomeGoalBtn', 'click', () => {
        const isEn = detectLang() === 'en';
        const goalName = (document.getElementById('welcomeGoalNameInput')?.value || '').trim();
        const rawAmt = (document.getElementById('welcomeGoalAmountInput')?.value || '').trim();
        const parsedCents = parseEuroToCents(rawAmt);
        if (goalName) {
          state.settings.goalName = goalName;
          state.settings.goalEnabled = true;
          if (!Number.isNaN(parsedCents)) {
            state.settings.goalAmountCents = parsedCents;
          }
          saveState();
          renderAll();
          triggerPigReaction('pet', 0);
          showSpeech(
            isEn
              ? `Awesome goal: "${goalName}"! Let's start saving! 🎯✨`
              : `Gaaf doel: "${goalName}"! Laten we beginnen met sparen! 🎯✨`,
            4200
          );
        }
        closeAllModals();
      });
    })();
