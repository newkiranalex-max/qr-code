import { Scanner } from '@yudiel/react-qr-scanner';
import {useState} from 'react';
import s from './qrCodeScaner.module.css';
import { SCAN_DATA } from './constants'


const QrScanner = () => {
  const [scanValue,setScanText] = useState('Hello');

  const scanHandler = (detectedCodes) => {
    setScanText(detectedCodes[0].rawValue);
    const prevData = JSON.parse(localStorage.getItem(SCAN_DATA) || '[]');
    console.log('dqwww',prevData);
    localStorage.setItem(SCAN_DATA, JSON.stringify([...prevData,detectedCodes[0].rawValue]));
};

const settings = {
  finder: false,
}

const stylesScan = {
  container:{width: 250}
}
return (

    <div className={s.container}>
      <p>{scanValue}</p>
      <Scanner
      onScan={scanHandler}
      styles={stylesScan}
      components={settings}
      allowMultiple={true}
      constraints={{
        facingMode: 'environment', // Use rear camera
        aspectRatio: 1, // Square aspect ratio
        // Advanced constraints
        width: { ideal: 300 },
        height: { ideal: 300 },
      }}
      />
    </div>
  )
}

export {QrScanner};
