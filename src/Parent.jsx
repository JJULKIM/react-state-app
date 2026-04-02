import { useState } from "react" ;
import Child from "./Child";

export default function Parent() {
    const [message, setMessage] = useState("초기 상태");

    const handleUpdate = () => {
        setMessage("자식에서 변경됨!");
    };

    return (
        <div>
            <h2>Parent / CHild</h2>
            <p>부모 상태: {message}</p>
            <Child message={message} onUpdate={handleUpdate} />
        </div>
    );
}