import NavBar from "./Components/NavBar";
import SideBar from "./Components/SideBar";
import ProductOrdersList from "./components/ProductOrdersList";
import { orders } from "../src/data/orders";
import "./App.css";

function App() {
  return (
    <>
      <NavBar />
      <SideBar />
      <div style={{ padding: "20px" }}>
        <h1>Product Order Dashboard</h1>
        <ProductOrdersList orders={orders} />
      </div>
    </>
  );
}

export default App;
