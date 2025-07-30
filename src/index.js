import App from "./app";
import ReactDOM from "react-dom/client";
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from 'react-router-dom';



const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

root.render(<BrowserRouter><App/></BrowserRouter>);