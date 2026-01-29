import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <nav>
      <Link to="/generate">Генерировать QR</Link>
      <Link to="/scan">Сканировать QR</Link>
      <Link to="/generateHistory">История генерирования</Link>
      <Link to="/scanHistory">История сканирования</Link>
    </nav>
  );
  };

export {Navigation};
