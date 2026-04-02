import { useEffect, useState } from "react";

export default function FetchData() {
    const [todoId, setTodoID] = useState(1);
    const [todo, setTodo] = useState(null);

    useEffect(() => {
        fetch("https://jsoplaceholder.typicode.com/todos/${todoId}")
        .then((res) => res.json())
        .then((data) => setTodo(data));
    }, [todoId]);

    return (
        <div>
            <h2>FetchData</h2>
            <p>현재 요청 ID{todoId}</p>
            <p>{todo ? todo.title : "로딩 중..."}</p>
            <button onClick={ () => setTodoID(todoId +1)}>다음 데이터 가져오기</button>
        </div>
    );
}