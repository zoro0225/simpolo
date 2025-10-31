import { Row, Col, Button, Modal } from 'antd';
import { Component } from 'react';
import { CloseOutlined, PlusOutlined } from '@ant-design/icons';
import StickyText from './../../common/StickyText/StickyText';


interface IState {
    display: boolean;
    CreateMessageTitle: string;
    CreateMessage: string;
    sticky_show: boolean,
    sticky_message: string,
    sticky_type: string,
    sticky_title: string,
}
interface IProps {
    display: boolean;
    CreateMessageTitle: string;
    CreateMessage: string;
    sendData: (value: boolean) => void;
}

export default class CreateConfirmation extends Component<IProps,IState> {
    constructor(props: IProps) {
        super(props)
        this.state = {
            display: this.props.display,
            CreateMessageTitle: this.props.CreateMessageTitle,
            CreateMessage: this.props.CreateMessage,
            sticky_show: false,
            sticky_message: '',
            sticky_type: '',
            sticky_title: '',
        }
    }
    handleCancel = () => {
        this.setState({ display: false });
        this.props.sendData(false);
    }

    handleChange = (e: any) => {
        var input = e.target.value
        if (input === "" || input === "0") {
            this.setState({ ...this.state, [e.target.name]: 0, sticky_show: false });
        }
        else {
            const re = /^([.0-9]*)$/;
            if (re.test(input)) {
                this.setState({ ...this.state, [e.target.name]: Number(input), sticky_show: false });
            }
        }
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

    handleCreate = () => {
        this.setState({ display: false });
        this.props.sendData(true);
    }


    getDatafromChild(val: boolean) {
        this.setState({ sticky_show: val })
    }
    componentWillReceiveProps() {

    }

    componentDidMount() {
    }

    render() {


        return (
            <>
                {
                    this.state.sticky_show ?
                        <StickyText
                            display={this.state.sticky_show}
                            sticky_type={this.state.sticky_type}
                            sticky_title={this.state.sticky_title}
                            sticky_message={this.state.sticky_message}
                            sendData={this.getDatafromChild}
                            key={this.state.sticky_title}
                        />
                        :
                        <></>
                }
                {
                    this.state.display ?
                        <>
                            <Modal
                                visible={this.state.display}
                                title="Confirmation "
                                onCancel={() =>this.handleCancel()}
                                footer={[
                                    <Button key="Cancel" className='' onClick={() =>this.handleCancel()}>
                                        Cancel <CloseOutlined/>
                                    </Button>,
                                    <Button key="Create" onClick={() => this.handleCreate()}>
                                        Create <PlusOutlined/>
                                    </Button>
                                ]}
                            >
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={24}>
                                        <div className="divFlex">
                                            <p>{this.props.CreateMessage}</p>
                                        </div>
                                    </Col>
                                </Row>
                            </Modal>

                        </>
                        :
                        null
                }
            </>
        )
    }
}