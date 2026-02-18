import './App.css';
import SuggestedQuestions from './SuggestedQuestions';

function App() {
  return (
      <div style={{ display: "flex", height: "100vh" }}>

        {/* LEFT SIDE - Map / Main Content */}
        <div style={{ flex: 2, background: "#fafafa", padding: "20px" }}>
          <h2>Location Finder</h2>
          <p>Map and search results will be here.</p>
        </div>

        {/* RIGHT SIDE - AI Questions */}
        <div style={{ flex: 1, borderLeft: "1px solid #ddd" }}>
          <SuggestedQuestions />
        </div>

      </div>
  );
}

export default App;
