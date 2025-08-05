function Show_inputs({Arr,ButtonClick}) {
    return <>
    <div className="calculator_inputs">

     {Arr.map((item,idx)=><div className="Calculator_input" key={idx} onClick={(event)=>ButtonClick(event)}>{item}</div> )}

        </div>
    </>
}
export default Show_inputs;