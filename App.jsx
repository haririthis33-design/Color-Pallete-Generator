import React, { useState } from 'react';
import './App.css';

const colorMap = {
  forest: ['#228B22', '#2E8B57', '#556B2F', '#6B8E23', '#3CB371'],
  ocean: ['#016A9E', '#6ECEDA', '#014A72', '#2E8CA5', '#5ABFC6', '#82CFFD', '#013F4E', '#76C7B7', '#092E4E', '#1F4068', '#48A8D5'],
  sunset: ['#FF4500', '#FF7F50', '#FFD700', '#FF69B4', '#DC143C'],
  apple: ['#FF0000', '#8DB600', '#A52A2A', '#FFD1DC', '#7CFC00'],
  sky: ['#87CEEB', '#00BFFF', '#1E90FF', '#4682B4', '#B0E0E6'],
  flower: ['#FF69B4', '#FFB6C1', '#FFD700', '#DA70D6', '#BA55D3']
};

function App() {
  const [word, setWord] = useState('');
  const [colors, setColors] = useState([]);

  const handleSearch = () => {
    const searchWord = word.toLowerCase().trim();

    if (colorMap[searchWord]) {
      setColors(colorMap[searchWord]);
    } else {
      setColors(['#D3D3D3', '#A9A9A9', '#808080']);
    }
  };

  return (
    <div className="app">
      <h1>Color Palette Generator</h1>

      <div className="search-box">
        <input
          type="text"
          list="colorWords"
          placeholder="Search color word..."
          value={word}
          onChange={(e) => setWord(e.target.value)}
        />

        <datalist id="colorWords">
          {Object.keys(colorMap).map((item, index) => (
            <option key={index} value={item} />
          ))}
        </datalist>

        <button onClick={handleSearch}>Search</button>
      </div>

      {colors.length > 0 && (
        <div className="result-title">
          Colors related to: <span>{word}</span>
        </div>
      )}

      <div className="masonry-grid">
        {colors.map((color, index) => (
          <div
            key={index}
            className="color-card"
            style={{ backgroundColor: color }}
          >
            <span>{color}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;