const moodMessages = {
  '😊': 'HAPPY: Keep smiliing, your joy is a light to others',
  '😔': 'SAD: It\'s Okay to feel sad. Let it out, then let it go!',
  '😠': 'ANGRY: Take a breath. Pause. Respond with Clarity, not fire.',
  '😐': 'BORED: Time to spark curiosity, try something new today.',
  '🥱': 'TIRED: Rest is productive too. Recharge and return stronger!',
};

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
}