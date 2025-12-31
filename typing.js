       const quoteText =
                "Typing fast is a useful skill that improves productivity and confidence.";

            const quote = document.getElementById("quote");
            const input = document.getElementById("input");
            const timeEl = document.getElementById("time");
            const wpmEl = document.getElementById("wpm");
            const accuracyEl = document.getElementById("accuracy");
            const errorEl = document.getElementById("errors");
            const progressBar = document.getElementById("progress-bar");
            const restartBtn = document.getElementById("restart");

            let time = 60;
            let timer;
            let errors = 0;
            let started = false;

            function loadQuote() {
                quote.innerHTML = "";
                quoteText.split("").forEach((char, index) => {
                    const span = document.createElement("span");
                    span.innerText = char;
                    if (index === 0) span.classList.add("active");
                    quote.appendChild(span);
                });
            }

            function startTimer() {
                timer = setInterval(() => {
                    time--;
                    timeEl.innerText = time;
                    progressBar.style.width = `${(time / 60) * 100}%`;

                    if (time === 0) {
                        clearInterval(timer);
                        input.disabled = true;
                    }
                }, 1000);
            }

            input.addEventListener("input", () => {
                if (!started) {
                    started = true;
                    startTimer();
                }

                const chars = quote.querySelectorAll("span");
                const typed = input.value.split("");

                errors = 0;

                chars.forEach((char, index) => {
                    char.classList.remove("correct", "incorrect", "active");
                    if (typed[index] == null) {
                        char.classList.add("active");
                    } else if (typed[index] === char.innerText) {
                        char.classList.add("correct");
                    } else {
                        char.classList.add("incorrect");
                        errors++;
                    }
                });

                errorEl.innerText = errors;

                const correctChars = typed.length - errors;
                const accuracy = typed.length
                    ? Math.round((correctChars / typed.length) * 100)
                    : 100;
                accuracyEl.innerText = accuracy + "%";

                const words = input.value.trim().split(" ").length;
                wpmEl.innerText = Math.round((words / (60 - time)) * 60 || 0);
            });

            restartBtn.addEventListener("click", () => {
                time = 60;
                errors = 0;
                started = false;
                clearInterval(timer);
                input.value = "";
                input.disabled = false;
                timeEl.innerText = 60;
                wpmEl.innerText = 0;
                accuracyEl.innerText = "100%";
                errorEl.innerText = 0;
                progressBar.style.width = "100%";
                loadQuote();
            });

            loadQuote();