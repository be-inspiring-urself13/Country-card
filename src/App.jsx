import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import CountryList from './pages/CountryList'
import CountryDetails from './pages/CountryDetails'

function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' exact element={<CountryList />}/>
        <Route path='/Country/:name' element={<CountryDetails />}/>
      </Routes>
    </Router>
  )
}

export default App


