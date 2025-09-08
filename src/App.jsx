
import { Suspense } from "react";
import "./App.css";
import Bottles from "./componenets/Bottles";

const bottlesPromised = fetch("Bottles.json")
.then(res=> res.json());



function App() {
  return (
    <>
     <Suspense fallback={<h3> Bottles are Loading....</h3>}>
       <Bottles bottlesPromised={bottlesPromised}></Bottles>
     </Suspense>
    </>
  );
}

export default App;
