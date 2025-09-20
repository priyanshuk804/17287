import React, { useState } from "react";

export default function UrlShortener() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [lookupUrl, setLookupUrl] = useState("");
  const [lookupResult, setLookupResult] = useState(null);

  
  const generateShortUrl = (e) => {
    e.preventDefault();
    const shortId = Math.random().toString(36).substring(2, 8);
    const newShortUrl = `http://short.ly/${shortId}`;

    localStorage.setItem(
      shortId,
      JSON.stringify({ originalUrl: longUrl, clicks: 0 })
    );

    setShortUrl(newShortUrl);
    setLongUrl("");
  };

  
  const visitShortUrl = (shortId) => {
    const data = JSON.parse(localStorage.getItem(shortId));
    if (data) {
      data.clicks += 1;
      localStorage.setItem(shortId, JSON.stringify(data));
      window.open(data.originalUrl, "_blank");
    } else {
      alert("Short URL not found!");
    }
  };

 
  const checkAnalytics = (e) => {
    e.preventDefault();
    const shortId = lookupUrl.split("/").pop();
    const data = JSON.parse(localStorage.getItem(shortId));
    setLookupResult(data ? { ...data, shortId } : null);
  };

  return (
    <div className="container p-4">
      <h2>Generate Short URL</h2>
      <form onSubmit={generateShortUrl}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          required
        />
        <button className="btn btn-primary">Generate</button>
      </form>

      {shortUrl && (
  <div className="mt-3 d-flex align-items-center gap-2">
    <p>
      Short URL:{" "}
      <button
        className="btn btn-link"
        onClick={() => visitShortUrl(shortUrl.split("/").pop())}
      >
        {shortUrl}
      </button>
    </p>
    <button
      className="btn btn-sm btn-outline-primary"
      onClick={() => {
        navigator.clipboard.writeText(shortUrl);
        
      }}
    >
      Copy
    </button>
  </div>
)}


      <hr />

      <h2>Check Analytics</h2>
      <form onSubmit={checkAnalytics}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter short URL"
          value={lookupUrl}
          onChange={(e) => setLookupUrl(e.target.value)}
        />
        <button className="btn btn-dark">Check</button>
      </form>

      {lookupResult && (
        <div className="mt-3">
          <h5>Analytics</h5>
          <p>Original URL: {lookupResult.originalUrl}</p>
          <p>Short URL: http://short.ly/{lookupResult.shortId}</p>
          <p>Clicks: {lookupResult.clicks}</p>
        </div>
      )}
    </div>
  );
}
