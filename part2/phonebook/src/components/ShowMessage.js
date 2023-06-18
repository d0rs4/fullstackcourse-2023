import '../index.css';
export const ShowMessage=({message,messageType})=>{
    return(
        <div className={messageType}>{message}</div>
    )
}