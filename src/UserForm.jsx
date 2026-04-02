import { useState } from "react" ;

export default function UserFrom() {
    const [name, setName] = useState("");

    return (
        <div>
            <h2>UserForm</h2>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="이름을 입력하세요"
                />
                <p>입력한 이름: {name}</p>
        </div>
    );
}