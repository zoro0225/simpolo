// import { Spin } from 'antd';
import { observer } from 'mobx-react';
import React from 'react';
import { LoginStoreCreation } from '../../Modules/General/Login/LoginStore.store';
import loader from './../../Assets/Images/Inventrax-loader.gif';

@observer
export class Spinner extends React.Component<any> {
    render() {
        // 
        const { spin_loading, collapsed } = LoginStoreCreation;
        return (
            <div className={collapsed ? "spinWidth" : "spinWidth1"}>
                <div className={spin_loading ? "spin_class2" : "spin_class1"}>
                    <img src={loader} alt="loading..." height={80} width={80} />
                    {/* <Spin spinning={spin_loading}  tip="Loading..."></Spin> */}
                </div>
            </div>
        )
    }
}