document.addEventListener('DOMContentLoaded', () => {
  const startButton = document.getElementById('start-game');
  const gameBoard = document.getElementById('game-board');

  startButton.addEventListener('click', () => {
    gameBoard.innerHTML = '<p>بدء اللعبة...</p>';
    // هنا يمكنك إضافة كود اللعبة
  });
});