class Football extends React.Component {
    shoot = () => {
        alert(this);
    }
    render(){
        return(
            <button onClick={this.shoot}>Take this shot!</button>
        )
    }
}

ReactDOM.render(<Football />, document.getElementById('root'));
