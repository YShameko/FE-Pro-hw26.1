import React from "react";
import './plam.style.css';

const ACTIVE_ITEM_KEY = 'activeItem';

export default class Plan extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            activeItem: localStorage.getItem(ACTIVE_ITEM_KEY)
        }
    }

    makeActive = (newActiveItem) => {
        localStorage.setItem(ACTIVE_ITEM_KEY, newActiveItem);
        this.setState({ activeItem: newActiveItem });
    }

    render() {
        const { list } = this.props;
        const { activeItem } = this.state;

        return <ul className="plan">
            {list.map(item => {
                return <li 
                    key={item} 
                    className={activeItem === item ? "active" : ""}
                    onClick={() => this.makeActive(item)}
                    >
                    {item}
                </li>
            })}
        </ul>
    }
}