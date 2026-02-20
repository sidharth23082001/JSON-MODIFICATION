import React, { useState } from "react";

function App() {
  const [jsonData, setJsonData] = useState(null);
  const [selectedThread, setSelectedThread] = useState(null);
  const [fileName, setFileName] = useState("");

  // Load JSON file
  const handleJsonUpload = (e) => {
    const file = e.target.files[0];
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      const data = JSON.parse(event.target.result);
      setJsonData(data);
    };
    reader.readAsText(file);
  };

  // Handle dropdown change
  const handleThreadChange = (e) => {
    const thread = jsonData.Threads.find(
      (t) => t.ThreadName === e.target.value
    );
    setSelectedThread({ ...thread });
  };

  // Handle text change
  const handleChange = (field, value) => {
    setSelectedThread({
      ...selectedThread,
      [field]: value,
    });
  };

  // Handle file selection (Path / config)
  const handleFileSelect = (field, e) => {
    const file = e.target.files[0];
    handleChange(field, `./${file.name}`); // or full path if needed
  };

  // Save updated JSON
const handleSave = async () => {
  const updatedThreads = jsonData.Threads.map((t) =>
    t.ThreadName === selectedThread.ThreadName ? selectedThread : t
  );

  const updatedJson = { ...jsonData, Threads: updatedThreads };

  console.log(updatedJson); // 🔥 check here

  await fetch("http://localhost:5000/save-json", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      data: updatedJson,
      filePath: "C:/Users/sidha/OneDrive/Desktop/input.json", // 🔥 TEMP FIX
    }),
  });

  alert("Saved!");
};

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>JSON Editor</h2>

      {/* JSON File Picker */}
      <div>
        <label>Select JSON File:</label><br />
        <input type="file" accept=".json" onChange={handleJsonUpload} />
        <p>File: {fileName}</p>
      </div>

      {/* Dropdown */}
      {jsonData && (
        <div>
          <label>Select Thread:</label><br />
          <select onChange={handleThreadChange}>
            <option>Select</option>
            {jsonData.Threads.map((t, i) => (
              <option key={i}>{t.ThreadName}</option>
            ))}
          </select>
        </div>
      )}

      {/* Form */}
      {selectedThread && (
        <div style={{ marginTop: "20px" }}>
          <h3>Edit Thread</h3>

          {Object.keys(selectedThread).map((key) => {
            if (key === "ThreadName") return null;

            return (
              <div key={key} style={{ marginBottom: "10px" }}>
                <label>{key}</label><br />

                {key === "Path" || key === "config" ? (
                  <>
                    <input
                      type="file"
                      onChange={(e) => handleFileSelect(key, e)}
                    />
                    <p>{selectedThread[key]}</p>
                  </>
                ) : (
                  <input
                    type="text"
                    value={selectedThread[key]}
                    onChange={(e) => handleChange(key, e.target.value)}
                  />
                )}
              </div>
            );
          })}

          <button onClick={handleSave}>Save JSON</button>
        </div>
      )}
    </div>
  );
}

export default App;
