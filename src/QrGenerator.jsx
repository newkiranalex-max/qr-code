import {useState} from 'react';
import {QRCodeSVG} from 'qrcode.react';
import g from './qrCodeGenerator.module.css';
import { GENERATE_DATA } from './constants'

const QrGenerator = () => {
  const [value,setValue] = useState('hello');
  const [result,setResult] = useState('');

  const OnClickHandler = (event) => {
    const prevGener = JSON.parse(localStorage.getItem(GENERATE_DATA) || '[]');
    console.log(prevGener);
    localStorage.setItem(GENERATE_DATA,JSON.stringify([...prevGener,value]));
    setResult(value);
    setValue('');
  }

  const OnChangeHandler = () => {
    setResult('');
    setValue(event.target.value);
    console.log(event.target.value);
  }
    console.log(result);
  return (
    <div className={g.parent}>
      <input
        type="text"
        value={value}
        onChange={OnChangeHandler}
      />
      <button
        type="button"
        onClick={OnClickHandler}>
        Сгенерировать QR
      </button>
      {result !== '' && <QRCodeSVG
                          value={value}
                          size={350}
                          className={g.qr}
                        />}
    </div>)
  }

export { QrGenerator };
