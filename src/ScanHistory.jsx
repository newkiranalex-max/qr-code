import { SCAN_DATA } from './constants'
export const ScanHistory = () => {

  const historyData = JSON.parse(localStorage.getItem(SCAN_DATA) || '[]');
  console.log(historyData);

  return (
    <div>
    { historyData.map((text) => (
      <p key={text}>
        {text}
      </p>))}
    </div>

  )
}
