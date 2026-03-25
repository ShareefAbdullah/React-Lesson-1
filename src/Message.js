function Message(props) {
    return (
        <div className='Message'>
            <h1>Hello, my name is <span>{props.name}</span> and I am 34 years old</h1>
        </div>
         )
}

export default Message