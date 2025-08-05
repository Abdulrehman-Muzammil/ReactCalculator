function Show_display({display_value}) {
    return <>
     <div className="calculator_display">
          <input type="text" value={display_value} />
        </div>
    </>
}
export default Show_display