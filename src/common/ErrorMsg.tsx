import { observer } from 'mobx-react';
import React from 'react';
import StickyText from './StickyText/StickyText';

interface IDetailsProps {
    

}
interface Ia{
    sticky_show: boolean;
    sticky_type: string;
    sticky_title: string;
    sticky_message: string;
}
@observer
export default class ErrorMsgg extends React.Component<any, Ia ,IDetailsProps> {
    constructor(props: any) {
        super(props);
        this.state = {
            sticky_show: false,
            sticky_type: '',
            sticky_title: '',
            sticky_message: ''

        }
    }
    getDataFromSticky(show: boolean) {
        this.setState({ sticky_show: show })
    }
    stickyText(show: boolean, type: string, title: string, message: string) {
        this.setState({
            sticky_show: show,
            sticky_type: type,
            sticky_title: title,
            sticky_message: message
        })
        return false;
    }
    public render() {
        return (
            <div>
                <>
                    {
                        this.state.sticky_show ?
                            <StickyText
                                display={this.state.sticky_show}
                                sticky_type={this.state.sticky_type}
                                sticky_title={this.state.sticky_title}
                                sticky_message={this.state.sticky_message}
                                sendData={this.getDataFromSticky}
                                key={this.state.sticky_title}
                            />
                            :
                            <></>
                    }
                </>
                
            </div>
        )
    }
}