function Message() {

    const name = "cyndi";

    if(name) {
        return <div>Hello, {name}!</div>;
    }
    return <div>Hello, this is a message component!</div>;
}
export default Message;