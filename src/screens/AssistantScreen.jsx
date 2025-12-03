import React from 'react';
import '../PlaceholderScreens.css';

const AssistantScreen = () => {
  return (
    <div className="assistant-screen">
      <div className="header">
        <h1>💬 AI Assistant</h1>
      </div>
      <div className="content">
        <p className="placeholder-text">Voice & chat assistant - Coming soon</p>
        <p className="info-text">• Conversational meal planning<br/>• Voice commands<br/>• Image recognition<br/>• Recipe recommendations</p>
      </div>
    </div>
  );
};

export default AssistantScreen;
