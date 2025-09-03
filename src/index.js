import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";

import "./styles.css";
const browsers = [
  { name: "Chrome", icon: "🐲" },
  { name: "Firefox", icon: "🦊" },
  { name: "Safari", icon: "🦁" },
  { name: "Edge", icon: "🐹" },
];

const instructions = {
  Chrome: (
    <ol className="custom-list">
      <li>
        <span className="custom-marker">1</span>
        Look for the 🔒 or 🔔 in your address bar (left side).
      </li>
      <li>
        <span className="custom-marker">2</span>
        Click the icon and change Notifications to{" "}
        <span className="bold">Allow</span>
      </li>
      <li>
        <span className="custom-marker">3</span>
        Refresh this page to see the updated settings
      </li>
    </ol>
  ),
  Edge: (
    <ol className="custom-list">
      <li>
        <span className="custom-marker">1</span>
        Look for the ℹ️ icon in the address bar (top left side).
      </li>
      <li>
        <span className="custom-marker">2</span>
        Under permissions for this site, set Notifications to{" "}
        <span className="bold">Allow</span>
      </li>
      <li>
        <span className="custom-marker">3</span>
        Refresh the page to see the updated settings.
      </li>
    </ol>
  ),
  Firefox: (
    <ol className="custom-list">
      <li>
        <span className="custom-marker">1</span>
        Look for the ⚠️ icon in the address bar (top left side).
      </li>
      <li>
        <span className="custom-marker">2</span>
        Click on the blocked setting to reset permissions
      </li>
      <li>
        <span className="custom-marker">3</span>
        Refresh the page and click on the switch to trigger the desktop
        notifications prompt.
      </li>
      <li>
        <span className="custom-marker">4</span>
        Follow the directions in the new pop-up to allow notifications
      </li>
    </ol>
  ),
  Safari: (
    <ol className="custom-list">
      <li>
        <span className="custom-marker">1</span>
        In the top left corner of your screen in the menu bar, look for
        &apos;settings&apos; under &apos;Safari&apos;
      </li>
      <li>
        <span className="custom-marker">2</span>
        Look for the Notifications Icon 🔔 under the general list.
      </li>
      <li>
        <span className="custom-marker">3</span>
        Look for the Roundtrip website in this list and set it to{" "}
        <span className="bold">Allow</span>.
      </li>
      <li>
        <span className="custom-marker">4</span>
        Refresh this page to see the updated settings
      </li>
    </ol>
  ),
};

const BrowserSelector = () => {
  const [instructionDisplay, setInstructionDisplay] = useState("Chrome");

  return (
    <>
      <div className="tab-row">
        {browsers.map((browser) => (
          <span
            key={browser.name}
            className={`${instructionDisplay === browser.name ? "active" : ""}`}
            onClick={() => setInstructionDisplay(browser.name)}
          >
            {browser.icon}
            <span className="bold text">{browser.name}</span>
          </span>
        ))}
      </div>

      {instructionDisplay && instructions[instructionDisplay]}
    </>
  );
};

function App() {
  return (
    <div className="App">
      <div className="wrapper">
        <BrowserSelector />
      </div>
    </div>
  );
}

const rootElement = document.getElementById("root");
ReactDOM.render(<App />, rootElement);
