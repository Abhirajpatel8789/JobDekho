import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './Redux/Store.js'
import AuthInitializer from './Component/AuthInitializer'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <AuthInitializer>

      <BrowserRouter>
         <App />
      </BrowserRouter>

    </AuthInitializer>

  </Provider>
  
)
