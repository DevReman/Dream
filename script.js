document.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('add-btn');
    const fieldsContainer = document.getElementById('fields-container');
    const saveBtn = document.getElementById('save-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const timerWrapper = document.getElementById('timer-wrapper');
    const titleInput = document.getElementById('title');
    const dateInput = document.getElementById('date');

    let timers = JSON.parse(localStorage.getItem('allTimers')) || [];
    let intervals = {};

    if (addBtn) {
        addBtn.addEventListener('click', () => {
            fieldsContainer.classList.toggle('hidden-fields');
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            fieldsContainer.classList.add('hidden-fields');
            titleInput.value = '';
            dateInput.value = '';
        });
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const titleValue = titleInput.value.trim();
            const selectedDate = dateInput.value;

            if (!titleValue || !selectedDate) {
                alert('الرجاء تعبئة جميع الحقول!');
                return;
            }

            const targetTime = new Date(selectedDate).getTime();
            if (targetTime <= Date.now()) {
                alert('الرجاء اختيار تاريخ في المستقبل');
                return;
            }

            const newTimer = {
                id: Date.now(), 
                title: titleValue,
                endTime: targetTime
            };

            timers.push(newTimer);
            saveToLocalStorage();
            renderTimers();

            fieldsContainer.classList.add('hidden-fields');
            titleInput.value = '';
            dateInput.value = '';
        });
    }

    function saveToLocalStorage() {
        localStorage.setItem('allTimers', JSON.stringify(timers));
    }

    function renderTimers() {
        timerWrapper.innerHTML = '';
        for (let key in intervals) {
            clearInterval(intervals[key]);
        }
        intervals = {};

        timers.forEach(timer => {
            const timerCard = document.createElement('div');
            timerCard.className = 'timer-card'; 
            
            // هنا رجعنا نفس تصميمك القديم بالضبط عشان زر الـ X يضبط مع الـ CSS حقك
            timerCard.innerHTML = `
                <h3 class="timer-title">${timer.title}</h3>
                <div class="time-boxes">
                    <div class="time-box"><span class="days">00</span><label>أيام</label></div>
                    <div class="time-box"><span class="hours">00</span><label>ساعات</label></div>
                    <div class="time-box"><span class="minutes">00</span><label>دقائق</label></div>
                    <div class="time-box"><span class="seconds">00</span><label>ثواني</label></div>
                </div>
                <button id="del-btn"><i>&times;</i></button>
            `;

            timerWrapper.appendChild(timerCard);

            const daysSpan = timerCard.querySelector('.days');
            const hoursSpan = timerCard.querySelector('.hours');
            const minutesSpan = timerCard.querySelector('.minutes');
            const secondsSpan = timerCard.querySelector('.seconds');
            const titleEl = timerCard.querySelector('.timer-title');
            const deleteBtn = timerCard.querySelector('#del-btn');

            deleteBtn.addEventListener('click', () => {
                clearInterval(intervals[timer.id]);
                timers = timers.filter(t => t.id !== timer.id);
                saveToLocalStorage();
                renderTimers();
            });

            intervals[timer.id] = setInterval(() => {
                const remainingTime = Math.floor((timer.endTime - Date.now()) / 1000);

                if (remainingTime <= 0) {
                    clearInterval(intervals[timer.id]);
                    titleEl.textContent = 'انتهى الوقت!';
                    daysSpan.textContent = '00';
                    hoursSpan.textContent = '00';
                    minutesSpan.textContent = '00';
                    secondsSpan.textContent = '00';
                } else {
                    const days = Math.floor(remainingTime / (3600 * 24));
                    const hours = Math.floor((remainingTime % (3600 * 24)) / 3600);
                    const minutes = Math.floor((remainingTime % 3600) / 60);
                    const seconds = remainingTime % 60;

                    daysSpan.textContent = String(days).padStart(2, '0');
                    hoursSpan.textContent = String(hours).padStart(2, '0');
                    minutesSpan.textContent = String(minutes).padStart(2, '0');
                    secondsSpan.textContent = String(seconds).padStart(2, '0');
                }
            }, 1000);
        });
    }

    renderTimers();
});