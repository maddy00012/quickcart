import Header from "./components/Header";
import ProductList from "./components/ProductList";
import { products } from "./data/products";
import "./styles/App.css";

function App() {
  return (
    <div>
      <Header />
      <div className="main">
        <ProductList products={products} />
      </div>
    </div>
  );
}

export default App;