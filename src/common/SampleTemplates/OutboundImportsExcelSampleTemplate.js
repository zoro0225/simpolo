import { Button } from 'antd';
import OutboundExcel from './../../Assets/Documents/OutboundExcel.xlsx';
import { DownloadOutlined } from '@ant-design/icons';
export const  OutboundImportsExcelSampleTemplate =(props) => {
    // 
    return (
        <>
            <Button><a href={OutboundExcel} download="OutboundExcel">{props.text} <DownloadOutlined /></a></Button>
        </>
    );
}