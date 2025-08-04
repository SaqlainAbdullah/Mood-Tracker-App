const moodMessages = {
  '😊': 'HAPPY: Keep smiliing, your joy is a light to others',
  '😔': 'SAD: It\'s Okay to feel sad. Let it out, then let it go!',
  '😠': 'ANGRY: Take a breath. Pause. Respond with Clarity, not fire.',
  '😐': 'BORED: Time to spark curiosity, try something new today.',
  '🥱': 'TIRED: Rest is productive too. Recharge and return stronger!',
};

let moodEntries = [];

let moodForm = document.querySelector('#moodForm');
moodForm.addEventListener('submit', (event)=> {
    event.preventDefault();
    addMood();
})

let moodGrid = document.querySelector('.mood__grid');
moodGrid.addEventListener('click', (event)=>{
    const selectedEmoji = event.target.textContent;
    if(event.target.textContent === selectedEmoji){
        showMoodMessage(selectedEmoji);
    }
});

function showMoodMessage(selectedEmoji) {
    let message = moodMessages[selectedEmoji]
    let showMessage = document.querySelector('#message');
    showMessage.innerHTML = message;
    moodInput.value = selectedEmoji;
}


function addMood(){
    let date = document.querySelector('#dateInput').value;
    let mood = document.querySelector('#moodInput').value;

    const entry = {date, mood};
    moodEntries.push(entry);
    showMoodLogs();

    moodForm.reset();
    document.querySelector('#message').textContent = '';
}

function showMoodLogs(){
    let moodLogs = document.querySelector('#moodLogs');
    moodLogs.innerHTML = '';

    moodEntries.forEach((entry,index)=>{
        let li = document.createElement('li');
        li.innerHTML = `
            <span>${entry.date} - ${entry.mood}</span>
            <button data-index="${index}" class="deleteBtn">Remove</button>
        `;

        moodLogs.appendChild(li);
    });
}

document.querySelector('#moodLogs').addEventListener('click', (e)=> {
        if(e.target.classList.contains('deleteBtn')){
            const index = e.target.getAttribute('data-index');
            moodEntries.splice(index, 1);
            showMoodLogs();
        }
});