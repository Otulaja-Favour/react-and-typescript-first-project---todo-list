import React, { use, useRef } from "react";
import './style.css'

interface Props{
    todo: string;
    setTodo: React.Dispatch<React.SetStateAction<string>>
    handleAdd: (e: React.FormEvent) => void;
}

const inputField: React.FC<Props> = (  {todo, setTodo, handleAdd} ) => {
   
    const inputRef = useRef<HTMLInputElement>(null)
   
   
   
   return (
<div>

<form className="input" onSubmit={(e) =>{
    
    handleAdd(e)
inputRef.current?.blur();

}}
    
    >
    <input
    ref={inputRef}
    type="text" placeholder="Enter task" value={todo} onChange={ 
(e) => setTodo(e.target.value)
    } 
    name=""  id="" className="input_box" />
    <button className="input_submit" type="submit"> Go</button>
</form>

</div>

    )
}

export default inputField