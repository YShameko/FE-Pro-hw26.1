import React, { useState } from "react";
import './header.style.css';

export default class Header extends React.Component {
    render() {
        const {title} = this.props;
        return <h1 className="app-header">{title}</h1>
    }
}

const FHeader = ({title}) => {
    const [size, setSize] = useState(30);
    return <h1 className="app-header">{title}</h1>
}
