export default function Child ({ message, onUpdate }) {
    return (
    <div>
        <p>부모가 준 메시지: {message}</p>
        <button onClick={onUpdate}>부모 상태 바꾸기</button>;
        </div>
    );
    }