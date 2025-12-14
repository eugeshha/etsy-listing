import Listing from './components/Listing';
import listingsData from './data/etsy.json';
import type { ListingItem } from './types/listing';
import './App.css';

function App() {
  return (
    <div className="App">
      <Listing items={listingsData as ListingItem[]} />
    </div>
  );
}

export default App;
