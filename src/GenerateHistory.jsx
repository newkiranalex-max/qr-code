import { GENERATE_DATA } from './constants'
export const GenerateHistory = () => {

    const genArr = JSON.parse(localStorage.getItem(GENERATE_DATA) || '[]');
    console.log(genArr);
  return (
    <div>
      { genArr.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>

  )
}
