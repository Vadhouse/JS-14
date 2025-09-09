function Square({ value, setSquareValue }) {
  return (
    <button
      onClick={setSquareValue}
      style={{ color: value ? '#e9d94a' : 'darkolivegreen' }}
    >
      {value || '-'}
    </button>
  );
}

export default Square;
