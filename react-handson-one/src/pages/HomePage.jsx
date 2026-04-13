import Card from "../components/Card";
import "./HomePage.css";
export default function HomePage() {
  let myobj = {
    name: "Nimesh Ghimire",
    address: "Lalbandi",
  };
  return (
    <div>
      <Card username="Nimesh" />
    </div>
  );
}
