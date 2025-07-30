import { useEffect } from 'react';

export default function Branches({ setHeaderContent }) {
  useEffect(() => {
    setHeaderContent("Branches");
  }, []);

  return <p>Welcome to Branches page.</p>;
}
