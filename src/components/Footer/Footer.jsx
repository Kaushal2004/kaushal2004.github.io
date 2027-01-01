import './Footer.css';

export default function Footer({ data }) {
  return (
    <footer className="foot">
      <span>{data.left}</span>
      <span>{data.right}</span>
    </footer>
  );
}
