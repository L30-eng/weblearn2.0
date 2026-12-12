/*  WebLearn HTML Snippets Bank (Topics 1 - 23)
     Categories: "tags", "attributes", "media-forms", "class-id"
     */
        const SNIPPETS_BANK = [
            // --- TAGS & STRUCTURE ---
            {
                category: "tags",
                topic: "Topic 1: Intro to HTML",
                code: `<!DOCTYPE html>\n<html>\n  <head>title>WebLearn</title></head>\n  <body><h1>Hello!</h1></body>\n</html>`,
                isValid: false,
                explanation: "Missing the opening < bracket on title, so the opening tag isn't properly formed."
            },
            {
                category: "tags",
                topic: "Topic 2: HTML Elements",
                code: `<p>Welcome to my first webpage.<p>`,
                isValid: false,
                explanation: "Missing forward slash (/) in the closing tag. Using <p> again opens a second paragraph instead of closing the first one.",
                fix: `<p>Welcome to my first webpage.</p>`
            },
            {
                category: "tags",
                topic: "Topic 6: HTML Headings",
                code: `<h2>Lesson Overview<h2/>`,
                isValid: false,
                explanation: "Invalid closing tag syntax! The slash must come right after the opening angle bracket (</h2>), not at the end.",
                fix: `<h2>Lesson Overview</h2>`
            },
            {
                category: "tags",
                topic: "Topic 7 & 8: Emphasis & Strong",
                code: `<p><strong>Warning:</strong> You <em>must</em> save your file.</p>`,
                isValid: true,
                explanation: "Valid HTML! <strong> marks urgent importance and <em> adds semantic stress emphasis, both properly closed."
            },
            {
                category: "tags",
                topic: "Topic 9: Highlights & Underlines",
                code: `<p>Search result: <mark>HTML Basics</mark></p>`,
                isValid: true,
                explanation: "Valid HTML! The <mark> element properly highlights relevant text."
            },
            {
                category: "tags",
                topic: "Topic 10: Keyboard Input",
                code: `<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>`,
                isValid: true,
                explanation: "Valid HTML! <kbd> is the semantic tag used to represent keyboard shortcuts and user key presses."
            },
            {
                category: "tags",
                topic: "Topic 11: Subscript & Superscript",
                code: `<p>Water formula: H<sup>2</sup>O</p>`,
                isValid: false,
                explanation: "Wrong tag for a chemical formula! <sup> raises text above the baseline (like x²). Water uses subscript (<sub>).",
                fix: `<p>Water formula: H<sub>2</sub>O</p>`
            },
            {
                category: "tags",
                topic: "Topic 13: HTML Lists",
                code: `<ul>\n  <item>HTML</item>\n  <item>CSS</item>\n</ul>`,
                isValid: false,
                explanation: "There is no <item> tag in HTML. List items inside <ul> or <ol> must use <li>.",
                fix: `<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>`
            },
            {
                category: "tags",
                topic: "Topic 14: HTML Tables",
                code: `<table>\n  <tr>\n    <th>Name</th>\n    <td>Ana</td>\n  </tr>\n</table>`,
                isValid: true,
                explanation: "Valid HTML! A table row (<tr>) can contain header cells (<th>) and standard data cells (<td>)."
            },

            // --- ATTRIBUTES & LINKS ---
            {
                category: "attributes",
                topic: "Topic 3 & 4: Attributes & Values",
                code: `<p style: "color: red;">Alert Message</p>`,
                isValid: false,
                explanation: "HTML attributes use an equals sign (=) to assign values, not a colon (:).",
                fix: `<p style="color: red;">Alert Message</p>`
            },
            {
                category: "attributes",
                topic: "Topic 5: HTML Buttons",
                code: `<button type="submit" disabled>Submit Form</button>`,
                isValid: true,
                explanation: "Valid HTML! Boolean attributes like 'disabled' do not require a value, and type=\"submit\" is properly quoted."
            },
            {
                category: "attributes",
                topic: "Topic 5: HTML Buttons",
                code: `<click>Press Here</click>`,
                isValid: false,
                explanation: "<click> is not a valid HTML tag. Interactive buttons must use <button> or <input type=\"button\">.",
                fix: `<button type="button">Press Here</button>`
            },
            {
                category: "attributes",
                topic: "Topic 12 & 20: HTML Links & href",
                code: `<a src="https://www.google.com">Visit Google</a>`,
                isValid: false,
                explanation: "Anchor tags (<a>) use the 'href' attribute for link destinations, not 'src'.",
                fix: `<a href="https://www.google.com">Visit Google</a>`
            },
            {
                category: "attributes",
                topic: "Topic 12: New Tab Links",
                code: `<a href="https://example.com" target="_blank">Open Site</a>`,
                isValid: true,
                explanation: "Valid HTML! href specifies the URL and target=\"_blank\" opens the link in a new browser tab."
            },
            {
                category: "attributes",
                topic: "Topic 12: Same-Page Anchor Link",
                code: `<a href="#about">Jump to About Section</a>`,
                isValid: true,
                explanation: "Valid HTML! Prefixing an ID name with '#' links directly to that section on the same page."
            },
            {
                category: "attributes",
                topic: "Topic 16: Inline CSS Style",
                code: `<h1 style="text-align: center; color: #101d30;">Welcome</h1>`,
                isValid: true,
                explanation: "Valid HTML! Multiple CSS declarations inside the style attribute are properly separated by semicolons."
            },

            // --- MEDIA & FORMS ---
            {
                category: "media-forms",
                topic: "Topic 17 & 21: HTML Image & src",
                code: `<img href="flower.jpg" alt="Blooming flower">`,
                isValid: false,
                explanation: "Images use the 'src' (source) attribute to load the image file, never 'href'.",
                fix: `<img src="flower.jpg" alt="Blooming flower">`
            },
            {
                category: "media-forms",
                topic: "Topic 17: HTML Image",
                code: `<img src="logo.png" alt="WebLearn Logo" width="120">`,
                isValid: true,
                explanation: "Valid HTML! <img> is a void (self-closing) element with valid src, alt, and width attributes."
            },
            {
                category: "media-forms",
                topic: "Topic 18: HTML Audio",
                code: `<audio src="theme.mp3" controls loop></audio>`,
                isValid: true,
                explanation: "Valid HTML! <audio> supports src, controls, and loop attributes with a matching closing </audio> tag."
            },
            {
                category: "media-forms",
                topic: "Topic 19: HTML Video",
                code: `<video href="tutorial.mp4" controls></video>`,
                isValid: false,
                explanation: "Just like <img> and <audio>, <video> requires 'src' instead of 'href' to point to the video file.",
                fix: `<video src="tutorial.mp4" controls></video>`
            },
            {
                category: "media-forms",
                topic: "Topic 15: HTML Forms",
                code: `<input type="email" name="user_email" required>`,
                isValid: true,
                explanation: "Valid HTML! type=\"email\" validates email formatting and 'required' prevents empty submission."
            },
            {
                category: "media-forms",
                topic: "Topic 15: Multi-line Input",
                code: `<textarea rows="4" cols="30">Write bio...</textarea>`,
                isValid: true,
                explanation: "Valid HTML! Unlike <input>, <textarea> uses an opening and closing tag pair."
            },
            {
                category: "media-forms",
                topic: "Topic 15: Drop-down List",
                code: `<dropdown>\n  <option>HTML</option>\n  <option>CSS</option>\n</dropdown>`,
                isValid: false,
                explanation: "There is no <dropdown> tag in HTML. Drop-down menus are created using <select>.",
                fix: `<select>\n  <option>HTML</option>\n  <option>CSS</option>\n</select>`
            },

            // --- CLASS & ID ---
            {
                category: "class-id",
                topic: "Topic 22: HTML class",
                code: `<div class="card featured-box">Lesson 1</div>`,
                isValid: true,
                explanation: "Valid HTML! An element can have multiple class names separated by a space inside quotes."
            },
            {
                category: "class-id",
                topic: "Topic 22: HTML class",
                code: `<div .card="box">Content</div>`,
                isValid: false,
                explanation: "The dot (.) is used in CSS selectors, not inside HTML attribute names. Use class=\"card\".",
                fix: `<div class="card">Content</div>`
            },
            {
                category: "class-id",
                topic: "Topic 23: HTML id",
                code: `<h1 id="main-title">HTML Course</h1>\n<p id="main-title">Intro paragraph</p>`,
                isValid: false,
                explanation: "Duplicate ID error! Every 'id' attribute must be unique within the same HTML page.",
                fix: `<h1 id="main-title">HTML Course</h1>\n<p class="intro-text">Intro paragraph</p>`
            },
            {
                category: "class-id",
                topic: "Topic 23: HTML id",
                code: `<section id="contact-section">Contact Us</section>`,
                isValid: true,
                explanation: "Valid HTML! The id attribute is properly formatted with quotes and no spaces."
            },
            {
                category: "class-id",
                topic: "Topic 23: HTML id",
                code: `<p id=header title="Welcome">Hello</p>`,
                isValid: false,
                explanation: "Missing quotes around a multi-word or attribute value caused 'title' to act as a separate attribute instead of part of id.",
                fix: `<p id="header-title">Hello</p>`
            }
        ];

        /* =========================================================
           Game State & DOM Elements
        ========================================================= */
        const HIGH_SCORE_KEY = "weblearn_tag_spotter_highscore";
        const MAX_HEARTS = 3;
        const ROUND_TIME_SEC = 30;
        const MAX_ROUNDS_PER_GAME = 12;

        let selectedCategory = "all";
        let deck = [];
        let currentRoundIndex = 0;
        let hearts = MAX_HEARTS;
        let score = 0;
        let streak = 0;
        let bestStreak = 0;
        let correctAnswers = 0;
        let missedSnippets = [];
        let roundLocked = false;
        let timerInterval = null;
        let timeLeft = ROUND_TIME_SEC;

        // DOM references
        const startScreen = document.getElementById("startScreen");
        const playScreen = document.getElementById("playScreen");
        const summaryScreen = document.getElementById("summaryScreen");
        const gameCard = document.getElementById("gameCard");

        const bestScoreValue = document.getElementById("bestScoreValue");
        const categoryPills = document.getElementById("categoryPills");
        const startGameBtn = document.getElementById("startGameBtn");

        const heartsDisplay = document.getElementById("heartsDisplay");
        const roundCounter = document.getElementById("roundCounter");
        const streakDisplay = document.getElementById("streakDisplay");
        const scoreDisplay = document.getElementById("scoreDisplay");
        const timerText = document.getElementById("timerText");
        const timerFill = document.getElementById("timerFill");

        const snippetTopicBadge = document.getElementById("snippetTopicBadge");
        const codeSnippetDisplay = document.getElementById("codeSnippetDisplay");
        const btnValid = document.getElementById("btnValid");
        const btnError = document.getElementById("btnError");

        const feedbackPanel = document.getElementById("feedbackPanel");
        const feedbackTitle = document.getElementById("feedbackTitle");
        const feedbackPoints = document.getElementById("feedbackPoints");
        const feedbackExplanation = document.getElementById("feedbackExplanation");
        const feedbackFixCode = document.getElementById("feedbackFixCode");
        const nextRoundBtn = document.getElementById("nextRoundBtn");

        const summaryBadge = document.getElementById("summaryBadge");
        const newRecordBanner = document.getElementById("newRecordBanner");
        const summaryHeadline = document.getElementById("summaryHeadline");
        const summarySubtext = document.getElementById("summarySubtext");
        const finalScoreVal = document.getElementById("finalScoreVal");
        const finalAccuracyVal = document.getElementById("finalAccuracyVal");
        const finalBestStreakVal = document.getElementById("finalBestStreakVal");
        const missedSection = document.getElementById("missedSection");
        const missedList = document.getElementById("missedList");
        const playAgainBtn = document.getElementById("playAgainBtn");
        const changeTopicBtn = document.getElementById("changeTopicBtn");

        /* =========================================================
           Initialization & Storage Helpers
        ========================================================= */
        function getHighScore() {
            const val = Number(localStorage.getItem(HIGH_SCORE_KEY));
            return Number.isNaN(val) || val < 0 ? 0 : val;
        }

        function setHighScore(newVal) {
            localStorage.setItem(HIGH_SCORE_KEY, String(newVal));
            bestScoreValue.textContent = newVal;
        }

        bestScoreValue.textContent = getHighScore();

        function showScreen(targetScreen) {
            [startScreen, playScreen, summaryScreen].forEach((scr) => scr.classList.remove("active"));
            targetScreen.classList.add("active");
        }

        function shuffleArray(arr) {
            const copy = [...arr];
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function getMultiplier(currentStreak) {
            if (currentStreak >= 5) return 3;
            if (currentStreak >= 3) return 2;
            if (currentStreak >= 2) return 1.5;
            return 1;
        }

        /* 
           Category Filter Selection
         */
        categoryPills.addEventListener("click", (e) => {
            const pill = e.target.closest(".cat-pill");
            if (!pill) return;

            categoryPills.querySelectorAll(".cat-pill").forEach((btn) => btn.classList.remove("active"));
            pill.classList.add("active");
            selectedCategory = pill.dataset.category || "all";
        });

        /*   Core Game Loop*/
        function startGame() {
            const filtered = selectedCategory === "all"
                ? SNIPPETS_BANK
                : SNIPPETS_BANK.filter((item) => item.category === selectedCategory);

            deck = shuffleArray(filtered).slice(0, MAX_ROUNDS_PER_GAME);
            currentRoundIndex = 0;
            hearts = MAX_HEARTS;
            score = 0;
            streak = 0;
            bestStreak = 0;
            correctAnswers = 0;
            missedSnippets = [];

            showScreen(playScreen);
            loadRound();
        }

        function renderHUD() {
            // Hearts
            heartsDisplay.innerHTML = "";
            for (let i = 0; i < MAX_HEARTS; i++) {
                const icon = document.createElement("i");
                icon.className = `fa-solid fa-heart heart-item ${i >= hearts ? "lost" : ""}`;
                heartsDisplay.appendChild(icon);
            }
            heartsDisplay.setAttribute("aria-label", `${hearts} of ${MAX_HEARTS} hearts remaining`);

            // Round, Streak, Score
            roundCounter.textContent = `Round ${currentRoundIndex + 1} / ${deck.length}`;
            const mult = getMultiplier(streak);
            streakDisplay.innerHTML = `<i class="fa-solid fa-fire"></i> Streak: ${streak} (${mult}x)`;
            streakDisplay.classList.toggle("hot", streak >= 3);
            scoreDisplay.textContent = `Score: ${score}`;
        }

        function stopTimer() {
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
            }
        }

        function startTimer() {
            stopTimer();
            timeLeft = ROUND_TIME_SEC;
            updateTimerUI();

            timerInterval = setInterval(() => {
                timeLeft = Math.max(0, +(timeLeft - 0.1).toFixed(1));
                updateTimerUI();

                if (timeLeft <= 0) {
                    stopTimer();
                    handleTimeOut();
                }
            }, 100);
        }

        function updateTimerUI() {
            const pct = (timeLeft / ROUND_TIME_SEC) * 100;
            timerText.textContent = `${timeLeft.toFixed(1)}s`;
            timerFill.style.width = `${pct}%`;

            timerFill.classList.remove("warning", "danger");
            timerText.classList.remove("danger");

            if (timeLeft <= 3.5) {
                timerFill.classList.add("danger");
                timerText.classList.add("danger");
            } else if (timeLeft <= 6.5) {
                timerFill.classList.add("warning");
            }
        }

        function loadRound() {
            roundLocked = false;
            const currentSnippet = deck[currentRoundIndex];

            renderHUD();
            snippetTopicBadge.textContent = currentSnippet.topic;
            codeSnippetDisplay.textContent = currentSnippet.code;

            btnValid.disabled = false;
            btnError.disabled = false;
            feedbackPanel.className = "feedback-panel";
            feedbackFixCode.style.display = "none";

            startTimer();
        }

        function triggerCardShake() {
            gameCard.classList.remove("shake");
            void gameCard.offsetWidth; // trigger reflow
            gameCard.classList.add("shake");
        }

        function handleAnswer(userChoseValid) {
            if (roundLocked) return;
            roundLocked = true;
            stopTimer();

            btnValid.disabled = true;
            btnError.disabled = true;

            const currentSnippet = deck[currentRoundIndex];
            const isCorrect = userChoseValid === currentSnippet.isValid;

            if (isCorrect) {
                streak += 1;
                bestStreak = Math.max(bestStreak, streak);
                correctAnswers += 1;

                const mult = getMultiplier(streak);
                const speedBonus = Math.round(timeLeft * 5);
                const earned = Math.round((100 + speedBonus) * mult);
                score += earned;

                feedbackPanel.className = "feedback-panel show ok";
                feedbackTitle.innerHTML = `<i class="fa-solid fa-circle-check"></i> Spot On! (${currentSnippet.isValid ? "Valid HTML" : "Error Caught"})`;
                feedbackPoints.textContent = `+${earned} pts`;
            } else {
                streak = 0;
                hearts = Math.max(0, hearts - 1);
                triggerCardShake();

                missedSnippets.push({
                    ...currentSnippet,
                    reason: userChoseValid ? "You marked this as Valid HTML" : "You marked this as Having an Error"
                });

                feedbackPanel.className = "feedback-panel show err";
                feedbackTitle.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Not Quite! (-1 Heart)`;
                feedbackPoints.textContent = `0 pts`;
            }

            feedbackExplanation.textContent = currentSnippet.explanation;

            if (!currentSnippet.isValid && currentSnippet.fix) {
                feedbackFixCode.style.display = "block";
                feedbackFixCode.textContent = `Correct Version:\n${currentSnippet.fix}`;
            }

            renderHUD();
            updateNextButtonLabel();
        }

        function handleTimeOut() {
            if (roundLocked) return;
            roundLocked = true;

            btnValid.disabled = true;
            btnError.disabled = true;

            const currentSnippet = deck[currentRoundIndex];
            streak = 0;
            hearts = Math.max(0, hearts - 1);
            triggerCardShake();

            missedSnippets.push({
                ...currentSnippet,
                reason: "Time ran out before answering"
            });

            feedbackPanel.className = "feedback-panel show err";
            feedbackTitle.innerHTML = `<i class="fa-solid fa-hourglass-end"></i> Time's Up! (-1 Heart)`;
            feedbackPoints.textContent = `0 pts`;
            feedbackExplanation.textContent = currentSnippet.explanation;

            if (!currentSnippet.isValid && currentSnippet.fix) {
                feedbackFixCode.style.display = "block";
                feedbackFixCode.textContent = `Correct Version:\n${currentSnippet.fix}`;
            }

            renderHUD();
            updateNextButtonLabel();
        }

        function updateNextButtonLabel() {
            const isOutOfHearts = hearts <= 0;
            const isLastRound = currentRoundIndex + 1 >= deck.length;

            if (isOutOfHearts || isLastRound) {
                nextRoundBtn.innerHTML = `<span>See Results</span> <i class="fa-solid fa-flag-checkered"></i>`;
            } else {
                nextRoundBtn.innerHTML = `<span>Next Snippet</span> <i class="fa-solid fa-arrow-right"></i>`;
            }
        }

        function advanceRound() {
            if (hearts <= 0 || currentRoundIndex + 1 >= deck.length) {
                endGame();
                return;
            }
            currentRoundIndex += 1;
            loadRound();
        }

        function endGame() {
            stopTimer();
            showScreen(summaryScreen);

            const totalPlayed = currentRoundIndex + 1;
            const accuracy = Math.round((correctAnswers / totalPlayed) * 100);
            const prevBest = getHighScore();

            if (score > prevBest) {
                setHighScore(score);
                newRecordBanner.style.display = "inline-flex";
            } else {
                newRecordBanner.style.display = "none";
            }

            if (hearts <= 0) {
                summaryBadge.textContent = "OUT OF HEARTS";
                summaryHeadline.textContent = "Nice Try! Review & Go Again";
                summarySubtext.textContent = `You spotted ${correctAnswers} out of ${totalPlayed} snippets before running out of hearts.`;
            } else {
                summaryBadge.textContent = "CHALLENGE COMPLETE";
                summaryHeadline.textContent = accuracy >= 80 ? "HTML Eagle Eye!" : "Solid Practice Run!";
                summarySubtext.textContent = `You completed all ${deck.length} rounds with ${hearts} heart(s) remaining.`;
            }

            finalScoreVal.textContent = score;
            finalAccuracyVal.textContent = `${accuracy}%`;
            finalBestStreakVal.textContent = bestStreak;

            // Render Missed Snippets Breakdown
            if (missedSnippets.length === 0) {
                missedSection.style.display = "none";
            } else {
                missedSection.style.display = "block";
                missedList.innerHTML = "";

                missedSnippets.forEach((item) => {
                    const card = document.createElement("div");
                    card.className = "missed-item";

                    const top = document.createElement("div");
                    top.className = "missed-item-top";
                    top.innerHTML = `<span>${item.topic}</span><span>${item.reason}</span>`;

                    const codeEl = document.createElement("pre");
                    codeEl.className = "missed-code";
                    codeEl.textContent = item.code;

                    const noteEl = document.createElement("p");
                    noteEl.className = "missed-note";
                    noteEl.textContent = item.explanation;

                    card.appendChild(top);
                    card.appendChild(codeEl);
                    card.appendChild(noteEl);
                    missedList.appendChild(card);
                });
            }
        }

        /*Event Listeners & Keyboard Shortcuts */
        startGameBtn.addEventListener("click", startGame);
        btnValid.addEventListener("click", () => handleAnswer(true));
        btnError.addEventListener("click", () => handleAnswer(false));
        nextRoundBtn.addEventListener("click", advanceRound);
        playAgainBtn.addEventListener("click", startGame);
        changeTopicBtn.addEventListener("click", () => {
            stopTimer();
            showScreen(startScreen);
        });

        document.addEventListener("keydown", (e) => {
            if (!playScreen.classList.contains("active")) return;
            const key = e.key.toLowerCase();

            if (!roundLocked) {
                if (key === "v") handleAnswer(true);
                if (key === "e") handleAnswer(false);
            } else if (key === "enter" || key === " ") {
                e.preventDefault();
                advanceRound();
            }
        });