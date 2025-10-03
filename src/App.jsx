import { Suspense } from "react";
import "./App.css";
import Header from "./Components/Header.jsx";
import { ToastContainer } from "react-toastify";
import Navbar from "./Components/Navbar.jsx";
import States from "./Components/States.jsx";
import OrderContainer from "./Components/OrderContainer.jsx";
const loadOrders = () => fetch("/orders.json").then((res) => res.json());
function App() {
  const orderPromise = loadOrders();
  return (
    <>
      <div>
        <header className="w-11/12 mx-auto py-8">
          <Navbar></Navbar>
        </header>
        <section>
          <Header>Kitchen Room</Header>
        </section>
        <section>
          <Suspense
            fallback={
              <div className="text-[30px] font-extrabold ">Loading...</div>
            }
          >
            <OrderContainer orderPromise={orderPromise}></OrderContainer>
          </Suspense>
        </section>
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
