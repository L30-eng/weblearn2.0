/*CURRICULUM DUNGEON DATA (5 FLOORS / LESSONS 1–23) */
        const DUNGEON_FLOORS = [
            {
                floorNum: 1,
                title: "Dungeon of Structure & Headings",
                encounters: [
                    {
                        monsterName: "BROKEN TAG SLIME",
                        monsterType: "slime",
                        lesson: "LESSON 1: HTML DOCUMENT",
                        prompt: "Craft the root HTML5 structure opening with DOCTYPE and html tags:",
                        tokens: ["<!DOCTYPE html>", "<html>", "<body>", "</body>", "</html>"],
                        distractors: ["<doctype>", "<head/>"],
                        hint: "Start with <!DOCTYPE html>, open <html> and <body>, then close them in reverse order.",
                        explanation: "Every HTML5 page begins with <!DOCTYPE html> followed by the root <html> element wrapping <body>."
                    },
                    {
                        monsterName: "UNCLOSED P-BLOB",
                        monsterType: "slime",
                        lesson: "LESSON 2: PARAGRAPHS",
                        prompt: "Create a complete paragraph element displaying 'Hello WebLearn':",
                        tokens: ["<p>", "Hello WebLearn", "</p>"],
                        distractors: ["<para>", "<p/>", "</text>"],
                        hint: "Paragraphs open with <p> and close with a forward slash </p>.",
                        explanation: "The <p> tag defines a paragraph and requires a closing </p> tag."
                    },
                    {
                        monsterName: "HEADING HYDRA (BOSS)",
                        monsterType: "golem",
                        lesson: "LESSON 6: HTML HEADINGS",
                        prompt: "Cast the most important main heading 'Welcome' followed by a level-2 subheading 'Intro':",
                        tokens: ["<h1>", "Welcome", "</h1>", "<h2>", "Intro", "</h2>"],
                        distractors: ["<h7>", "<h1/>", "<head>"],
                        hint: "<h1> is the largest main heading, and <h2> is the level-2 subheading.",
                        explanation: "HTML provides <h1> through <h6> in hierarchical order; closing tags always put '/' before the tag name."
                    }
                ]
            },
            {
                floorNum: 2,
                title: "Cavern of Text & Formatting",
                encounters: [
                    {
                        monsterName: "ITALIC IMP",
                        monsterType: "bat",
                        lesson: "LESSON 7 & 8: STRONG & EM",
                        prompt: "Give strong importance to 'Warning:' and emphasize 'Save now':",
                        tokens: ["<strong>", "Warning:", "</strong>", "<em>", "Save now", "</em>"],
                        distractors: ["<bold>", "<italic>", "<strong/>"],
                        hint: "Use <strong> for urgent importance and <em> for spoken stress emphasis.",
                        explanation: "<strong> adds semantic urgency (bold) while <em> adds semantic stress (italic)."
                    },
                    {
                        monsterName: "HIGHLIGHT GOBLIN",
                        monsterType: "slime",
                        lesson: "LESSON 9 & 10: MARK & KBD",
                        prompt: "Highlight the word 'HTML' and format 'Ctrl' as a keyboard key:",
                        tokens: ["<mark>", "HTML", "</mark>", "<kbd>", "Ctrl", "</kbd>"],
                        distractors: ["<highlight>", "<key>", "<u>"],
                        hint: "<mark> highlights text in yellow by default; <kbd> represents keyboard input.",
                        explanation: "Use <mark> for highlighted search/reference text and <kbd> for keyboard shortcuts."
                    },
                    {
                        monsterName: "FORMULA GOLEM (BOSS)",
                        monsterType: "golem",
                        lesson: "LESSON 11: SUB & SUP",
                        prompt: "Write the chemical formula for water (H2O) with '2' lowered below the baseline:",
                        tokens: ["H", "<sub>", "2", "</sub>", "O"],
                        distractors: ["<sup>", "</sup>", "<small>"],
                        hint: "Subscript (<sub>) lowers characters like the 2 in H2O; <sup> raises exponents.",
                        explanation: "<sub> places text slightly below the baseline, making it ideal for chemical formulas like H₂O."
                    }
                ]
            },
            {
                floorNum: 3,
                title: "Bridge of Links & Media",
                encounters: [
                    {
                        monsterName: "BROKEN-HREF BAT",
                        monsterType: "bat",
                        lesson: "LESSON 12 & 20: LINKS (HREF)",
                        prompt: "Build a hyperlink pointing to 'https://weblearn.ph' with the label 'Start':",
                        tokens: ["<a ", "href=\"https://weblearn.ph\"", ">", "Start", "</a>"],
                        distractors: ["src=\"https://weblearn.ph\"", "<link>", "</href>"],
                        hint: "Anchor tags (<a>) use the href attribute—never src—for the destination URL.",
                        explanation: "The <a> tag uses href=\"...\" to define the clickable link destination."
                    },
                    {
                        monsterName: "MISSING-ALT SPECTER",
                        monsterType: "bat",
                        lesson: "LESSON 17 & 21: IMAGE & SRC",
                        prompt: "Embed an image named 'hero.png' with alternative text 'Knight':",
                        tokens: ["<img ", "src=\"hero.png\" ", "alt=\"Knight\"", ">"],
                        distractors: ["href=\"hero.png\"", "</img>", "<image "],
                        hint: "<img> is a void tag (no closing tag) that requires src and alt attributes.",
                        explanation: "Images use src for the file path and alt for screen-reader/fallback descriptions."
                    },
                    {
                        monsterName: "MEDIA LEVIATHAN (BOSS)",
                        monsterType: "dragon",
                        lesson: "LESSON 18 & 19: AUDIO & VIDEO",
                        prompt: "Embed a playable video 'intro.mp4' with playback controls:",
                        tokens: ["<video ", "src=\"intro.mp4\" ", "controls", ">", "</video>"],
                        distractors: ["href=\"intro.mp4\"", "<movie ", "play"],
                        hint: "Use <video> with src=\"intro.mp4\", the boolean controls attribute, and </video>.",
                        explanation: "<video> requires src for the media file, controls for player buttons, and a closing </video> tag."
                    }
                ]
            },
            {
                floorNum: 4,
                title: "Forge of Lists, Tables & Forms",
                encounters: [
                    {
                        monsterName: "BULLET BEETLE",
                        monsterType: "slime",
                        lesson: "LESSON 13: UNORDERED LISTS",
                        prompt: "Create a bulleted list containing one item 'Code':",
                        tokens: ["<ul>", "<li>", "Code", "</li>", "</ul>"],
                        distractors: ["<ol>", "<item>", "</item>"],
                        hint: "Unordered lists use <ul>, and each list item inside uses <li>.",
                        explanation: "<ul> creates a bulleted list and wraps each list entry inside <li>...</li>."
                    },
                    {
                        monsterName: "TABLE TITAN",
                        monsterType: "golem",
                        lesson: "LESSON 14: HTML TABLES",
                        prompt: "Build a table with one row containing a header cell 'Score':",
                        tokens: ["<table>", "<tr>", "<th>", "Score", "</th>", "</tr>", "</table>"],
                        distractors: ["<row>", "<td>", "<thead/>"],
                        hint: "Nest <tr> (table row) inside <table>, then place <th> (table header) inside <tr>.",
                        explanation: "Basic HTML tables follow the hierarchy: <table> → <tr> → <th> or <td>."
                    },
                    {
                        monsterName: "FORM CHIMERA (BOSS)",
                        monsterType: "dragon",
                        lesson: "LESSON 15: HTML FORMS",
                        prompt: "Create a mandatory email input field inside a form:",
                        tokens: ["<form>", "<input ", "type=\"email\" ", "required", ">", "</form>"],
                        distractors: ["type=\"mail\"", "</input>", "<field>"],
                        hint: "Inside <form>, use <input type=\"email\" required> (input has no closing tag).",
                        explanation: "<input type=\"email\" required> validates email addresses and prevents empty submission."
                    }
                ]
            },
            {
                floorNum: 5,
                title: "Citadel of Attributes, Class & Id",
                encounters: [
                    {
                        monsterName: "INLINE-STYLE WRAITH",
                        monsterType: "bat",
                        lesson: "LESSON 3, 4 & 16: STYLE ATTR",
                        prompt: "Style a paragraph with red text color using inline CSS:",
                        tokens: ["<p ", "style=\"color: red;\"", ">", "Alert", "</p>"],
                        distractors: ["color=\"red\"", "style:\"color: red\"", "<style>"],
                        hint: "Use style=\"color: red;\" inside the opening <p> tag with an equals sign (=).",
                        explanation: "HTML attributes assign quoted values with '=': <p style=\"color: red;\">."
                    },
                    {
                        monsterName: "DOT-CLASS GARGOYLE",
                        monsterType: "golem",
                        lesson: "LESSON 22: HTML CLASS",
                        prompt: "Create a <div> with the class name 'card' containing 'Box':",
                        tokens: ["<div ", "class=\"card\"", ">", "Box", "</div>"],
                        distractors: [".card", "class=card", "id=\"card\""],
                        hint: "In HTML, write class=\"card\" without a leading dot (dots are only for CSS).",
                        explanation: "The class attribute groups reusable elements using class=\"card\"."
                    },
                    {
                        monsterName: "DUPLICATE-ID DRAGON (FINAL BOSS)",
                        monsterType: "dragon",
                        lesson: "LESSON 5 & 23: UNIQUE ID & BUTTON",
                        prompt: "Forge a unique button with id='hero-btn' and type='button' labeled 'Attack':",
                        tokens: ["<button ", "id=\"hero-btn\" ", "type=\"button\"", ">", "Attack", "</button>"],
                        distractors: ["#hero-btn", "<click ", "id=\"hero btn\""],
                        hint: "Use <button> with a unique quoted id=\"hero-btn\" and type=\"button\".",
                        explanation: "Every id must be unique without spaces, and clickable actions use <button type=\"button\">."
                    }
                ]
            }
        ];

        /* 8-BIT RETRO WEB AUDIO SYNTHESIZER (NO EXTERNAL ASSETS) */
        class DungeonSFX {
            constructor() {
                this.enabled = true;
                this.ctx = null;
            }

            init() {
                if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioCtx();
                }
                if (this.ctx && this.ctx.state === "suspended") {
                    this.ctx.resume();
                }
            }

            tone(f1, f2, dur, type = "square", vol = 0.11) {
                if (!this.enabled) return;
                this.init();
                if (!this.ctx) return;

                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();

                osc.type = type;
                osc.frequency.setValueAtTime(f1, now);
                if (f2 !== f1) {
                    osc.frequency.exponentialRampToValueAtTime(Math.max(25, f2), now + dur);
                }

                gain.gain.setValueAtTime(vol, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + dur);
            }

            tokenClick() { this.tone(520, 680, 0.06, "square", 0.08); }
            tokenUndo() { this.tone(360, 240, 0.07, "square", 0.08); }
            castHit() {
                this.tone(440, 880, 0.12, "square", 0.13);
                setTimeout(() => this.tone(660, 1180, 0.16, "sawtooth", 0.12), 90);
            }
            takeDamage() { this.tone(170, 45, 0.3, "sawtooth", 0.17); }
            buyItem() {
                this.tone(587.33, 880, 0.1, "square", 0.1);
                setTimeout(() => this.tone(880, 1174.66, 0.15, "square", 0.11), 90);
            }
            victoryFanfare() {
                [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
                    setTimeout(() => this.tone(freq, freq, 0.18, "square", 0.11), i * 130);
                });
            }
        }

        const sfx = new DungeonSFX();

        /* =========================================================
           GAME STATE & STORAGE
        ========================================================= */
        const STORAGE_XP = "weblearn_dungeon_best_xp";
        const STORAGE_FLOOR = "weblearn_dungeon_max_floor";

        let startFloorIndex = 0;
        let floorIdx = 0;
        let encounterIdx = 0;
        let maxHearts = 3;
        let hearts = 3;
        let gold = 100;
        let xpScore = 0;
        let combo = 1;
        let freeHints = 0;
        let flameSwordActive = false;

        let totalSpellsCast = 0;
        let successfulSpells = 0;
        let missedSpellsLog = [];

        let currentTokenBank = []; // { id, text, used }
        let assembledSlots = [];   // array of token objects
        let encounterResolved = false;

        // Canvas animation state
        const canvas = document.getElementById("battleCanvas");
        const ctx = canvas.getContext("2d");
        let animTick = 0;
        let heroAttackAnim = 0;
        let monsterHurtAnim = 0;
        let monsterAttackAnim = 0;
        let heroHurtAnim = 0;
        let particles = [];
        let floatingTexts = [];

        // DOM Elements
        const dungeonFrame = document.getElementById("dungeonFrame");
        const hiScoreDisplay = document.getElementById("hiScoreDisplay");
        const maxFloorDisplay = document.getElementById("maxFloorDisplay");
        const sfxBtn = document.getElementById("sfxBtn");
        const themeBtn = document.getElementById("themeBtn");

        const heartsBar = document.getElementById("heartsBar");
        const floorHud = document.getElementById("floorHud");
        const comboHud = document.getElementById("comboHud");
        const goldHud = document.getElementById("goldHud");
        const scoreHud = document.getElementById("scoreHud");
        const buffsStrip = document.getElementById("buffsStrip");

        const heroHpFill = document.getElementById("heroHpFill");
        const heroHpText = document.getElementById("heroHpText");
        const monsterNameHud = document.getElementById("monsterNameHud");
        const monsterHpFill = document.getElementById("monsterHpFill");
        const monsterHpText = document.getElementById("monsterHpText");

        const lessonBadge = document.getElementById("lessonBadge");
        const encounterBadge = document.getElementById("encounterBadge");
        const missionPrompt = document.getElementById("missionPrompt");
        const hintBanner = document.getElementById("hintBanner");
        const tokenCountLabel = document.getElementById("tokenCountLabel");
        const spellSlotBar = document.getElementById("spellSlotBar");
        const tokenPool = document.getElementById("tokenPool");

        const castSpellBtn = document.getElementById("castSpellBtn");
        const undoTokenBtn = document.getElementById("undoTokenBtn");
        const clearTokensBtn = document.getElementById("clearTokensBtn");
        const hintScrollBtn = document.getElementById("hintScrollBtn");

        const combatFeedback = document.getElementById("combatFeedback");
        const fbHead = document.getElementById("fbHead");
        const fbBody = document.getElementById("fbBody");
        const fbCodeRef = document.getElementById("fbCodeRef");
        const nextEncounterBtn = document.getElementById("nextEncounterBtn");

        const titleOverlay = document.getElementById("titleOverlay");
        const floorSelectGrid = document.getElementById("floorSelectGrid");
        const startQuestBtn = document.getElementById("startQuestBtn");

        const shopOverlay = document.getElementById("shopOverlay");
        const shopGoldText = document.getElementById("shopGoldText");
        const buyPotionBtn = document.getElementById("buyPotionBtn");
        const buyHintShieldBtn = document.getElementById("buyHintShieldBtn");
        const buyFlameSwordBtn = document.getElementById("buyFlameSwordBtn");
        const nextFloorBtn = document.getElementById("nextFloorBtn");

        const endOverlay = document.getElementById("endOverlay");
        const endHeadline = document.getElementById("endHeadline");
        const endSummaryText = document.getElementById("endSummaryText");
        const endXpVal = document.getElementById("endXpVal");
        const endFloorVal = document.getElementById("endFloorVal");
        const endAccuracyVal = document.getElementById("endAccuracyVal");
        const spellbookBox = document.getElementById("spellbookBox");
        const spellbookList = document.getElementById("spellbookList");
        const restartRunBtn = document.getElementById("restartRunBtn");
        const backTitleBtn = document.getElementById("backTitleBtn");

        /* 
           LOCAL STORAGE & HEADER CONTROLS
        */
        function getBestXp() {
            const v = Number(localStorage.getItem(STORAGE_XP));
            return Number.isNaN(v) || v < 0 ? 0 : v;
        }

        function getMaxFloor() {
            const v = Number(localStorage.getItem(STORAGE_FLOOR));
            return Number.isNaN(v) || v < 1 ? 1 : Math.min(5, v);
        }

        function updateRecords(newXp, reachedFloor) {
            if (newXp > getBestXp()) {
                localStorage.setItem(STORAGE_XP, String(newXp));
            }
            if (reachedFloor > getMaxFloor()) {
                localStorage.setItem(STORAGE_FLOOR, String(reachedFloor));
            }
            hiScoreDisplay.textContent = getBestXp();
            maxFloorDisplay.textContent = getMaxFloor();
        }

        hiScoreDisplay.textContent = getBestXp();
        maxFloorDisplay.textContent = getMaxFloor();

        sfxBtn.addEventListener("click", () => {
            sfx.enabled = !sfx.enabled;
            sfxBtn.textContent = sfx.enabled ? "SFX: ON" : "SFX: OFF";
            if (sfx.enabled) sfx.tokenClick();
        });

        themeBtn.addEventListener("click", () => {
            const isOverworld = document.body.classList.toggle("overworld-theme");
            themeBtn.textContent = isOverworld ? "OVERWORLD" : "DUNGEON";
        });

        floorSelectGrid.addEventListener("click", (e) => {
            const card = e.target.closest(".floor-card-btn");
            if (!card) return;
            floorSelectGrid.querySelectorAll(".floor-card-btn").forEach((b) => b.classList.remove("selected"));
            card.classList.add("selected");
            startFloorIndex = Number(card.dataset.floor) || 0;
        });

        /* 
           HUD & BUFF RENDERING
        */
        function heartSvgMarkup(empty) {
            return `
                <svg class="heart-svg ${empty ? "empty" : ""}" viewBox="0 0 13 11" shape-rendering="crispEdges" aria-hidden="true">
                    <path fill="#ef4444" d="M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v3h-1v2h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H2V7H1V5H0V2h1V1h1V0z"/>
                    <rect x="2" y="2" width="2" height="2" fill="#fca5a5"/>
                </svg>
            `;
        }

        function refreshHud() {
            heartsBar.innerHTML = "";
            for (let i = 0; i < maxHearts; i++) {
                heartsBar.innerHTML += heartSvgMarkup(i >= hearts);
            }

            const heroPct = Math.max(0, Math.round((hearts / maxHearts) * 100));
            heroHpFill.style.width = `${heroPct}%`;
            heroHpText.textContent = `HP: ${hearts} / ${maxHearts} HEARTS`;

            floorHud.textContent = `FLOOR ${floorIdx + 1} / ${DUNGEON_FLOORS.length}`;
            comboHud.textContent = `COMBO x${combo}`;
            goldHud.textContent = `GOLD: ${gold}`;
            scoreHud.textContent = `XP: ${String(xpScore).padStart(4, "0")}`;

            // Hint button label
            if (freeHints > 0) {
                hintScrollBtn.textContent = `FREE HINT (${freeHints})`;
            } else {
                hintScrollBtn.textContent = "HINT SCROLL (50G)";
            }

            // Buffs display
            buffsStrip.innerHTML = "";
            if (flameSwordActive) {
                buffsStrip.innerHTML += `<span class="buff-tag">FLAME SWORD (2X XP/GOLD)</span>`;
            }
            if (freeHints > 0) {
                buffsStrip.innerHTML += `<span class="buff-tag">HINT SCROLLS: ${freeHints}</span>`;
            }
        }

        function triggerFrameShake() {
            dungeonFrame.classList.remove("shake-now");
            void dungeonFrame.offsetWidth;
            dungeonFrame.classList.add("shake-now");
        }

        /*QUEST PROGRESSION & ENCOUNTER LOGIC */
        function shuffle(array) {
            const copy = [...array];
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function startNewRun() {
            floorIdx = startFloorIndex;
            encounterIdx = 0;
            maxHearts = 3;
            hearts = 3;
            gold = 100;
            xpScore = 0;
            combo = 1;
            freeHints = 1; // 1 complimentary hint scroll to start
            flameSwordActive = false;

            totalSpellsCast = 0;
            successfulSpells = 0;
            missedSpellsLog = [];

            titleOverlay.classList.remove("active");
            shopOverlay.classList.remove("active");
            endOverlay.classList.remove("active");

            loadCurrentEncounter();
        }

        function getCurrentEncounter() {
            return DUNGEON_FLOORS[floorIdx].encounters[encounterIdx];
        }

        function loadCurrentEncounter() {
            encounterResolved = false;
            const floorData = DUNGEON_FLOORS[floorIdx];
            const enc = getCurrentEncounter();

            refreshHud();

            // Monster HP bar
            const isBoss = encounterIdx === floorData.encounters.length - 1;
            const maxMonsterHp = isBoss ? 200 : 100;
            monsterNameHud.textContent = enc.monsterName;
            monsterHpFill.style.width = "100%";
            monsterHpText.textContent = `MONSTER HP: ${maxMonsterHp} / ${maxMonsterHp}`;

            // Prompt & Badges
            lessonBadge.textContent = enc.lesson;
            encounterBadge.textContent = `FLOOR ${floorData.floorNum}: ENCOUNTER ${encounterIdx + 1} / ${floorData.encounters.length}`;
            missionPrompt.textContent = enc.prompt;
            hintBanner.style.display = "none";
            hintBanner.textContent = "";

            // Build shuffled token bank
            const combined = [...enc.tokens, ...(enc.distractors || [])];
            currentTokenBank = shuffle(combined).map((txt, i) => ({
                id: i,
                text: txt,
                used: false
            }));
            assembledSlots = [];

            combatFeedback.className = "combat-feedback";
            fbCodeRef.style.display = "none";
            castSpellBtn.disabled = false;
            undoTokenBtn.disabled = false;
            clearTokensBtn.disabled = false;
            hintScrollBtn.disabled = false;

            renderSpellWorkbench();
        }

        function renderSpellWorkbench() {
            const enc = getCurrentEncounter();
            tokenCountLabel.textContent = `${assembledSlots.length} / ${enc.tokens.length} TOKENS`;

            // Render Spell Slot Bar
            spellSlotBar.innerHTML = "";
            if (assembledSlots.length === 0) {
                spellSlotBar.innerHTML = `<span class="slot-placeholder">Click code tokens below in the right order...</span>`;
            } else {
                assembledSlots.forEach((tokObj, slotIndex) => {
                    const chip = document.createElement("button");
                    chip.type = "button";
                    chip.className = "assembled-token";
                    chip.textContent = tokObj.text;
                    chip.title = "Click to remove token";
                    if (!encounterResolved) {
                        chip.addEventListener("click", () => removeTokenAt(slotIndex));
                    }
                    spellSlotBar.appendChild(chip);
                });
            }

            // Render Shuffled Token Bank
            tokenPool.innerHTML = "";
            currentTokenBank.forEach((tokObj, bankIndex) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "code-token-btn";
                btn.disabled = tokObj.used || encounterResolved;

                const hotkey = bankIndex < 9 ? `<span class="token-hotkey">${bankIndex + 1}</span>` : "";
                const labelSpan = document.createElement("span");
                labelSpan.textContent = tokObj.text;

                btn.innerHTML = hotkey;
                btn.appendChild(labelSpan);

                btn.addEventListener("click", () => selectBankToken(tokObj.id));
                tokenPool.appendChild(btn);
            });
        }

        function selectBankToken(tokenId) {
            if (encounterResolved) return;
            const tok = currentTokenBank.find((t) => t.id === tokenId);
            if (!tok || tok.used) return;

            tok.used = true;
            assembledSlots.push(tok);
            sfx.tokenClick();
            renderSpellWorkbench();
        }

        function removeTokenAt(slotIndex) {
            if (encounterResolved) return;
            const removed = assembledSlots.splice(slotIndex, 1)[0];
            if (removed) {
                removed.used = false;
                sfx.tokenUndo();
                renderSpellWorkbench();
            }
        }

        function undoLastToken() {
            if (encounterResolved || assembledSlots.length === 0) return;
            removeTokenAt(assembledSlots.length - 1);
        }

        function clearAllTokens() {
            if (encounterResolved || assembledSlots.length === 0) return;
            assembledSlots.forEach((t) => { t.used = false; });
            assembledSlots = [];
            sfx.tokenUndo();
            renderSpellWorkbench();
        }

        function useHintScroll() {
            if (encounterResolved || hintBanner.style.display === "block") return;
            const enc = getCurrentEncounter();

            if (freeHints > 0) {
                freeHints -= 1;
            } else if (gold >= 50) {
                gold -= 50;
            } else {
                hintBanner.style.display = "block";
                hintBanner.textContent = "Not enough Gold! (Requires 50 Gold or a Hint Scroll)";
                return;
            }

            sfx.buyItem();
            refreshHud();
            hintBanner.style.display = "block";
            hintBanner.textContent = `SCROLL HINT: ${enc.hint}`;
        }

        function castHtmlSpell() {
            if (encounterResolved) return;
            const enc = getCurrentEncounter();

            if (assembledSlots.length === 0) {
                hintBanner.style.display = "block";
                hintBanner.textContent = "Select code tokens first before casting your HTML spell!";
                return;
            }

            encounterResolved = true;
            totalSpellsCast += 1;

            castSpellBtn.disabled = true;
            undoTokenBtn.disabled = true;
            clearTokensBtn.disabled = true;
            hintScrollBtn.disabled = true;

            const playerBuilt = assembledSlots.map((t) => t.text).join("");
            const expectedExact = enc.tokens.join("");
            const isCorrect = playerBuilt === expectedExact;

            const floorData = DUNGEON_FLOORS[floorIdx];
            const isBoss = encounterIdx === floorData.encounters.length - 1;
            const maxMonsterHp = isBoss ? 200 : 100;

            if (isCorrect) {
                successfulSpells += 1;
                const multBonus = flameSwordActive ? 2 : 1;
                const earnedXp = (isBoss ? 250 : 120) * combo * multBonus;
                const earnedGold = (isBoss ? 65 : 35) * multBonus;

                xpScore += earnedXp;
                gold += earnedGold;
                combo += 1;

                // Battle animations
                sfx.castHit();
                heroAttackAnim = 18;
                monsterHurtAnim = 22;
                monsterHpFill.style.width = "0%";
                monsterHpText.textContent = `MONSTER HP: 0 / ${maxMonsterHp}`;

                spawnCanvasParticles(canvas.width * 0.72, canvas.height * 0.56, ["#38bdf8", "#facc15", "#ea580c"]);
                addFloatingText(`-${maxMonsterHp} CRIT!`, canvas.width * 0.72, canvas.height * 0.35, "#facc15");

                refreshHud();
                renderSpellWorkbench();

                combatFeedback.className = "combat-feedback show win";
                fbHead.className = "fb-head win";
                fbHead.textContent = `SPELL HIT! +${earnedXp} XP | +${earnedGold} GOLD`;
                fbBody.textContent = enc.explanation;
                fbCodeRef.style.display = "block";
                fbCodeRef.textContent = `Cast Spell: ${expectedExact}`;
            } else {
                combo = 1;
                hearts = Math.max(0, hearts - 1);

                // Monster counter-attack animations
                sfx.takeDamage();
                monsterAttackAnim = 18;
                heroHurtAnim = 22;
                triggerFrameShake();

                spawnCanvasParticles(canvas.width * 0.28, canvas.height * 0.58, ["#ef4444", "#ea580c", "#ffffff"]);
                addFloatingText("-1 HEART!", canvas.width * 0.28, canvas.height * 0.36, "#ef4444");

                missedSpellsLog.push({
                    lesson: enc.lesson,
                    monster: enc.monsterName,
                    playerCode: playerBuilt,
                    correctCode: expectedExact,
                    explanation: enc.explanation
                });

                refreshHud();
                renderSpellWorkbench();

                combatFeedback.className = "combat-feedback show fail";
                fbHead.className = "fb-head fail";
                fbHead.textContent = "SPELL BACKFIRED! -1 HEART";
                fbBody.textContent = `Your spell "${playerBuilt}" had a syntax error. ${enc.explanation}`;
                fbCodeRef.style.display = "block";
                fbCodeRef.textContent = `Proper HTML: ${expectedExact}`;
            }

            // Update Next Button Text
            if (hearts <= 0) {
                nextEncounterBtn.textContent = "VIEW SPELLBOOK [SPACE]";
            } else if (encounterIdx + 1 >= floorData.encounters.length) {
                nextEncounterBtn.textContent = floorIdx + 1 >= DUNGEON_FLOORS.length
                    ? "CLAIM VICTORY [SPACE]"
                    : "VISIT MERCHANT SHOP [SPACE]";
            } else {
                nextEncounterBtn.textContent = "NEXT MONSTER [SPACE]";
            }
        }

        function advanceQuest() {
            if (!encounterResolved) return;

            if (hearts <= 0) {
                endQuest(false);
                return;
            }

            const floorData = DUNGEON_FLOORS[floorIdx];
            if (encounterIdx + 1 < floorData.encounters.length) {
                encounterIdx += 1;
                loadCurrentEncounter();
            } else if (floorIdx + 1 < DUNGEON_FLOORS.length) {
                updateRecords(xpScore, floorIdx + 2);
                openMerchantShop();
            } else {
                updateRecords(xpScore, DUNGEON_FLOORS.length);
                endQuest(true);
            }
        }

        /*  MERCHANT SHOP BETWEEN FLOORS */
        function openMerchantShop() {
            sfx.victoryFanfare();
            shopGoldText.textContent = `You have ${gold} GOLD. Upgrade your WebKnight before Floor ${floorIdx + 2}!`;
            buyPotionBtn.disabled = gold < 80 || hearts >= 4;
            buyHintShieldBtn.disabled = gold < 70;
            buyFlameSwordBtn.disabled = gold < 120 || flameSwordActive;
            buyFlameSwordBtn.textContent = flameSwordActive ? "EQUIPPED" : "BUY (120 GOLD)";
            shopOverlay.classList.add("active");
        }

        buyPotionBtn.addEventListener("click", () => {
            if (gold < 80 || hearts >= 4) return;
            gold -= 80;
            maxHearts = Math.max(maxHearts, hearts + 1);
            hearts += 1;
            sfx.buyItem();
            refreshHud();
            openMerchantShop();
        });

        buyHintShieldBtn.addEventListener("click", () => {
            if (gold < 70) return;
            gold -= 70;
            freeHints += 2;
            sfx.buyItem();
            refreshHud();
            openMerchantShop();
        });

        buyFlameSwordBtn.addEventListener("click", () => {
            if (gold < 120 || flameSwordActive) return;
            gold -= 120;
            flameSwordActive = true;
            sfx.buyItem();
            refreshHud();
            openMerchantShop();
        });

        nextFloorBtn.addEventListener("click", () => {
            shopOverlay.classList.remove("active");
            floorIdx += 1;
            encounterIdx = 0;
            loadCurrentEncounter();
        });

        /*  VICTORY / GAME OVER SUMMARY */
        function endQuest(isVictory) {
            updateRecords(xpScore, floorIdx + 1);
            const acc = totalSpellsCast > 0 ? Math.round((successfulSpells / totalSpellsCast) * 100) : 0;

            if (isVictory) {
                sfx.victoryFanfare();
                endHeadline.textContent = "DUNGEON CONQUERED!";
                endHeadline.style.color = "#22c55e";
                endSummaryText.textContent = `Legendary! You cleared all 5 Floors of WebLearn Code Dungeon with ${hearts} heart(s) remaining.`;
            } else {
                sfx.takeDamage();
                endHeadline.textContent = "FALLEN IN DUNGEON";
                endHeadline.style.color = "#ef4444";
                endSummaryText.textContent = `Your WebKnight ran out of hearts on Floor ${floorIdx + 1}. Review your Spellbook below and try again!`;
            }

            endXpVal.textContent = xpScore;
            endFloorVal.textContent = `${floorIdx + 1} / 5`;
            endAccuracyVal.textContent = `${acc}%`;

            if (missedSpellsLog.length === 0) {
                spellbookBox.style.display = "none";
            } else {
                spellbookBox.style.display = "block";
                spellbookList.innerHTML = "";
                missedSpellsLog.forEach((m) => {
                    const div = document.createElement("div");
                    div.className = "spell-entry";
                    div.innerHTML = `
                        <div class="spell-entry-head">${m.lesson} — vs. ${m.monster}</div>
                        <div class="spell-entry-code">Correct: ${escapeHtml(m.correctCode)}</div>
                        <div class="spell-entry-note">${escapeHtml(m.explanation)}</div>
                    `;
                    spellbookList.appendChild(div);
                });
            }

            endOverlay.classList.add("active");
        }

        function escapeHtml(str) {
            return String(str)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");
        }

        /* HTML5 PIXEL ART CANVAS RENDERER (HERO, MONSTERS & FX) */
        function resizeBattleCanvas() {
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = Math.max(320, Math.floor(rect.width));
            canvas.height = window.innerWidth <= 640 ? 205 : 240;
        }

        window.addEventListener("resize", resizeBattleCanvas);

        function spawnCanvasParticles(x, y, colors) {
            for (let i = 0; i < 20; i++) {
                const ang = (Math.PI * 2 * i) / 20 + Math.random() * 0.3;
                const spd = 2 + Math.random() * 4.5;
                particles.push({
                    x,
                    y,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd - 1.5,
                    size: 6 + Math.floor(Math.random() * 5),
                    color: colors[i % colors.length],
                    life: 28
                });
            }
        }

        function addFloatingText(text, x, y, color) {
            floatingTexts.push({ text, x, y, color, life: 42 });
        }

        function drawPixelSprite(matrix, palette, centerX, bottomY, scale, flipX = false) {
            const rows = matrix.length;
            const cols = matrix[0].length;
            const startX = Math.floor(centerX - (cols * scale) / 2);
            const startY = Math.floor(bottomY - rows * scale);

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const ch = matrix[r][c];
                    if (ch === "." || !palette[ch]) continue;
                    ctx.fillStyle = palette[ch];
                    const drawCol = flipX ? cols - 1 - c : c;
                    ctx.fillRect(startX + drawCol * scale, startY + r * scale, scale, scale);
                }
            }
        }

        // 12x12 Pixel Art Sprite Matrices
        const HERO_SPRITE = [
            "....BBBB....",
            "...BBBBBB...",
            "...BWWWWB...",
            "...BWBBWB...",
            "....SSSS....",
            "..OOCCCCOO..",
            ".OOCCCCCCOO.",
            ".SSCCCCCCSS.",
            "...BBBBBB...",
            "...BB..BB...",
            "..BBB..BBB..",
            "............"
        ];

        const SLIME_SPRITE = [
            "............",
            "............",
            "....GGGG....",
            "..GGGGGGGG..",
            ".GGGGGGGGGG.",
            ".GGWGGGGWGG.",
            ".GGBGGGGBGG.",
            "GGGGGGGGGGGG",
            "GGGGGGGGGGGG",
            ".GGGGGGGGGG.",
            "............",
            "............"
        ];

        const BAT_SPRITE = [
            "............",
            "P..........P",
            "PP..PPPP..PP",
            "PPPPPPPPPPPP",
            ".PPPRPPPRPP.",
            "..PPPPPPPP..",
            "...PPWWPP...",
            "....PPPP....",
            "............",
            "............",
            "............",
            "............"
        ];

        const GOLEM_SPRITE = [
            "...RRRRRR...",
            "..RRRRRRRR..",
            "..RYYRRYYR..",
            ".RRRRRRRRRR.",
            "RRRRRRRRRRRR",
            "RR.RRRRRR.RR",
            "RR.RRRRRR.RR",
            "...RRRRRR...",
            "...RR..RR...",
            "..RRR..RRR..",
            "............",
            "............"
        ];

        const DRAGON_SPRITE = [
            "......OOOO..",
            ".....OOOOOO.",
            "....OOYOOYOO",
            "..OOOOOOOOOO",
            "OOOOOOOOOOOO",
            "OO..OOOOOO..",
            "...OOOOOOOO.",
            "...OOO..OOO.",
            "..OOOO..OOOO",
            "............",
            "............",
            "............"
        ];

        function renderBattleScene() {
            animTick += 1;
            const w = canvas.width;
            const h = canvas.height;
            const isOverworld = document.body.classList.contains("overworld-theme");

            // Background Sky / Dungeon Wall
            ctx.fillStyle = isOverworld ? "#7dd3fc" : "#0b1524";
            ctx.fillRect(0, 0, w, h);

            // Pixel Brick / Grid Pattern
            ctx.fillStyle = isOverworld ? "rgba(255,255,255,0.28)" : "rgba(56, 189, 248, 0.06)";
            for (let gx = 0; gx < w; gx += 36) {
                ctx.fillRect(gx, 0, 2, h);
            }
            for (let gy = 0; gy < h; gy += 36) {
                ctx.fillRect(0, gy, w, 2);
            }

            // Dungeon Torches or Overworld Clouds
            const torchFlicker = Math.floor(animTick / 8) % 2 === 0 ? "#fb923c" : "#facc15";
            if (!isOverworld) {
                [w * 0.2, w * 0.5, w * 0.8].forEach((tx) => {
                    ctx.fillStyle = "#78350f";
                    ctx.fillRect(tx - 4, h * 0.44, 8, 26);
                    ctx.fillStyle = torchFlicker;
                    ctx.fillRect(tx - 7, h * 0.44 - 12, 14, 14);
                });
            }

            // Floor Bricks
            const floorY = h - 32;
            ctx.fillStyle = isOverworld ? "#22c55e" : "#1e3a5f";
            ctx.fillRect(0, floorY, w, 8);
            ctx.fillStyle = isOverworld ? "#78350f" : "#101d30";
            ctx.fillRect(0, floorY + 8, w, 24);

            // Hero Position & Idle Bob
            const bobHero = Math.sin(animTick * 0.09) * 3;
            let heroX = w * 0.26;
            if (heroAttackAnim > 0) {
                heroX += Math.sin((heroAttackAnim / 18) * Math.PI) * 75;
                heroAttackAnim -= 1;
            }
            if (heroHurtAnim > 0) {
                heroHurtAnim -= 1;
            }

            const heroPalette = {
                B: heroHurtAnim % 4 > 1 ? "#ef4444" : "#38bdf8",
                W: "#ffffff",
                S: "#fed7aa",
                O: flameSwordActive ? "#facc15" : "#ea580c",
                C: "#1e3a5f"
            };
            drawPixelSprite(HERO_SPRITE, heroPalette, heroX, floorY + bobHero, 6, false);

            // Pixel Sword beside Hero
            ctx.fillStyle = flameSwordActive ? "#facc15" : "#e2e8f0";
            ctx.fillRect(heroX + 34, floorY - 46 + bobHero, 7, 30);
            ctx.fillStyle = "#ea580c";
            ctx.fillRect(heroX + 29, floorY - 18 + bobHero, 17, 6);

            // Monster Position & Sprite
            const enc = getCurrentEncounter();
            const bobEnemy = Math.cos(animTick * 0.08) * 4;
            let enemyX = w * 0.74;
            if (monsterAttackAnim > 0) {
                enemyX -= Math.sin((monsterAttackAnim / 18) * Math.PI) * 75;
                monsterAttackAnim -= 1;
            }
            if (monsterHurtAnim > 0) {
                monsterHurtAnim -= 1;
            }

            const flashWhite = monsterHurtAnim % 4 > 1;
            const enemyPalette = {
                G: flashWhite ? "#ffffff" : "#22c55e",
                P: flashWhite ? "#ffffff" : "#a855f7",
                R: flashWhite ? "#ffffff" : "#ea580c",
                O: flashWhite ? "#ffffff" : "#ef4444",
                Y: "#facc15",
                W: "#ffffff",
                B: "#09111e"
            };

            let spriteMat = SLIME_SPRITE;
            if (enc.monsterType === "bat") spriteMat = BAT_SPRITE;
            if (enc.monsterType === "golem") spriteMat = GOLEM_SPRITE;
            if (enc.monsterType === "dragon") spriteMat = DRAGON_SPRITE;

            const scale = enc.monsterType === "dragon" || enc.monsterType === "golem" ? 7 : 6;
            drawPixelSprite(spriteMat, enemyPalette, enemyX, floorY + bobEnemy, scale, true);

            // Spell Beam when Hero attacks
            if (heroAttackAnim > 6) {
                ctx.fillStyle = "#38bdf8";
                ctx.fillRect(heroX + 42, floorY - 38, enemyX - heroX - 50, 10);
                ctx.fillStyle = "#facc15";
                ctx.fillRect(heroX + 42, floorY - 35, enemyX - heroX - 50, 4);
            }

            // Render Pixel Particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.18;
                p.life -= 1;

                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, p.size, p.size);

                if (p.life <= 0) particles.splice(i, 1);
            }

            // Render Floating Pixel Damage Numbers
            ctx.font = "bold 13px 'Press Start 2P', monospace";
            ctx.textAlign = "center";
            for (let i = floatingTexts.length - 1; i >= 0; i--) {
                const ft = floatingTexts[i];
                ft.y -= 0.9;
                ft.life -= 1;

                ctx.fillStyle = "#000000";
                ctx.fillText(ft.text, ft.x + 2, ft.y + 2);
                ctx.fillStyle = ft.color;
                ctx.fillText(ft.text, ft.x, ft.y);

                if (ft.life <= 0) floatingTexts.splice(i, 1);
            }

            requestAnimationFrame(renderBattleScene);
        }

        /* =========================================================
           EVENT LISTENERS & KEYBOARD SHORTCUTS
        ========================================================= */
        startQuestBtn.addEventListener("click", startNewRun);
        restartRunBtn.addEventListener("click", startNewRun);
        backTitleBtn.addEventListener("click", () => {
            endOverlay.classList.remove("active");
            titleOverlay.classList.add("active");
        });

        castSpellBtn.addEventListener("click", castHtmlSpell);
        undoTokenBtn.addEventListener("click", undoLastToken);
        clearTokensBtn.addEventListener("click", clearAllTokens);
        hintScrollBtn.addEventListener("click", useHintScroll);
        nextEncounterBtn.addEventListener("click", advanceQuest);

        document.addEventListener("keydown", (e) => {
            if (titleOverlay.classList.contains("active") ||
                shopOverlay.classList.contains("active") ||
                endOverlay.classList.contains("active")) {
                return;
            }

            if (encounterResolved) {
                if (e.key === " " || e.key === "Enter") {
                    e.preventDefault();
                    advanceQuest();
                }
                return;
            }

            // Number keys 1-9 select shuffled tokens
            if (e.key >= "1" && e.key <= "9") {
                const idx = Number(e.key) - 1;
                if (currentTokenBank[idx] && !currentTokenBank[idx].used) {
                    selectBankToken(currentTokenBank[idx].id);
                }
            } else if (e.key === "Backspace") {
                e.preventDefault();
                undoLastToken();
            } else if (e.key === "Enter") {
                e.preventDefault();
                castHtmlSpell();
            }
        });

        // Boot canvas & animation loop on window load
        window.onload = function () {
            resizeBattleCanvas();
            loadCurrentEncounter();
            requestAnimationFrame(renderBattleScene);
        };
   