import { useState, useEffect } from "react";
import "./Todo.css";

function Todo() {
    useEffect(() => {
        const stored = localStorage.getItem("todolist");
        if (!stored) return;
        try {
            setTodoList(JSON.parse(stored));
        } catch (err) {
            console.error("Failed to parse todos:", err);
        }
    }, []);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [isCompleted, setIsCompleted] = useState(false);
    const [updatedAt, setUpdatedAt] = useState(String);
    const [todoList, setTodoList] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState("")
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key === "todolist") setTodoList(JSON.parse(e.newValue || "[]"));
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);
    const handleTitle = (e: any): void => {
        setTitle(e.target.value);
    }
    const handleDescription = (e: any): void => {
        setDescription(e.target.value);
    }
    // const handleIsCompleted = (e: any): void => {
    //     setIsCompleted(e.target.value);
    // }
    // const handleUpdatedAt = (e: any): void => {
    //     setUpdatedAt(e.target.value);
    // }
    const handleSubmit = (e: any): void => {
        e.preventDefault();
        const id = Date.now().toString();
        const createdAt = new Date().toString();
        // console.log("id: " + id);
        // console.log("title: " + e.target[0].value);
        // console.log("description: " + e.target[1].value);
        // console.log("isCompleted: " + isCompleted);
        // console.log("createdAt: " + createdAt);
        // console.log("updatedAt: " + updatedAt);

        const todo = {
            id: id,
            title: title,
            description: description,
            isCompleted: isCompleted,
            createdAt: createdAt,
            updatedAt: updatedAt
        };
        if(!localStorage.getItem("todolist")) {
            localStorage.setItem("todolist", "[" + JSON.stringify(todo) + "]");
        } else {
            let todoList = localStorage.getItem("todolist") || '[]';
            let todoListArray = JSON.parse(todoList);
            todoListArray.push(todo);
            localStorage.setItem("todolist", JSON.stringify(todoListArray));
        }
        const updated = JSON.parse(localStorage.getItem("todolist") || "[]");
        setTodoList(updated);
        setTitle("");
        setDescription("");
    }
    const handleTodoComplete = (e: any): void => {
        const id = e.target.value;
        const todoUpdatedAt = new Date().toString();
        setUpdatedAt(todoUpdatedAt);
        const updatedList = todoList.map((todo) =>
            todo.id === id ? {...todo, isCompleted: e.target.checked ? true : false, updatedAt: todoUpdatedAt} : todo
        );
        localStorage.setItem("todolist", JSON.stringify(updatedList));
        setTodoList(updatedList);
    }
    const handleDelete = (e: any): void => {
        const id = e.target.value;
        const updatedList = todoList.filter(todo => 
            todo.id !== id
        );
        localStorage.setItem("todolist", JSON.stringify(updatedList));
        setTodoList(updatedList);
    }
    const handleSearch = (e: any): void => {
        const keyWord = e.target.value.toLowerCase();
        setSearchTerm(keyWord);
    }
    const filteredTodoList = todoList.filter((todo) => {
        const title = todo.title?.toLowerCase() || "";
        const description = todo.description?.toLowerCase() || "";
        return title.includes(searchTerm) || description.includes(searchTerm);
    });
    return (
        <>
            <h1>Todo App</h1>
            <form id="todo-form" name="todo-form" onSubmit={handleSubmit}>
                <label>
                    Title:
                    <input
                        id="title"
                        name="title"
                        type="text"
                        onChange={handleTitle}
                        value={title}
                    />
                </label>
                <br />
                <br />
                <label>
                    Description:
                    <textarea
                        id="description"
                        name="description"
                        onChange={handleDescription}
                        value={description}
                        rows={6}
                    />
                </label>
                <br />
                <br />
                <button 
                    id="submit" 
                    name="submit" 
                    type="submit"
                >
                    Submit
                </button>
            </form>
            <div>
                <h2 style={{display: "inline-block"}}>Todo List: </h2>
                <input
                    id="search"
                    name="search"
                    value={searchTerm}
                    onChange={handleSearch}
                    placeholder="Search Todo"
                    style={{marginBottom: "0px",
                            paddingBottom: "0px",
                            bottom: "388px",
                            position: "absolute",
                            right: "8px",
                            width: "300px",  /* Increases width */
                            height: "25px",  /* Increases height */
                            fontSize: "16px", /* Adjusts text size to match */}}
                />
                { todoList.length > 0 && <table className="todo-table" style={{border: "1px solid black"}}>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Completed</th>
                            <th>Created At</th>
                            <th>Updated At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filteredTodoList.map((value, index) => (
                                <tr key={value?.id}>
                                    <td>{index + 1}</td>
                                    <td style={{textDecorationLine: value.isCompleted ? "line-through" : ""}}><b>{value?.title}</b></td>
                                    <td><i>{value?.description}</i></td>
                                    <td>{value?.isCompleted ? <span style={{color: "#2ecc71", fontWeight: "bold",}}>&#10004;</span> : "Remaining"}
                                    </td>
                                    <td>
                                        { new Date(value?.createdAt).getDate() }{"/"}
                                        { new Date(value?.createdAt).getMonth() }{"/"}
                                        { new Date(value?.createdAt).getFullYear() }{" "}
                                        { new Date(value?.createdAt).getHours() }{"-"}
                                        { new Date(value?.createdAt).getMinutes() }{"-"}
                                        { new Date(value?.createdAt).getSeconds() }
                                        { new Date(value?.createdAt).getSeconds() }
                                    </td>
                                    <td>{value?.updatedAt ? 
                                        new Date(value?.updatedAt).getDate() + "/" +
                                        new Date(value?.updatedAt).getMonth() + "/" +
                                        new Date(value?.updatedAt).getFullYear() + " " +
                                        new Date(value?.updatedAt).getHours() + "-" +
                                        new Date(value?.updatedAt).getMinutes() + "-" +
                                        new Date(value?.updatedAt).getSeconds() : ""}
                                    </td>
                                    <td className="action-button">
                                        <label>{!value?.isCompleted && <input
                                            id="complete"
                                            name="Complete"
                                            type="checkbox"
                                            onClick={handleTodoComplete}
                                            onChange={handleTodoComplete}
                                            checked={value?.isCompleted}
                                            value={value?.id}
                                        />} {!value?.isCompleted && "Complete"}
                                        {/* <button>Edit</button> */}
                                        {!value?.isCompleted && <button onClick={handleDelete} value={value?.id}>Delete</button>}
                                        {value?.isCompleted && "-"}</label>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                    <tfoot>
                        <tr>
                            <th>Id</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Completed</th>
                            <th>Created At</th>
                            <th>Updated At</th>
                            <th>Actions</th>
                        </tr>
                    </tfoot>
                </table>}
                <h2>{todoList.length == 0 && "No todo found"}</h2>
                {/* <ul className="todo-list">
                    <li>a</li>
                    <li>b</li>
                    {
                        todoList.map((value) => (
                            <li key={value?.id} title={value?.description}>{value?.title}</li>
                        ))
                    }
                </ul> */}
            </div>
        </>
    )
}
export default Todo;
// Dear Sir/Madam,

// I would like to request that I be transferred back to the Nallasopara East branch, as I am finding it difficult to continue taking lectures at the Nallasopara West branch due to the atmosphere there.

// I kindly request you to consider my situation and allow me to resume my lectures at the Nallasopara East branch. I can handle only degree lectures for a maximum of three hours in the morning.

// As discussed with Soham Sir and Julkar Sir, since I am here for only one year, it would be easier for me to adjust and coordinate with the previous faculty members at the East branch.

// I sincerely request you to consider my request and kindly call me back to the Nallasopara East branch.

// Thank you for your understanding and support.

// Regards,
// Mritunjay Nagar