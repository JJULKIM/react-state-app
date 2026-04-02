import { useState } from "react";

export default function Toggle() {
    const [isOn, setIsOn] = useState(false);

    return (
        <div>
            <h2>Toggle</h2>
            <p>현재 상태: [isOn ? "켜짐" : "꺼짐"]</p>
            <button onClick={() => setIsOn(!isOn)}>토글</button>
        </div>
    );
}