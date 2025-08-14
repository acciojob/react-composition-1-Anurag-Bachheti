import React, { useState } from "react";

function Tabs({ tabs }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div>
        {tabs.map((tab, index) => (
          <li
            key={index}
            onClick={() => setActiveIndex(index)}
          >
            {tab.title}
          </li>
        ))}
      </div>

      <div>
        <p>{tabs[activeIndex].content}</p>
      </div>
    </div>
  );
}

export default Tabs;