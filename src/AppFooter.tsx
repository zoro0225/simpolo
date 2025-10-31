import React, { Component } from 'react'
import { Link } from 'react-router-dom'
import { LoginStoreCreation } from './Modules/General/Login/LoginStore.store';
import favicon from "./Assets/Images/Logo_Header_falcon2.svg";
import favicondark from "./Assets/Images/Logo_Header_falcondark2.svg";
import { observer } from "mobx-react";

interface IFooter {
    Year:any
}

@observer
export default class AppFooter extends Component<any,IFooter> {
    constructor(props: any) {
        super(props);
        this.state = {
            Year: new Date().getFullYear(),
            
        }
    }
    render() {
        const { DarkMode } = LoginStoreCreation;
    return (
        <div>
            <p style={{ float: "left", padding: '13px' }}>Version 1.40.0 (Official Build)</p>
            <img className="FooterICon" src={DarkMode ? favicondark : favicon} alt="Footer ICON" />
            {" "}
            © {this.state.Year} Powered by{" "}
            <Link
                to="https://inventrax.com/"
                rel="noopener"
                target="_blank"
            >
                Inventrax
            </Link>
      </div>
    )
  }
}
