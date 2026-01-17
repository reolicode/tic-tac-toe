import './Square.css'

function Square({ value, onClick }) {
  let style = '';

  if (value == 'X') {
    style = 'square X';
  } else if (value == 'O') {
    style = 'square O';
  } else {
    style = 'square';
  }

  return (
    <div>
      <button onClick={onClick} className={style}>
        {value}
      </button>
    </div>
  );
}

export default Square;
