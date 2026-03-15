import MiniReact from "../../miniReact";

function Counter() {
    const [count, setCount] = MiniReact.useState(0);
    MiniReact.useEffect(() => {
        console.log("Effect ran. Count:", count);
    }, [count]);

    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}

export default Counter;