import { Row, Col, Modal } from 'antd';
import { Component } from 'react';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { withTranslation } from 'react-i18next';

interface IState {
    display: boolean;
    ReleaseMessageTitle: string;
    ReleaseMessage: string;
}
interface IProps {
    display: boolean;
    ReleaseMessageTitle: string;
    ReleaseMessage: string;
    sendData: (value: boolean) => void;
}

class ReleaseConfirmationComponent extends Component<any, IState> {
    constructor(props: IProps) {
        super(props)
        this.state = {
            display: this.props.display,
            ReleaseMessageTitle: this.props.ReleaseMessageTitle,
            ReleaseMessage: this.props.ReleaseMessage
        }
    }
    handleCancel = () => {
        this.setState({ display: false });
        this.props.sendData(false);
    }

    handleRelease = () => {
        this.setState({ display: false });
        this.props.sendData(true);
    }

    render() {
        const { t } = this.props;
        return (
            <>
                {
                    this.state.display ?
                        <>
                            <Modal
                                visible={this.state.display}
                                className="Confirmation"
                                onCancel={() => this.handleCancel()}
                                footer={[]}
                            >
                                <Row gutter={16}>
                                    <Col className="gutter-row" span={24}>
                                        <div className="ConfirmationTitle">
                                            <ExclamationCircleFilled/>&nbsp;&nbsp;&nbsp;<span>{this.props.ReleaseMessage}</span>
                                        </div>
                                    </Col>
                                </Row>
                                <Row gutter={16} className="ConfirmationBtnDiv mt-12">
                                        <div key="No" className='ConfirmationNoBtn' onClick={() => this.handleCancel()}>
                                        {this.props.t('PickList.No')} 
                                        </div>
                                        <div key="Yes" className='ConfirmationYesBtn' onClick={() => this.handleRelease()}>
                                        {this.props.t('PickList.Yes')} 
                                        </div>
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
export default withTranslation()(ReleaseConfirmationComponent)
